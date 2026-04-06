import { Router, type Request, type Response } from "express";
import { db, escapeRoomsTable, escapeRoomSessionsTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";
import { awardCoins } from "./coins";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

interface Puzzle {
  question: string;
  hint: string;
  answer: string;
  explanation: string;
  storyBeat: string;
}

async function generatePuzzles(
  subject: string,
  gradeMin: number,
  gradeMax: number,
  theme: string,
  count: number
): Promise<Puzzle[]> {
  const grade = Math.floor((gradeMin + gradeMax) / 2);
  const prompt = `You are creating puzzles for a learning escape room game for students around grade ${grade}.
Subject: ${subject}
Theme: ${theme}
Number of puzzles: ${count}

Create ${count} escape room puzzles that combine learning with adventure. Each puzzle should:
1. Be educational and test knowledge of ${subject} at grade ${grade} level
2. Fit the "${theme}" escape room theme (e.g. if theme is "ancient-egypt", puzzles should be themed around exploring a pyramid)
3. Get progressively harder
4. Have a story element that makes it feel like an escape room

Return a JSON array of objects with:
- "question": the puzzle question (include the story context)
- "hint": a helpful hint
- "answer": the correct answer (keep it short, 1-3 words or a number)
- "explanation": why that's the answer
- "storyBeat": a short narrative of what happens when solved (e.g. "The stone door slides open revealing a golden chamber...")

Return ONLY the JSON array, no markdown.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 3000,
    });

    const content = completion.choices[0]?.message?.content?.trim() || "[]";
    const cleaned = content.replace(/^```json?\n?/, "").replace(/\n?```$/, "");
    return JSON.parse(cleaned);
  } catch {
    return Array.from({ length: count }, (_, i) => ({
      question: `Puzzle ${i + 1}: Solve this ${subject} problem to proceed.`,
      hint: "Think carefully about what you've learned.",
      answer: "answer",
      explanation: "This is the correct answer.",
      storyBeat: "You solved the puzzle! The path forward is clear.",
    }));
  }
}

router.get("/escape-rooms", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user.id;

  const rooms = await db
    .select()
    .from(escapeRoomsTable)
    .where(eq(escapeRoomsTable.active, true));

  const sessions = await db
    .select()
    .from(escapeRoomSessionsTable)
    .where(eq(escapeRoomSessionsTable.userId, userId))
    .orderBy(desc(escapeRoomSessionsTable.startedAt));

  const sessionMap = new Map<number, typeof sessions[0]>();
  for (const s of sessions) {
    if (!sessionMap.has(s.roomId)) sessionMap.set(s.roomId, s);
  }

  res.json({
    rooms: rooms.map(room => ({
      ...room,
      lastSession: sessionMap.get(room.id) || null,
    })),
  });
});

router.post("/escape-rooms/:id/start", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user.id;

  const roomId = parseInt(req.params.id);
  const [room] = await db
    .select()
    .from(escapeRoomsTable)
    .where(and(eq(escapeRoomsTable.id, roomId), eq(escapeRoomsTable.active, true)));

  if (!room) {
    res.status(404).json({ error: "Room not found" });
    return;
  }

  const puzzles = await generatePuzzles(
    room.subject,
    room.gradeMin,
    room.gradeMax,
    room.theme,
    room.puzzleCount
  );

  const [session] = await db
    .insert(escapeRoomSessionsTable)
    .values({
      userId,
      roomId,
      totalPuzzles: puzzles.length,
      puzzleData: JSON.stringify(puzzles),
    })
    .returning();

  const currentPuzzle = puzzles[0];

  res.json({
    sessionId: session.id,
    roomName: room.name,
    theme: room.theme,
    totalPuzzles: puzzles.length,
    currentPuzzle: 0,
    puzzle: {
      question: currentPuzzle.question,
      hint: currentPuzzle.hint,
      storyBeat: `Welcome to "${room.name}"! ${room.description}`,
    },
    coinReward: room.coinReward,
  });
});

router.post("/escape-rooms/:id/answer", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }
  const userId = req.user.id;

  const { sessionId, answer } = req.body;
  if (!sessionId || !answer) {
    res.status(400).json({ error: "Session ID and answer required" });
    return;
  }

  const [session] = await db
    .select()
    .from(escapeRoomSessionsTable)
    .where(and(
      eq(escapeRoomSessionsTable.id, sessionId),
      eq(escapeRoomSessionsTable.userId, userId)
    ));

  if (!session) {
    res.status(404).json({ error: "Session not found" });
    return;
  }

  if (session.completed) {
    res.status(400).json({ error: "Room already completed" });
    return;
  }

  const puzzles: Puzzle[] = JSON.parse(session.puzzleData || "[]");
  const currentPuzzle = puzzles[session.currentPuzzle];

  if (!currentPuzzle) {
    res.status(400).json({ error: "No more puzzles" });
    return;
  }

  const isCorrect = answer.trim().toLowerCase() === currentPuzzle.answer.trim().toLowerCase();

  const nextPuzzleIndex = session.currentPuzzle + 1;
  const isLastPuzzle = nextPuzzleIndex >= puzzles.length;
  const newCorrectCount = session.puzzlesCorrect + (isCorrect ? 1 : 0);

  if (isCorrect) {
    await db
      .update(escapeRoomSessionsTable)
      .set({
        currentPuzzle: nextPuzzleIndex,
        puzzlesCorrect: newCorrectCount,
        completed: isLastPuzzle,
        completedAt: isLastPuzzle ? new Date() : undefined,
      })
      .where(eq(escapeRoomSessionsTable.id, session.id));

    if (isLastPuzzle) {
      const [room] = await db
        .select()
        .from(escapeRoomsTable)
        .where(eq(escapeRoomsTable.id, session.roomId));

      const earnedCoins = Math.round(
        (room?.coinReward ?? 50) * (newCorrectCount / puzzles.length)
      );

      await db
        .update(escapeRoomSessionsTable)
        .set({ coinsEarned: earnedCoins })
        .where(eq(escapeRoomSessionsTable.id, session.id));

      const newBalance = await awardCoins(
        userId,
        earnedCoins,
        `Completed escape room: ${room?.name}`,
        "escape_room"
      );

      res.json({
        correct: true,
        explanation: currentPuzzle.explanation,
        storyBeat: currentPuzzle.storyBeat,
        completed: true,
        puzzlesCorrect: newCorrectCount,
        totalPuzzles: puzzles.length,
        coinsEarned: earnedCoins,
        newBalance,
      });
      return;
    }

    const nextPuzzle = puzzles[nextPuzzleIndex];
    res.json({
      correct: true,
      explanation: currentPuzzle.explanation,
      storyBeat: currentPuzzle.storyBeat,
      completed: false,
      currentPuzzle: nextPuzzleIndex,
      totalPuzzles: puzzles.length,
      puzzle: {
        question: nextPuzzle.question,
        hint: nextPuzzle.hint,
      },
    });
  } else {
    res.json({
      correct: false,
      hint: currentPuzzle.hint,
      completed: false,
      currentPuzzle: session.currentPuzzle,
      totalPuzzles: puzzles.length,
    });
  }
});

export default router;
