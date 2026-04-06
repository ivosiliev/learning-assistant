import { db, shopItemsTable, escapeRoomsTable } from "@workspace/db";

const shopItems = [
  { itemKey: "avatar-gold", category: "customization", cost: 50, name: "Golden Avatar Border", description: "A shimmering gold border for your profile avatar", icon: "crown", metadata: null },
  { itemKey: "avatar-diamond", category: "customization", cost: 150, name: "Diamond Avatar Border", description: "A sparkling diamond border — the rarest of them all", icon: "gem", metadata: null },
  { itemKey: "avatar-rainbow", category: "customization", cost: 100, name: "Rainbow Avatar Border", description: "A colorful rainbow border that shows your creativity", icon: "rainbow", metadata: null },
  { itemKey: "theme-galaxy", category: "customization", cost: 200, name: "Galaxy Theme", description: "Unlock a stunning galaxy color theme for the app", icon: "stars", metadata: "galaxy" },
  { itemKey: "theme-ocean", category: "customization", cost: 200, name: "Ocean Theme", description: "Unlock a calming ocean blue color theme", icon: "waves", metadata: "ocean" },
  { itemKey: "theme-forest", category: "customization", cost: 200, name: "Forest Theme", description: "Unlock a refreshing forest green color theme", icon: "tree-pine", metadata: "forest" },
  { itemKey: "credits-5", category: "credits", cost: 30, name: "+5 Bonus Messages", description: "Get 5 extra AI chat messages today", icon: "message-circle-plus", metadata: "5" },
  { itemKey: "credits-10", category: "credits", cost: 50, name: "+10 Bonus Messages", description: "Get 10 extra AI chat messages today", icon: "message-circle-plus", metadata: "10" },
  { itemKey: "credits-25", category: "credits", cost: 100, name: "+25 Bonus Messages", description: "Get 25 extra AI chat messages today", icon: "message-circle-plus", metadata: "25" },
  { itemKey: "badge-scholar", category: "customization", cost: 75, name: "Scholar Badge", description: "Display a prestigious Scholar badge on your profile", icon: "graduation-cap", metadata: null },
  { itemKey: "badge-genius", category: "customization", cost: 300, name: "Genius Badge", description: "The ultimate Genius badge — show everyone you're the best", icon: "brain", metadata: null },
  { itemKey: "emoji-pack", category: "customization", cost: 60, name: "Fun Emoji Pack", description: "Unlock special emoji reactions for your chat messages", icon: "smile-plus", metadata: null },
];

const escapeRooms = [
  { roomKey: "pyramid-math", subject: "math", gradeMin: 3, gradeMax: 6, difficulty: "easy", name: "The Pharaoh's Pyramid", description: "You're trapped inside an ancient Egyptian pyramid! Solve math puzzles to find your way out before the sand fills the chambers.", theme: "ancient-egypt", puzzleCount: 5, coinReward: 50 },
  { roomKey: "lab-math", subject: "math", gradeMin: 6, gradeMax: 9, difficulty: "medium", name: "The Mad Scientist's Lab", description: "A mad scientist has locked you in their laboratory! Use your math skills to decode the formulas and escape.", theme: "science-lab", puzzleCount: 6, coinReward: 75 },
  { roomKey: "castle-math", subject: "math", gradeMin: 9, gradeMax: 12, difficulty: "hard", name: "The Dragon's Castle", description: "A dragon has captured you in its castle! Only advanced mathematics can break the enchanted locks.", theme: "medieval-castle", puzzleCount: 7, coinReward: 100 },
  { roomKey: "library-bulgarian", subject: "bulgarian", gradeMin: 1, gradeMax: 5, difficulty: "easy", name: "The Enchanted Library", description: "The magical library has sealed its doors! Answer language puzzles to unlock the ancient books and escape.", theme: "magical-library", puzzleCount: 5, coinReward: 50 },
  { roomKey: "museum-bulgarian", subject: "bulgarian", gradeMin: 5, gradeMax: 9, difficulty: "medium", name: "The History Museum", description: "You're locked in a Bulgarian history museum after hours! Use your knowledge of language and literature to find the exit.", theme: "history-museum", puzzleCount: 6, coinReward: 75 },
  { roomKey: "spaceship-english", subject: "english", gradeMin: 3, gradeMax: 7, difficulty: "easy", name: "The Space Station", description: "Your spaceship's computer has malfunctioned! Fix it by solving English language puzzles to get back to Earth.", theme: "space-station", puzzleCount: 5, coinReward: 50 },
  { roomKey: "detective-english", subject: "english", gradeMin: 7, gradeMax: 12, difficulty: "medium", name: "The Detective's Office", description: "You're a detective solving a mystery! Use your English skills to decode clues and crack the case.", theme: "detective-mystery", puzzleCount: 6, coinReward: 75 },
  { roomKey: "treasure-mixed", subject: "math", gradeMin: 1, gradeMax: 4, difficulty: "easy", name: "Pirate Treasure Hunt", description: "Arr! Find the buried treasure by solving puzzles on a pirate island. Each correct answer brings you closer to the gold!", theme: "pirate-island", puzzleCount: 5, coinReward: 50 },
];

async function seed() {
  console.log("Seeding shop items...");
  for (const item of shopItems) {
    try {
      await db.insert(shopItemsTable).values(item).onConflictDoNothing();
    } catch (e) {
      console.log(`Skipping ${item.itemKey}: already exists`);
    }
  }

  console.log("Seeding escape rooms...");
  for (const room of escapeRooms) {
    try {
      await db.insert(escapeRoomsTable).values(room).onConflictDoNothing();
    } catch (e) {
      console.log(`Skipping ${room.roomKey}: already exists`);
    }
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch(console.error);
