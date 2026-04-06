import type { BookLesson } from './types';

export const mathGrade1: BookLesson[] = [
  { id: 1, title: "Numbers 1 to 10", description: "Learn to count and write numbers from 1 to 10.",
    content: "Numbers are symbols we use to count things.\n\n• 1 (one), 2 (two), 3 (three), 4 (four), 5 (five)\n• 6 (six), 7 (seven), 8 (eight), 9 (nine), 10 (ten)\n\nEach number tells us how many things there are. When we count, we say the numbers in order: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.",
    examples: [
      { problem: "Count the apples: 🍎🍎🍎🍎", solution: "There are 4 apples. We write the number 4." },
      { problem: "What number comes after 6?", solution: "7 comes after 6. The counting sequence is: ...5, 6, 7, 8..." }
    ],
    exercises: [
      { type: 'mc', question: "How many stars? ⭐⭐⭐⭐⭐", options: ["3", "4", "5", "6"], answer: 2, explanation: "Count each star: 1, 2, 3, 4, 5. There are 5 stars." },
      { type: 'tf', question: "8 comes before 7 when counting.", answer: false, explanation: "When counting forward, 7 comes before 8: ...6, 7, 8, 9..." },
      { type: 'fb', question: "The number after 9 is ___.", answer: "10", explanation: "When counting: 8, 9, 10. Ten comes after nine." }
    ],
    funFact: "The word 'digit' comes from the Latin word 'digitus' meaning 'finger.' People first counted on their fingers!" },

  { id: 2, title: "Comparing Numbers", description: "Learn to compare numbers using greater than, less than, and equal.",
    content: "We compare numbers to see which is bigger or smaller.\n\n• Greater than (>): 5 > 3 means 5 is more than 3\n• Less than (<): 2 < 7 means 2 is less than 7\n• Equal (=): 4 = 4 means both sides are the same\n\nTip: The open side of < or > always faces the bigger number, like a hungry crocodile eating the bigger meal!",
    examples: [
      { problem: "Compare 6 and 4", solution: "6 > 4 (6 is greater than 4) because 6 comes after 4 when counting." },
      { problem: "Compare 3 and 8", solution: "3 < 8 (3 is less than 8) because 3 comes before 8 when counting." }
    ],
    exercises: [
      { type: 'mc', question: "Which symbol goes between 7 and 5? (7 ___ 5)", options: ["<", ">", "="], answer: 1, explanation: "7 is greater than 5, so 7 > 5." },
      { type: 'tf', question: "3 < 9 is correct.", answer: true, explanation: "Yes, 3 is less than 9, so the statement 3 < 9 is true." },
      { type: 'fb', question: "Fill in: 4 ___ 4 (use =, < or >).", answer: "=", explanation: "4 equals 4, so we write 4 = 4." }
    ] },

  { id: 3, title: "Numbers 11 to 20", description: "Extend counting to numbers from 11 to 20.",
    content: "After 10, we continue counting:\n\n• 11 (eleven), 12 (twelve), 13 (thirteen), 14 (fourteen), 15 (fifteen)\n• 16 (sixteen), 17 (seventeen), 18 (eighteen), 19 (nineteen), 20 (twenty)\n\nNumbers 11–19 all have one ten and some ones. For example, 14 = 1 ten + 4 ones.",
    examples: [
      { problem: "What number is 1 ten and 3 ones?", solution: "1 ten + 3 ones = 13 (thirteen)." },
      { problem: "Count the dots: ●●●●●●●●●●●●●●●●", solution: "There are 16 dots." }
    ],
    exercises: [
      { type: 'mc', question: "What number comes after 15?", options: ["14", "16", "17", "13"], answer: 1, explanation: "After 15 comes 16." },
      { type: 'tf', question: "19 comes right before 20.", answer: true, explanation: "Yes, when counting: ...18, 19, 20." },
      { type: 'fb', question: "1 ten and 7 ones = ___.", answer: "17", explanation: "1 ten (10) + 7 ones = 17." }
    ] },

  { id: 4, title: "Addition Within 10", description: "Learn to add numbers with sums up to 10.",
    content: "Addition means combining groups together. We use the + sign.\n\n• 3 + 2 = 5 (three plus two equals five)\n• When we add, the total is always bigger than each part\n• We can add in any order: 3 + 4 = 4 + 3 = 7\n\nYou can use your fingers, draw dots, or count forward to add.",
    examples: [
      { problem: "2 + 5 = ?", solution: "Start at 2, count forward 5: 3, 4, 5, 6, 7. So 2 + 5 = 7." },
      { problem: "4 + 4 = ?", solution: "4 + 4 = 8. When we add a number to itself, we get a double!" }
    ],
    exercises: [
      { type: 'mc', question: "3 + 6 = ?", options: ["7", "8", "9", "10"], answer: 2, explanation: "3 + 6 = 9. Count from 3: 4, 5, 6, 7, 8, 9." },
      { type: 'fb', question: "5 + 3 = ___", answer: "8", explanation: "5 + 3 = 8." },
      { type: 'tf', question: "2 + 7 = 10", answer: false, explanation: "2 + 7 = 9, not 10. We need 2 + 8 to make 10." }
    ] },

  { id: 5, title: "Subtraction Within 10", description: "Learn to subtract numbers within 10.",
    content: "Subtraction means taking away. We use the − sign.\n\n• 8 − 3 = 5 (eight minus three equals five)\n• When we subtract, the result is smaller than what we started with\n• We can count backwards to subtract\n\nSubtraction is the opposite of addition: if 3 + 5 = 8, then 8 − 5 = 3.",
    examples: [
      { problem: "9 − 4 = ?", solution: "Start at 9, count back 4: 8, 7, 6, 5. So 9 − 4 = 5." },
      { problem: "7 − 7 = ?", solution: "7 − 7 = 0. When we take away all, nothing is left." }
    ],
    exercises: [
      { type: 'mc', question: "10 − 6 = ?", options: ["3", "4", "5", "6"], answer: 1, explanation: "10 − 6 = 4." },
      { type: 'fb', question: "8 − 5 = ___", answer: "3", explanation: "8 − 5 = 3. Count back from 8: 7, 6, 5, 4, 3." },
      { type: 'tf', question: "6 − 2 = 3", answer: false, explanation: "6 − 2 = 4, not 3." }
    ] },

  { id: 6, title: "The Number Zero", description: "Understand zero and its role in math.",
    content: "Zero (0) means nothing or none.\n\n• If you have 3 apples and eat all 3, you have 0 apples left: 3 − 3 = 0\n• Adding zero doesn't change a number: 5 + 0 = 5\n• Subtracting zero doesn't change a number: 7 − 0 = 7\n• Zero is neither positive nor negative",
    examples: [
      { problem: "4 + 0 = ?", solution: "4 + 0 = 4. Adding zero changes nothing." },
      { problem: "6 − 6 = ?", solution: "6 − 6 = 0. Taking away everything leaves zero." }
    ],
    exercises: [
      { type: 'mc', question: "9 + 0 = ?", options: ["0", "9", "10", "90"], answer: 1, explanation: "Adding 0 to any number gives that same number. 9 + 0 = 9." },
      { type: 'tf', question: "0 is less than 1.", answer: true, explanation: "Yes, 0 < 1. Zero is less than any counting number." },
      { type: 'fb', question: "5 − 0 = ___", answer: "5", explanation: "Subtracting 0 from any number gives that same number. 5 − 0 = 5." }
    ] },

  { id: 7, title: "Addition Within 20 (No Carrying)", description: "Add numbers with sums up to 20, without carrying.",
    content: "When adding numbers that sum to 20, we can add ones to ones.\n\n• 12 + 5 = 17 (add the ones: 2 + 5 = 7, keep the ten: 10 + 7 = 17)\n• 14 + 3 = 17\n• 10 + 8 = 18\n\nThese are easy additions because the ones don't go past 9.",
    examples: [
      { problem: "11 + 6 = ?", solution: "11 + 6 = 17. The ten stays, and 1 + 6 = 7, so we get 17." },
      { problem: "15 + 4 = ?", solution: "15 + 4 = 19. Keep the ten, 5 + 4 = 9, so 19." }
    ],
    exercises: [
      { type: 'mc', question: "13 + 5 = ?", options: ["17", "18", "19", "15"], answer: 1, explanation: "13 + 5 = 18. 3 + 5 = 8, so 10 + 8 = 18." },
      { type: 'fb', question: "12 + 7 = ___", answer: "19", explanation: "12 + 7 = 19. 2 + 7 = 9, so 10 + 9 = 19." },
      { type: 'tf', question: "14 + 5 = 18", answer: false, explanation: "14 + 5 = 19, not 18." }
    ] },

  { id: 8, title: "Subtraction Within 20 (No Borrowing)", description: "Subtract numbers within 20 without borrowing.",
    content: "When subtracting and the ones digit is big enough, we just subtract the ones.\n\n• 18 − 5 = 13 (subtract the ones: 8 − 5 = 3, keep the ten: 10 + 3 = 13)\n• 17 − 4 = 13\n• 19 − 6 = 13\n\nThese are straightforward because we don't need to borrow.",
    examples: [
      { problem: "16 − 3 = ?", solution: "16 − 3 = 13. The ten stays, and 6 − 3 = 3, so 13." },
      { problem: "19 − 7 = ?", solution: "19 − 7 = 12. 9 − 7 = 2, so 10 + 2 = 12." }
    ],
    exercises: [
      { type: 'mc', question: "17 − 5 = ?", options: ["11", "12", "13", "14"], answer: 1, explanation: "17 − 5 = 12. 7 − 5 = 2, so 10 + 2 = 12." },
      { type: 'fb', question: "15 − 4 = ___", answer: "11", explanation: "15 − 4 = 11. 5 − 4 = 1, so 10 + 1 = 11." },
      { type: 'tf', question: "18 − 6 = 12", answer: true, explanation: "Correct! 8 − 6 = 2, so 10 + 2 = 12." }
    ] },

  { id: 9, title: "Addition Within 20 (With Carrying)", description: "Add numbers that require carrying over 10.",
    content: "When the ones digits add up to more than 9, we carry to the tens.\n\n• 8 + 5 = 13 (8 + 2 = 10, then 10 + 3 = 13)\n• 7 + 6 = 13\n• 9 + 4 = 13\n\nStrategy: Make a 10 first! Break one number to fill up to 10, then add the rest.",
    examples: [
      { problem: "7 + 5 = ?", solution: "7 + 3 = 10, and 5 − 3 = 2 left. So 10 + 2 = 12. Answer: 7 + 5 = 12." },
      { problem: "8 + 6 = ?", solution: "8 + 2 = 10, and 6 − 2 = 4 left. So 10 + 4 = 14. Answer: 8 + 6 = 14." }
    ],
    exercises: [
      { type: 'mc', question: "9 + 5 = ?", options: ["13", "14", "15", "12"], answer: 1, explanation: "9 + 1 = 10, 5 − 1 = 4, so 10 + 4 = 14." },
      { type: 'fb', question: "6 + 7 = ___", answer: "13", explanation: "6 + 4 = 10, 7 − 4 = 3, so 10 + 3 = 13." },
      { type: 'tf', question: "8 + 8 = 16", answer: true, explanation: "Correct! 8 + 8 = 16." }
    ] },

  { id: 10, title: "Subtraction Within 20 (With Borrowing)", description: "Subtract when you need to borrow from the tens.",
    content: "When the ones digit being subtracted is larger, we borrow from the tens.\n\n• 13 − 5: We can't take 5 from 3, so we break 13 into 10 + 3.\n  Take 5 from 10 = 5, then add the 3: 5 + 3 = 8. So 13 − 5 = 8.\n• Strategy: Subtract from 10 first, then add back the ones.",
    examples: [
      { problem: "12 − 7 = ?", solution: "12 = 10 + 2. Take 7 from 10 = 3. Add back 2: 3 + 2 = 5. So 12 − 7 = 5." },
      { problem: "15 − 8 = ?", solution: "15 = 10 + 5. Take 8 from 10 = 2. Add back 5: 2 + 5 = 7. So 15 − 8 = 7." }
    ],
    exercises: [
      { type: 'mc', question: "14 − 6 = ?", options: ["7", "8", "9", "6"], answer: 1, explanation: "14 = 10 + 4. 10 − 6 = 4. 4 + 4 = 8. So 14 − 6 = 8." },
      { type: 'fb', question: "11 − 4 = ___", answer: "7", explanation: "11 − 4 = 7. 10 − 4 = 6, plus 1 = 7." },
      { type: 'tf', question: "16 − 9 = 7", answer: true, explanation: "Correct! 16 − 9 = 7." }
    ] },

  { id: 11, title: "Tens: 10, 20, 30...100", description: "Learn the round tens up to 100.",
    content: "Round tens are numbers made of whole groups of 10.\n\n• 10, 20, 30, 40, 50, 60, 70, 80, 90, 100\n• 20 = 2 tens, 50 = 5 tens, 100 = 10 tens\n• Each step adds 10 more\n\nRound tens are like bundles: 30 is 3 bundles of 10.",
    examples: [
      { problem: "How many tens in 70?", solution: "70 = 7 tens. We can make 7 groups of 10." },
      { problem: "What is 4 tens?", solution: "4 tens = 40." }
    ],
    exercises: [
      { type: 'mc', question: "How many tens are in 90?", options: ["7", "8", "9", "10"], answer: 2, explanation: "90 = 9 tens." },
      { type: 'fb', question: "6 tens = ___", answer: "60", explanation: "6 × 10 = 60." },
      { type: 'tf', question: "100 has 10 tens.", answer: true, explanation: "Correct! 100 = 10 × 10." }
    ] },

  { id: 12, title: "Two-Digit Numbers", description: "Read and write numbers from 21 to 99.",
    content: "Two-digit numbers are made of tens and ones.\n\n• 35 = 3 tens and 5 ones\n• 72 = 7 tens and 2 ones\n• The first digit tells us the tens, the second tells us the ones\n\nReading: 47 = forty-seven, 83 = eighty-three.",
    examples: [
      { problem: "What number has 5 tens and 3 ones?", solution: "5 tens and 3 ones = 53." },
      { problem: "Break down 68.", solution: "68 = 6 tens + 8 ones = 60 + 8." }
    ],
    exercises: [
      { type: 'mc', question: "How many tens in 94?", options: ["4", "9", "14", "94"], answer: 1, explanation: "94 has 9 tens and 4 ones." },
      { type: 'fb', question: "7 tens and 1 one = ___", answer: "71", explanation: "7 tens = 70, plus 1 one = 71." },
      { type: 'tf', question: "In 56, the digit 5 represents 50.", answer: true, explanation: "Yes, the 5 is in the tens place, so it represents 5 tens = 50." }
    ] },

  { id: 13, title: "Place Value: Tens and Ones", description: "Understand what each digit means in a two-digit number.",
    content: "In a two-digit number, each digit has a place value.\n\n• The left digit is in the TENS place (worth 10 times its face value)\n• The right digit is in the ONES place (worth its face value)\n• Example: In 47, the 4 is worth 40 and the 7 is worth 7\n\n47 = 40 + 7 (expanded form)",
    examples: [
      { problem: "What is the value of 6 in 63?", solution: "The 6 is in the tens place, so its value is 60." },
      { problem: "Write 85 in expanded form.", solution: "85 = 80 + 5 (8 tens + 5 ones)." }
    ],
    exercises: [
      { type: 'mc', question: "In 39, what is the value of the digit 3?", options: ["3", "30", "300", "9"], answer: 1, explanation: "The 3 is in the tens place, so it represents 30." },
      { type: 'fb', question: "Write 74 in expanded form: 70 + ___", answer: "4", explanation: "74 = 70 + 4. The ones digit is 4." },
      { type: 'tf', question: "In 28, the 8 has a greater value than the 2.", answer: false, explanation: "The 2 represents 20 (tens place), while 8 represents 8 (ones place). 20 > 8." }
    ] },

  { id: 14, title: "Comparing Two-Digit Numbers", description: "Compare numbers to 100 using >, <, and =.",
    content: "To compare two-digit numbers:\n\n• First compare the tens digit — the number with more tens is greater\n• If tens are equal, compare the ones digit\n• Example: 45 vs 38 → 4 tens > 3 tens, so 45 > 38\n• Example: 56 vs 52 → same tens (5), but 6 > 2, so 56 > 52",
    examples: [
      { problem: "Compare 67 and 82.", solution: "6 tens < 8 tens, so 67 < 82." },
      { problem: "Compare 54 and 57.", solution: "Same tens (5 = 5). Compare ones: 4 < 7. So 54 < 57." }
    ],
    exercises: [
      { type: 'mc', question: "Which is greater: 73 or 69?", options: ["69", "73", "They are equal"], answer: 1, explanation: "7 tens > 6 tens, so 73 > 69." },
      { type: 'tf', question: "48 > 52", answer: false, explanation: "4 tens < 5 tens, so 48 < 52." },
      { type: 'fb', question: "Fill in the symbol: 35 ___ 35", answer: "=", explanation: "35 equals 35, so we use the = sign." }
    ] },

  { id: 15, title: "Adding Tens", description: "Add round tens together.",
    content: "Adding tens is just like adding single digits, then putting a 0 at the end.\n\n• 20 + 30 = 50 (because 2 + 3 = 5, then add the 0)\n• 40 + 50 = 90\n• Think of it as adding bundles of 10\n\nThis works because 2 tens + 3 tens = 5 tens = 50.",
    examples: [
      { problem: "30 + 40 = ?", solution: "3 tens + 4 tens = 7 tens = 70." },
      { problem: "50 + 30 = ?", solution: "5 tens + 3 tens = 8 tens = 80." }
    ],
    exercises: [
      { type: 'mc', question: "20 + 60 = ?", options: ["70", "80", "90", "26"], answer: 1, explanation: "2 tens + 6 tens = 8 tens = 80." },
      { type: 'fb', question: "40 + 40 = ___", answer: "80", explanation: "4 tens + 4 tens = 8 tens = 80." },
      { type: 'tf', question: "50 + 50 = 100", answer: true, explanation: "Correct! 5 tens + 5 tens = 10 tens = 100." }
    ] },

  { id: 16, title: "Subtracting Tens", description: "Subtract round tens.",
    content: "Subtracting tens is like subtracting single digits, then adding the 0.\n\n• 80 − 30 = 50 (because 8 − 3 = 5, then add the 0)\n• 70 − 20 = 50\n• 90 − 40 = 50\n\nThink of removing bundles of 10.",
    examples: [
      { problem: "60 − 20 = ?", solution: "6 tens − 2 tens = 4 tens = 40." },
      { problem: "100 − 30 = ?", solution: "10 tens − 3 tens = 7 tens = 70." }
    ],
    exercises: [
      { type: 'mc', question: "90 − 50 = ?", options: ["30", "40", "50", "45"], answer: 1, explanation: "9 tens − 5 tens = 4 tens = 40." },
      { type: 'fb', question: "70 − 30 = ___", answer: "40", explanation: "7 tens − 3 tens = 4 tens = 40." },
      { type: 'tf', question: "80 − 80 = 0", answer: true, explanation: "Correct! Any number minus itself is 0." }
    ] },

  { id: 17, title: "Word Problems: Addition", description: "Solve simple word problems using addition.",
    content: "Word problems tell a story where you need to find a total.\n\nClue words for addition: altogether, total, in all, combined, both, sum.\n\nSteps:\n• Read the problem carefully\n• Find the numbers\n• Look for clue words\n• Write the number sentence\n• Solve and check",
    examples: [
      { problem: "Maria has 5 pencils. Ivan gives her 3 more. How many pencils does she have now?", solution: "5 + 3 = 8 pencils. She started with 5 and got 3 more." },
      { problem: "There are 7 red balloons and 6 blue balloons. How many balloons altogether?", solution: "7 + 6 = 13 balloons altogether." }
    ],
    exercises: [
      { type: 'mc', question: "Peter has 8 stickers. He gets 4 more. How many stickers does he have?", options: ["10", "11", "12", "13"], answer: 2, explanation: "8 + 4 = 12 stickers." },
      { type: 'fb', question: "A box has 6 red balls and 9 green balls. How many balls in total? ___", answer: "15", explanation: "6 + 9 = 15 balls total." },
      { type: 'tf', question: "If you have 7 candies and find 5 more, you have 13 candies.", answer: false, explanation: "7 + 5 = 12 candies, not 13." }
    ] },

  { id: 18, title: "Word Problems: Subtraction", description: "Solve simple word problems using subtraction.",
    content: "Subtraction word problems involve taking away, finding differences, or how many are left.\n\nClue words: left, remaining, fewer, less, difference, take away, how many more.\n\nSteps:\n• Read the problem\n• Find the numbers\n• Look for clue words\n• Write the subtraction sentence\n• Solve",
    examples: [
      { problem: "Ana has 12 cookies. She eats 4. How many are left?", solution: "12 − 4 = 8 cookies are left." },
      { problem: "There were 15 birds. 7 flew away. How many remain?", solution: "15 − 7 = 8 birds remain." }
    ],
    exercises: [
      { type: 'mc', question: "A store has 18 books. 6 are sold. How many are left?", options: ["10", "11", "12", "13"], answer: 2, explanation: "18 − 6 = 12 books left." },
      { type: 'fb', question: "You have 14 grapes and eat 5. How many are left? ___", answer: "9", explanation: "14 − 5 = 9 grapes left." },
      { type: 'tf', question: "If 11 children are playing and 3 go home, 7 children are left.", answer: false, explanation: "11 − 3 = 8 children, not 7." }
    ] },

  { id: 19, title: "Measurement: Length", description: "Measure lengths using centimeters.",
    content: "We measure length to find out how long or tall something is.\n\n• The centimeter (cm) is a unit of length\n• A ruler shows centimeters\n• Your finger is about 1 cm wide\n• A new pencil is about 19 cm long\n\nTo measure: put one end at 0 on the ruler, read where the other end reaches.",
    examples: [
      { problem: "A crayon is 9 cm long. A pen is 14 cm long. How much longer is the pen?", solution: "14 − 9 = 5 cm. The pen is 5 cm longer." },
      { problem: "Two ribbons are 8 cm and 6 cm. What is their total length?", solution: "8 + 6 = 14 cm total." }
    ],
    exercises: [
      { type: 'mc', question: "A book is 20 cm tall. A notebook is 15 cm tall. What is the difference?", options: ["3 cm", "4 cm", "5 cm", "6 cm"], answer: 2, explanation: "20 − 15 = 5 cm difference." },
      { type: 'tf', question: "Your thumb is about 1 cm wide.", answer: true, explanation: "Yes, a thumb width is approximately 1 centimeter." },
      { type: 'fb', question: "A string is 7 cm and another is 8 cm. Together they are ___ cm.", answer: "15", explanation: "7 + 8 = 15 cm." }
    ] },

  { id: 20, title: "Measurement: Weight", description: "Learn about measuring weight in kilograms.",
    content: "Weight tells us how heavy something is.\n\n• The kilogram (kg) is a unit of weight\n• 1 kg = a bag of sugar or a liter of water\n• We use a scale to measure weight\n\nLight things: an apple ≈ less than 1 kg.\nHeavy things: a watermelon ≈ about 5 kg.",
    examples: [
      { problem: "A bag of flour weighs 2 kg. A bag of rice weighs 5 kg. What is the total weight?", solution: "2 + 5 = 7 kg total." },
      { problem: "A box weighs 10 kg. You remove 3 kg. How heavy is it now?", solution: "10 − 3 = 7 kg." }
    ],
    exercises: [
      { type: 'mc', question: "A cat weighs 4 kg and a dog weighs 12 kg. How much heavier is the dog?", options: ["6 kg", "7 kg", "8 kg", "9 kg"], answer: 2, explanation: "12 − 4 = 8 kg heavier." },
      { type: 'tf', question: "1 kilogram equals 1000 grams.", answer: true, explanation: "Yes, 1 kg = 1000 g." },
      { type: 'fb', question: "Three bags weigh 3 kg, 4 kg, and 5 kg. Total weight: ___ kg", answer: "12", explanation: "3 + 4 + 5 = 12 kg." }
    ] },

  { id: 21, title: "Time: Hours", description: "Learn to read hours on a clock.",
    content: "A clock has two hands:\n\n• The short hand shows the HOUR\n• The long hand shows the MINUTES\n• When the long hand points to 12, it's exactly on the hour\n• A day has 24 hours\n• There are 12 numbers on a clock face\n\nWe read: 'It is 3 o'clock' when the short hand points to 3 and the long hand to 12.",
    examples: [
      { problem: "The short hand points to 7, the long hand to 12. What time is it?", solution: "It is 7 o'clock." },
      { problem: "School starts at 8 o'clock and ends at 1 o'clock. How many hours?", solution: "From 8 to 1 (afternoon) = 5 hours." }
    ],
    exercises: [
      { type: 'mc', question: "If the short hand is on 5 and the long hand is on 12, what time is it?", options: ["12 o'clock", "5 o'clock", "5:12", "12:05"], answer: 1, explanation: "Short hand on 5, long hand on 12 = 5 o'clock." },
      { type: 'tf', question: "A day has 24 hours.", answer: true, explanation: "Correct! A full day from midnight to midnight is 24 hours." },
      { type: 'fb', question: "How many hours from 2 o'clock to 6 o'clock? ___", answer: "4", explanation: "From 2 to 6 is 4 hours (2→3→4→5→6)." }
    ] },

  { id: 22, title: "Shapes: Square, Rectangle, Triangle, Circle", description: "Identify and describe basic 2D shapes.",
    content: "Basic shapes are all around us!\n\n• Square: 4 equal sides, 4 right angles (like a window)\n• Rectangle: 4 sides (opposite sides equal), 4 right angles (like a door)\n• Triangle: 3 sides, 3 angles (like a roof)\n• Circle: round, no sides, no corners (like a wheel)\n\nShapes with straight sides are called polygons.",
    examples: [
      { problem: "How many sides does a triangle have?", solution: "A triangle has 3 sides. The prefix 'tri' means three." },
      { problem: "What shape is a clock face?", solution: "A clock face is a circle — it is round with no corners." }
    ],
    exercises: [
      { type: 'mc', question: "Which shape has 4 equal sides?", options: ["Triangle", "Circle", "Square", "Rectangle"], answer: 2, explanation: "A square has 4 sides that are all the same length." },
      { type: 'tf', question: "A circle has 0 corners.", answer: true, explanation: "Correct! A circle is round and has no corners (vertices)." },
      { type: 'fb', question: "A rectangle has ___ sides.", answer: "4", explanation: "A rectangle has 4 sides, with opposite sides being equal." }
    ] },

  { id: 23, title: "Patterns and Sequences", description: "Recognize and continue number and shape patterns.",
    content: "A pattern is something that repeats or follows a rule.\n\n• Number patterns: 2, 4, 6, 8, ... (add 2 each time)\n• Shape patterns: ●▲●▲●▲... (circle, triangle, repeat)\n• Color patterns: red, blue, red, blue, ...\n\nTo continue a pattern, find the rule and apply it.",
    examples: [
      { problem: "What comes next? 5, 10, 15, 20, ___", solution: "25 comes next. The rule is: add 5 each time." },
      { problem: "What comes next? 1, 3, 5, 7, ___", solution: "9 comes next. The rule is: add 2 each time (odd numbers)." }
    ],
    exercises: [
      { type: 'mc', question: "Continue the pattern: 3, 6, 9, 12, ___", options: ["13", "14", "15", "16"], answer: 2, explanation: "The rule is add 3. 12 + 3 = 15." },
      { type: 'fb', question: "Pattern: 10, 20, 30, 40, ___", answer: "50", explanation: "Add 10 each time. 40 + 10 = 50." },
      { type: 'tf', question: "In the pattern 2, 4, 6, 8, the next number is 9.", answer: false, explanation: "The pattern adds 2 each time. 8 + 2 = 10, not 9." }
    ] },

  { id: 24, title: "Even and Odd Numbers", description: "Learn which numbers are even and which are odd.",
    content: "Even numbers can be split into two equal groups: 2, 4, 6, 8, 10, 12, 14...\nOdd numbers always have one left over: 1, 3, 5, 7, 9, 11, 13...\n\n• Even numbers end in 0, 2, 4, 6, or 8\n• Odd numbers end in 1, 3, 5, 7, or 9\n• Even + Even = Even, Odd + Odd = Even, Even + Odd = Odd",
    examples: [
      { problem: "Is 14 even or odd?", solution: "14 is even because it ends in 4 (an even digit)." },
      { problem: "Is 27 even or odd?", solution: "27 is odd because it ends in 7 (an odd digit)." }
    ],
    exercises: [
      { type: 'mc', question: "Which number is odd?", options: ["12", "8", "15", "20"], answer: 2, explanation: "15 ends in 5, which makes it odd." },
      { type: 'tf', question: "18 is an even number.", answer: true, explanation: "Yes, 18 ends in 8, so it is even." },
      { type: 'fb', question: "The first five even numbers are 2, 4, 6, 8, ___", answer: "10", explanation: "The even numbers continue: 2, 4, 6, 8, 10." }
    ] },

  { id: 25, title: "Review and Problem Solving", description: "Review everything learned in Grade 1 math.",
    content: "Let's review the key skills from this year:\n\n• Counting and comparing numbers to 100\n• Addition and subtraction within 20\n• Place value: tens and ones\n• Word problems with addition and subtraction\n• Measurement: cm, kg, hours\n• Shapes: square, rectangle, triangle, circle\n• Patterns, even and odd numbers",
    examples: [
      { problem: "There are 14 birds on a tree. 6 fly away, then 3 come back. How many birds are on the tree?", solution: "14 − 6 = 8, then 8 + 3 = 11 birds." },
      { problem: "A rope is 18 cm. Another is 7 cm. How much longer is the first rope?", solution: "18 − 7 = 11 cm longer." }
    ],
    exercises: [
      { type: 'mc', question: "9 + 8 = ?", options: ["16", "17", "18", "15"], answer: 1, explanation: "9 + 8 = 17." },
      { type: 'fb', question: "What is 20 − 13? ___", answer: "7", explanation: "20 − 13 = 7." },
      { type: 'tf', question: "A square has more sides than a triangle.", answer: true, explanation: "A square has 4 sides, a triangle has 3. So yes, 4 > 3." }
    ] },
];

export const mathGrade2: BookLesson[] = [
  { id: 1, title: "Numbers to 100 Review", description: "Review reading, writing, and comparing numbers to 100.",
    content: "Numbers from 1 to 100 are made of tens and ones.\n\n• 45 = 4 tens + 5 ones = 40 + 5\n• Compare by tens first, then ones\n• Numbers on a number line go from left (smaller) to right (bigger)\n\nOrdering: 23, 45, 67, 89 is in ascending (increasing) order.",
    examples: [
      { problem: "Order from least to greatest: 78, 34, 56", solution: "34, 56, 78 (compare tens: 3 < 5 < 7)." },
      { problem: "What number is halfway between 40 and 60?", solution: "50. It's 10 away from each." }
    ],
    exercises: [
      { type: 'mc', question: "Which is the greatest: 43, 67, 38, 71?", options: ["43", "67", "38", "71"], answer: 3, explanation: "71 has 7 tens, which is the most." },
      { type: 'fb', question: "Write the number: eight tens and two ones = ___", answer: "82", explanation: "8 tens = 80, plus 2 ones = 82." },
      { type: 'tf', question: "55 is between 50 and 60.", answer: true, explanation: "Yes, 50 < 55 < 60." }
    ] },

  { id: 2, title: "Addition Within 100 (No Carrying)", description: "Add two-digit numbers without carrying.",
    content: "To add without carrying, add tens to tens and ones to ones.\n\n• 32 + 25 = ? → Tens: 3 + 2 = 5, Ones: 2 + 5 = 7 → 57\n• 41 + 36 = ? → Tens: 4 + 3 = 7, Ones: 1 + 6 = 7 → 77\n\nThis works when the ones digits add up to 9 or less.",
    examples: [
      { problem: "23 + 45 = ?", solution: "Tens: 2 + 4 = 6. Ones: 3 + 5 = 8. Answer: 68." },
      { problem: "51 + 37 = ?", solution: "Tens: 5 + 3 = 8. Ones: 1 + 7 = 8. Answer: 88." }
    ],
    exercises: [
      { type: 'mc', question: "34 + 52 = ?", options: ["86", "76", "85", "96"], answer: 0, explanation: "Tens: 3+5=8, Ones: 4+2=6. Answer: 86." },
      { type: 'fb', question: "42 + 35 = ___", answer: "77", explanation: "Tens: 4+3=7, Ones: 2+5=7. Answer: 77." },
      { type: 'tf', question: "61 + 28 = 89", answer: true, explanation: "Tens: 6+2=8, Ones: 1+8=9. Answer: 89. Correct!" }
    ] },

  { id: 3, title: "Subtraction Within 100 (No Borrowing)", description: "Subtract two-digit numbers without borrowing.",
    content: "Subtract tens from tens and ones from ones.\n\n• 68 − 23 = ? → Tens: 6 − 2 = 4, Ones: 8 − 3 = 5 → 45\n• 97 − 34 = ? → Tens: 9 − 3 = 6, Ones: 7 − 4 = 3 → 63\n\nThis works when each ones digit being subtracted is smaller than the ones digit above it.",
    examples: [
      { problem: "86 − 43 = ?", solution: "Tens: 8−4=4, Ones: 6−3=3. Answer: 43." },
      { problem: "79 − 56 = ?", solution: "Tens: 7−5=2, Ones: 9−6=3. Answer: 23." }
    ],
    exercises: [
      { type: 'mc', question: "95 − 42 = ?", options: ["43", "53", "52", "63"], answer: 1, explanation: "Tens: 9−4=5, Ones: 5−2=3. Answer: 53." },
      { type: 'fb', question: "67 − 34 = ___", answer: "33", explanation: "Tens: 6−3=3, Ones: 7−4=3. Answer: 33." },
      { type: 'tf', question: "88 − 55 = 33", answer: true, explanation: "Tens: 8−5=3, Ones: 8−5=3. Answer: 33. Correct!" }
    ] },

  { id: 4, title: "Addition Within 100 (With Carrying)", description: "Add two-digit numbers when ones exceed 9.",
    content: "When ones add up to 10 or more, carry 1 ten to the tens column.\n\n• 47 + 35 = ?\n  Ones: 7 + 5 = 12. Write 2, carry 1.\n  Tens: 4 + 3 + 1 = 8.\n  Answer: 82.\n\nAlways start adding from the ones (right side) first!",
    examples: [
      { problem: "28 + 36 = ?", solution: "Ones: 8+6=14, write 4, carry 1. Tens: 2+3+1=6. Answer: 64." },
      { problem: "59 + 27 = ?", solution: "Ones: 9+7=16, write 6, carry 1. Tens: 5+2+1=8. Answer: 86." }
    ],
    exercises: [
      { type: 'mc', question: "45 + 38 = ?", options: ["73", "83", "82", "93"], answer: 1, explanation: "Ones: 5+8=13, write 3 carry 1. Tens: 4+3+1=8. Answer: 83." },
      { type: 'fb', question: "67 + 25 = ___", answer: "92", explanation: "Ones: 7+5=12, write 2 carry 1. Tens: 6+2+1=9. Answer: 92." },
      { type: 'tf', question: "38 + 47 = 85", answer: true, explanation: "Ones: 8+7=15, write 5 carry 1. Tens: 3+4+1=8. Answer: 85. Correct!" }
    ] },

  { id: 5, title: "Subtraction Within 100 (With Borrowing)", description: "Subtract when you need to borrow from tens.",
    content: "When the ones digit being subtracted is larger, borrow 1 ten.\n\n• 62 − 38 = ?\n  Ones: 2 < 8, so borrow: 12 − 8 = 4.\n  Tens: 5 (was 6, now −1) − 3 = 2.\n  Answer: 24.\n\nBorrowing means taking 1 ten (= 10 ones) from the tens column.",
    examples: [
      { problem: "53 − 27 = ?", solution: "Ones: 3<7, borrow: 13−7=6. Tens: 4−2=2. Answer: 26." },
      { problem: "81 − 45 = ?", solution: "Ones: 1<5, borrow: 11−5=6. Tens: 7−4=3. Answer: 36." }
    ],
    exercises: [
      { type: 'mc', question: "74 − 39 = ?", options: ["35", "45", "25", "34"], answer: 0, explanation: "Ones: 4<9, borrow: 14−9=5. Tens: 6−3=3. Answer: 35." },
      { type: 'fb', question: "92 − 57 = ___", answer: "35", explanation: "Ones: 2<7, borrow: 12−7=5. Tens: 8−5=3. Answer: 35." },
      { type: 'tf', question: "60 − 24 = 36", answer: true, explanation: "Ones: 0<4, borrow: 10−4=6. Tens: 5−2=3. Answer: 36. Correct!" }
    ] },

  { id: 6, title: "Multiplication: Concept", description: "Understand multiplication as repeated addition.",
    content: "Multiplication is a faster way to add equal groups.\n\n• 3 × 4 means 3 groups of 4 = 4 + 4 + 4 = 12\n• The × sign means 'times' or 'groups of'\n• 5 × 2 = 2 + 2 + 2 + 2 + 2 = 10\n\nMultiplication makes counting equal groups much faster!",
    examples: [
      { problem: "4 × 3 = ?", solution: "4 groups of 3 = 3 + 3 + 3 + 3 = 12." },
      { problem: "2 × 6 = ?", solution: "2 groups of 6 = 6 + 6 = 12." }
    ],
    exercises: [
      { type: 'mc', question: "3 × 5 = ?", options: ["12", "15", "8", "20"], answer: 1, explanation: "3 groups of 5 = 5 + 5 + 5 = 15." },
      { type: 'fb', question: "4 × 2 = ___", answer: "8", explanation: "4 groups of 2 = 2 + 2 + 2 + 2 = 8." },
      { type: 'tf', question: "5 × 3 and 3 × 5 give the same answer.", answer: true, explanation: "Yes! Multiplication is commutative: 5×3 = 3×5 = 15." }
    ] },

  { id: 7, title: "Multiplication by 2", description: "Learn the multiplication table of 2.",
    content: "The 2 times table — doubles!\n\n• 1×2=2, 2×2=4, 3×2=6, 4×2=8, 5×2=10\n• 6×2=12, 7×2=14, 8×2=16, 9×2=18, 10×2=20\n\nMultiplying by 2 is the same as doubling. All results are even numbers.",
    examples: [
      { problem: "7 × 2 = ?", solution: "7 × 2 = 14. Double 7 is 14." },
      { problem: "2 × 9 = ?", solution: "2 × 9 = 18. Double 9 is 18." }
    ],
    exercises: [
      { type: 'mc', question: "8 × 2 = ?", options: ["14", "15", "16", "18"], answer: 2, explanation: "8 × 2 = 16. Double 8 is 16." },
      { type: 'fb', question: "6 × 2 = ___", answer: "12", explanation: "6 × 2 = 12." },
      { type: 'tf', question: "2 × 10 = 20", answer: true, explanation: "Correct! 2 × 10 = 20." }
    ] },

  { id: 8, title: "Multiplication by 3", description: "Learn the multiplication table of 3.",
    content: "The 3 times table:\n\n• 1×3=3, 2×3=6, 3×3=9, 4×3=12, 5×3=15\n• 6×3=18, 7×3=21, 8×3=24, 9×3=27, 10×3=30\n\nPattern: the ones digits go 3, 6, 9, 2, 5, 8, 1, 4, 7, 0 — repeating!\nThe digit sums are always divisible by 3.",
    examples: [
      { problem: "4 × 3 = ?", solution: "4 × 3 = 12. Think: 3+3+3+3 = 12." },
      { problem: "3 × 8 = ?", solution: "3 × 8 = 24. Think: 8+8+8 = 24." }
    ],
    exercises: [
      { type: 'mc', question: "7 × 3 = ?", options: ["18", "21", "24", "27"], answer: 1, explanation: "7 × 3 = 21." },
      { type: 'fb', question: "9 × 3 = ___", answer: "27", explanation: "9 × 3 = 27." },
      { type: 'tf', question: "5 × 3 = 16", answer: false, explanation: "5 × 3 = 15, not 16." }
    ] },

  { id: 9, title: "Multiplication by 4", description: "Learn the multiplication table of 4.",
    content: "The 4 times table — double the doubles!\n\n• 1×4=4, 2×4=8, 3×4=12, 4×4=16, 5×4=20\n• 6×4=24, 7×4=28, 8×4=32, 9×4=36, 10×4=40\n\nTrick: multiply by 2, then by 2 again. Example: 6×4 = 6×2×2 = 12×2 = 24.",
    examples: [
      { problem: "5 × 4 = ?", solution: "5 × 4 = 20. Or: 5×2=10, 10×2=20." },
      { problem: "8 × 4 = ?", solution: "8 × 4 = 32. Or: 8×2=16, 16×2=32." }
    ],
    exercises: [
      { type: 'mc', question: "6 × 4 = ?", options: ["20", "22", "24", "26"], answer: 2, explanation: "6 × 4 = 24." },
      { type: 'fb', question: "9 × 4 = ___", answer: "36", explanation: "9 × 4 = 36." },
      { type: 'tf', question: "7 × 4 = 28", answer: true, explanation: "Correct! 7 × 4 = 28." }
    ] },

  { id: 10, title: "Multiplication by 5", description: "Learn the multiplication table of 5.",
    content: "The 5 times table — easy pattern!\n\n• 1×5=5, 2×5=10, 3×5=15, 4×5=20, 5×5=25\n• 6×5=30, 7×5=35, 8×5=40, 9×5=45, 10×5=50\n\nPattern: results always end in 0 or 5.\nTrick: multiply by 10, then divide by 2. Example: 7×5 = 70÷2 = 35.",
    examples: [
      { problem: "6 × 5 = ?", solution: "6 × 5 = 30. (60 ÷ 2 = 30)" },
      { problem: "8 × 5 = ?", solution: "8 × 5 = 40. (80 ÷ 2 = 40)" }
    ],
    exercises: [
      { type: 'mc', question: "7 × 5 = ?", options: ["30", "35", "40", "45"], answer: 1, explanation: "7 × 5 = 35." },
      { type: 'fb', question: "9 × 5 = ___", answer: "45", explanation: "9 × 5 = 45." },
      { type: 'tf', question: "All multiples of 5 end in 0 or 5.", answer: true, explanation: "Correct! 5, 10, 15, 20, 25, 30... always end in 0 or 5." }
    ] },

  { id: 11, title: "Division: Concept", description: "Understand division as sharing or grouping equally.",
    content: "Division means splitting into equal groups.\n\n• 12 ÷ 3 = 4 (12 split into 3 equal groups gives 4 in each)\n• 12 ÷ 4 = 3 (12 split into 4 equal groups gives 3 in each)\n• The ÷ sign means 'divided by'\n\nDivision is the opposite of multiplication: if 3 × 4 = 12, then 12 ÷ 3 = 4.",
    examples: [
      { problem: "10 ÷ 2 = ?", solution: "10 ÷ 2 = 5. Share 10 between 2 groups: 5 in each." },
      { problem: "15 ÷ 5 = ?", solution: "15 ÷ 5 = 3. Share 15 between 5 groups: 3 in each." }
    ],
    exercises: [
      { type: 'mc', question: "20 ÷ 4 = ?", options: ["4", "5", "6", "8"], answer: 1, explanation: "20 ÷ 4 = 5. Four groups of 5 make 20." },
      { type: 'fb', question: "18 ÷ 3 = ___", answer: "6", explanation: "18 ÷ 3 = 6. Three groups of 6 make 18." },
      { type: 'tf', question: "You cannot divide by 0.", answer: true, explanation: "Correct! Division by zero is undefined — it's impossible." }
    ] },

  { id: 12, title: "Division by 2", description: "Practice dividing numbers by 2 (halving).",
    content: "Dividing by 2 means finding half.\n\n• 8 ÷ 2 = 4 (half of 8 is 4)\n• 14 ÷ 2 = 7 (half of 14 is 7)\n• 20 ÷ 2 = 10 (half of 20 is 10)\n\nOnly even numbers divide evenly by 2.",
    examples: [
      { problem: "16 ÷ 2 = ?", solution: "16 ÷ 2 = 8. Half of 16 is 8." },
      { problem: "12 ÷ 2 = ?", solution: "12 ÷ 2 = 6. Half of 12 is 6." }
    ],
    exercises: [
      { type: 'mc', question: "18 ÷ 2 = ?", options: ["7", "8", "9", "10"], answer: 2, explanation: "18 ÷ 2 = 9. Half of 18 is 9." },
      { type: 'fb', question: "10 ÷ 2 = ___", answer: "5", explanation: "10 ÷ 2 = 5. Half of 10 is 5." },
      { type: 'tf', question: "Half of 6 is 3.", answer: true, explanation: "Yes! 6 ÷ 2 = 3." }
    ] },

  { id: 13, title: "Division by 3", description: "Practice dividing numbers by 3.",
    content: "Dividing by 3 means splitting into three equal parts.\n\n• 9 ÷ 3 = 3\n• 15 ÷ 3 = 5\n• 21 ÷ 3 = 7\n• 27 ÷ 3 = 9\n\nUse the ×3 table backwards: if 3 × 7 = 21, then 21 ÷ 3 = 7.",
    examples: [
      { problem: "24 ÷ 3 = ?", solution: "24 ÷ 3 = 8. Because 3 × 8 = 24." },
      { problem: "12 ÷ 3 = ?", solution: "12 ÷ 3 = 4. Because 3 × 4 = 12." }
    ],
    exercises: [
      { type: 'mc', question: "18 ÷ 3 = ?", options: ["5", "6", "7", "8"], answer: 1, explanation: "18 ÷ 3 = 6. Because 3 × 6 = 18." },
      { type: 'fb', question: "30 ÷ 3 = ___", answer: "10", explanation: "30 ÷ 3 = 10. Because 3 × 10 = 30." },
      { type: 'tf', question: "27 ÷ 3 = 8", answer: false, explanation: "27 ÷ 3 = 9, not 8. Because 3 × 9 = 27." }
    ] },

  { id: 14, title: "Numbers to 1000", description: "Read and write numbers from 100 to 1000.",
    content: "Three-digit numbers have hundreds, tens, and ones.\n\n• 356 = 3 hundreds + 5 tens + 6 ones = 300 + 50 + 6\n• 100 = 1 hundred, 500 = 5 hundreds, 1000 = 10 hundreds\n• Place values: Hundreds | Tens | Ones\n\nReading: 725 = seven hundred twenty-five.",
    examples: [
      { problem: "What number has 4 hundreds, 2 tens, 8 ones?", solution: "4 hundreds + 2 tens + 8 ones = 428." },
      { problem: "Write 607 in expanded form.", solution: "607 = 600 + 0 + 7 = 600 + 7." }
    ],
    exercises: [
      { type: 'mc', question: "How many hundreds in 853?", options: ["3", "5", "8", "85"], answer: 2, explanation: "853 has 8 hundreds (the digit in the hundreds place)." },
      { type: 'fb', question: "300 + 40 + 9 = ___", answer: "349", explanation: "3 hundreds + 4 tens + 9 ones = 349." },
      { type: 'tf', question: "1000 has 10 hundreds.", answer: true, explanation: "Correct! 10 × 100 = 1000." }
    ] },

  { id: 15, title: "Hundreds, Tens, Ones", description: "Understand place value in three-digit numbers.",
    content: "Each digit in a three-digit number has a specific value based on its position.\n\n• In 572: the 5 is worth 500, the 7 is worth 70, the 2 is worth 2\n• Expanded form: 572 = 500 + 70 + 2\n• The hundreds place is worth 10 times the tens place\n\nChanging any digit changes the number significantly.",
    examples: [
      { problem: "What is the value of 6 in 639?", solution: "The 6 is in the hundreds place, so it's worth 600." },
      { problem: "In 482, which digit has the least value?", solution: "The 2 in the ones place has the least value (worth 2)." }
    ],
    exercises: [
      { type: 'mc', question: "What is the value of 3 in 345?", options: ["3", "30", "300", "345"], answer: 2, explanation: "The 3 is in the hundreds place = 300." },
      { type: 'fb', question: "In 917, the tens digit is ___", answer: "1", explanation: "917: hundreds=9, tens=1, ones=7." },
      { type: 'tf', question: "In 406, the 0 means there are no tens.", answer: true, explanation: "Correct! 406 = 400 + 0 + 6. There are zero tens." }
    ] },

  { id: 16, title: "Comparing Numbers to 1000", description: "Compare three-digit numbers.",
    content: "To compare three-digit numbers:\n\n1. Compare hundreds first\n2. If hundreds are equal, compare tens\n3. If tens are also equal, compare ones\n\nExample: 456 vs 439 → hundreds 4=4, tens 5>3, so 456 > 439.",
    examples: [
      { problem: "Compare 328 and 582.", solution: "3 hundreds < 5 hundreds, so 328 < 582." },
      { problem: "Compare 741 and 749.", solution: "Hundreds: 7=7. Tens: 4=4. Ones: 1<9. So 741 < 749." }
    ],
    exercises: [
      { type: 'mc', question: "Which is greater: 567 or 576?", options: ["567", "576", "They are equal"], answer: 1, explanation: "Hundreds: 5=5. Tens: 6<7. So 576 > 567." },
      { type: 'tf', question: "892 > 829", answer: true, explanation: "Hundreds: 8=8. Tens: 9>2. So 892 > 829." },
      { type: 'fb', question: "Put the sign: 403 ___ 430 (use < or >)", answer: "<", explanation: "Hundreds: 4=4. Tens: 0<3. So 403 < 430." }
    ] },

  { id: 17, title: "Addition of Hundreds", description: "Add round hundreds.",
    content: "Adding hundreds is like adding ones with two zeros.\n\n• 200 + 300 = 500 (because 2 + 3 = 5)\n• 400 + 500 = 900\n• 600 + 400 = 1000\n\nThink of it as counting groups of 100.",
    examples: [
      { problem: "300 + 500 = ?", solution: "3 hundreds + 5 hundreds = 8 hundreds = 800." },
      { problem: "700 + 200 = ?", solution: "7 hundreds + 2 hundreds = 9 hundreds = 900." }
    ],
    exercises: [
      { type: 'mc', question: "400 + 300 = ?", options: ["600", "700", "800", "43"], answer: 1, explanation: "4 hundreds + 3 hundreds = 7 hundreds = 700." },
      { type: 'fb', question: "500 + 500 = ___", answer: "1000", explanation: "5 hundreds + 5 hundreds = 10 hundreds = 1000." },
      { type: 'tf', question: "600 + 300 = 900", answer: true, explanation: "Correct! 6+3=9, so 600+300=900." }
    ] },

  { id: 18, title: "Subtraction of Hundreds", description: "Subtract round hundreds.",
    content: "Subtracting hundreds is like subtracting ones with two zeros.\n\n• 800 − 300 = 500 (because 8 − 3 = 5)\n• 1000 − 400 = 600\n• 700 − 700 = 0\n\nThink of removing groups of 100.",
    examples: [
      { problem: "900 − 400 = ?", solution: "9 hundreds − 4 hundreds = 5 hundreds = 500." },
      { problem: "1000 − 600 = ?", solution: "10 hundreds − 6 hundreds = 4 hundreds = 400." }
    ],
    exercises: [
      { type: 'mc', question: "700 − 200 = ?", options: ["400", "500", "600", "52"], answer: 1, explanation: "7 hundreds − 2 hundreds = 5 hundreds = 500." },
      { type: 'fb', question: "800 − 500 = ___", answer: "300", explanation: "8 − 5 = 3, so 800 − 500 = 300." },
      { type: 'tf', question: "1000 − 1000 = 0", answer: true, explanation: "Correct! Any number minus itself equals 0." }
    ] },

  { id: 19, title: "Word Problems: Multiplication", description: "Solve word problems using multiplication.",
    content: "Multiplication word problems involve equal groups.\n\nClue words: each, every, per, times, groups of, rows of.\n\nSteps:\n• Identify the number of groups\n• Identify how many in each group\n• Multiply to find the total",
    examples: [
      { problem: "A shop has 4 shelves. Each shelf has 5 toys. How many toys in total?", solution: "4 × 5 = 20 toys." },
      { problem: "There are 3 boxes. Each box has 8 crayons. How many crayons altogether?", solution: "3 × 8 = 24 crayons." }
    ],
    exercises: [
      { type: 'mc', question: "6 children each have 3 balloons. How many balloons in total?", options: ["9", "15", "18", "21"], answer: 2, explanation: "6 × 3 = 18 balloons." },
      { type: 'fb', question: "5 bags with 4 apples each = ___ apples total", answer: "20", explanation: "5 × 4 = 20 apples." },
      { type: 'tf', question: "7 rows of 2 chairs = 15 chairs", answer: false, explanation: "7 × 2 = 14 chairs, not 15." }
    ] },

  { id: 20, title: "Word Problems: Mixed Operations", description: "Solve word problems that mix addition, subtraction, and multiplication.",
    content: "Some problems need more than one step.\n\nSteps:\n• Read carefully and identify what's asked\n• Decide which operations to use\n• Solve step by step\n• Check your answer makes sense",
    examples: [
      { problem: "Maria has 3 packs of 5 stickers. She gives 4 stickers away. How many does she have?", solution: "Step 1: 3 × 5 = 15 stickers. Step 2: 15 − 4 = 11 stickers left." },
      { problem: "Peter reads 8 pages Monday and 2 × 8 pages Tuesday. How many pages total?", solution: "Monday: 8. Tuesday: 2×8=16. Total: 8+16 = 24 pages." }
    ],
    exercises: [
      { type: 'mc', question: "You buy 4 pens at 3 leva each and pay with 20 leva. What's your change?", options: ["6 leva", "7 leva", "8 leva", "9 leva"], answer: 2, explanation: "4 × 3 = 12 leva spent. 20 − 12 = 8 leva change." },
      { type: 'fb', question: "5 × 4 + 10 = ___", answer: "30", explanation: "5 × 4 = 20, then 20 + 10 = 30." },
      { type: 'tf', question: "3 × 3 + 3 = 12", answer: true, explanation: "3 × 3 = 9, then 9 + 3 = 12. Correct!" }
    ] },

  { id: 21, title: "Measurement: Meters and Centimeters", description: "Learn about meters and their relationship to centimeters.",
    content: "The meter (m) is a longer unit of length.\n\n• 1 meter = 100 centimeters\n• A door is about 2 meters tall\n• Your arm span is about 1 meter\n\nWe use meters for bigger things and centimeters for smaller things.\nm and cm can be combined: 1 m 25 cm = 125 cm.",
    examples: [
      { problem: "Convert 3 m to cm.", solution: "3 m = 3 × 100 = 300 cm." },
      { problem: "Convert 250 cm to m and cm.", solution: "250 cm = 2 m 50 cm (because 200 cm = 2 m, plus 50 cm left)." }
    ],
    exercises: [
      { type: 'mc', question: "How many centimeters are in 5 meters?", options: ["50", "500", "5000", "5"], answer: 1, explanation: "5 m = 5 × 100 = 500 cm." },
      { type: 'fb', question: "1 m 30 cm = ___ cm", answer: "130", explanation: "1 m = 100 cm, plus 30 cm = 130 cm." },
      { type: 'tf', question: "2 m is longer than 150 cm.", answer: true, explanation: "2 m = 200 cm, and 200 > 150." }
    ] },

  { id: 22, title: "Measurement: Liters", description: "Learn about measuring liquids in liters.",
    content: "The liter (L) measures how much liquid a container holds.\n\n• A large water bottle is about 1 liter\n• A bucket holds about 10 liters\n• A bathtub holds about 150 liters\n\nWe use liters to measure water, juice, milk, and other liquids.",
    examples: [
      { problem: "A jug holds 2 L. How many liters in 4 jugs?", solution: "4 × 2 = 8 liters." },
      { problem: "You pour 3 L from a 10 L bucket. How much is left?", solution: "10 − 3 = 7 liters left." }
    ],
    exercises: [
      { type: 'mc', question: "A bottle holds 2 L. How many liters in 5 bottles?", options: ["7", "8", "10", "12"], answer: 2, explanation: "5 × 2 = 10 liters." },
      { type: 'tf', question: "1 liter equals 1000 milliliters.", answer: true, explanation: "Correct! 1 L = 1000 mL." },
      { type: 'fb', question: "8 L − 3 L = ___ L", answer: "5", explanation: "8 − 3 = 5 liters." }
    ] },

  { id: 23, title: "Time: Minutes and Hours", description: "Learn about minutes in an hour and read clocks more precisely.",
    content: "Time facts:\n\n• 1 hour = 60 minutes\n• Half an hour = 30 minutes\n• Quarter of an hour = 15 minutes\n• The long hand (minute hand) goes all the way around in 1 hour\n• Each number on the clock = 5 minutes\n\nReading: When the long hand is on 6, it's half past. On 3, it's quarter past.",
    examples: [
      { problem: "It's 3:30. How many minutes past 3?", solution: "30 minutes past 3. The long hand is on 6 (half past)." },
      { problem: "How many minutes from 2:00 to 2:45?", solution: "45 minutes (three-quarters of an hour)." }
    ],
    exercises: [
      { type: 'mc', question: "How many minutes are in 2 hours?", options: ["100", "120", "90", "200"], answer: 1, explanation: "2 × 60 = 120 minutes." },
      { type: 'tf', question: "Quarter past 4 means 4:15.", answer: true, explanation: "Correct! Quarter = 15 minutes, so quarter past 4 = 4:15." },
      { type: 'fb', question: "1 hour = ___ minutes", answer: "60", explanation: "There are 60 minutes in one hour." }
    ] },

  { id: 24, title: "Geometric Shapes Review", description: "Review 2D shapes and learn about 3D shapes.",
    content: "2D shapes are flat: squares, rectangles, triangles, circles.\n\n3D shapes have depth:\n• Cube: 6 square faces (like a dice)\n• Rectangular prism: 6 rectangular faces (like a box)\n• Sphere: round in all directions (like a ball)\n• Cylinder: 2 circular faces and 1 curved surface (like a can)\n• Cone: 1 circular face and 1 pointed top (like an ice cream cone)",
    examples: [
      { problem: "How many faces does a cube have?", solution: "A cube has 6 faces. All faces are squares." },
      { problem: "What 3D shape is a ball?", solution: "A ball is a sphere." }
    ],
    exercises: [
      { type: 'mc', question: "Which 3D shape has 2 circular faces?", options: ["Cube", "Cone", "Cylinder", "Sphere"], answer: 2, explanation: "A cylinder has 2 circular faces (top and bottom)." },
      { type: 'tf', question: "A sphere has no flat faces.", answer: true, explanation: "Correct! A sphere is completely round with no flat surfaces." },
      { type: 'fb', question: "A dice is shaped like a ___.", answer: "cube", explanation: "A dice is a cube — it has 6 square faces." }
    ] },

  { id: 25, title: "Problem-Solving Strategies", description: "Review and practice problem-solving with Grade 2 skills.",
    content: "Problem-solving strategies:\n\n• Draw a picture to visualize the problem\n• Look for patterns\n• Work backwards from the answer\n• Make a list or table\n• Use simpler numbers first, then apply the method\n\nAlways check: Does my answer make sense?",
    examples: [
      { problem: "A farmer has 4 pens with 5 chickens each, plus 3 extra chickens. How many chickens?", solution: "4 × 5 = 20 in pens, + 3 extra = 23 chickens total." },
      { problem: "You have 50 stickers. You give 8 to each of 5 friends. How many are left?", solution: "Given away: 5 × 8 = 40. Left: 50 − 40 = 10 stickers." }
    ],
    exercises: [
      { type: 'mc', question: "A bus has 9 rows with 4 seats each. 5 seats are empty. How many passengers?", options: ["31", "36", "41", "26"], answer: 0, explanation: "Total seats: 9×4=36. Passengers: 36−5=31." },
      { type: 'fb', question: "3 × 7 − 5 = ___", answer: "16", explanation: "3 × 7 = 21, then 21 − 5 = 16." },
      { type: 'tf', question: "100 − 4 × 10 = 60", answer: true, explanation: "4 × 10 = 40. 100 − 40 = 60. Correct!" }
    ] },
];

export const mathGrade3: BookLesson[] = [
  { id: 1, title: "Numbers to 10,000", description: "Read, write, and understand numbers up to 10,000.",
    content: "Four-digit numbers use thousands, hundreds, tens, and ones.\n\n• 3,456 = 3 thousands + 4 hundreds + 5 tens + 6 ones\n• Place values: Th | H | T | O\n• 1,000 = 10 hundreds = 100 tens = 1,000 ones\n\nExpanded form: 7,289 = 7,000 + 200 + 80 + 9",
    examples: [
      { problem: "What number: 5 thousands, 0 hundreds, 3 tens, 7 ones?", solution: "5,037." },
      { problem: "Write 6,401 in expanded form.", solution: "6,401 = 6,000 + 400 + 0 + 1 = 6,000 + 400 + 1." }
    ],
    exercises: [
      { type: 'mc', question: "How many thousands in 8,245?", options: ["2", "4", "5", "8"], answer: 3, explanation: "8,245 has 8 thousands." },
      { type: 'fb', question: "2,000 + 300 + 50 + 1 = ___", answer: "2351", explanation: "2,000+300+50+1 = 2,351." },
      { type: 'tf', question: "9,999 is the largest four-digit number.", answer: true, explanation: "Correct! The next number, 10,000, has five digits." }
    ] },

  { id: 2, title: "Multi-Digit Addition", description: "Add numbers with carrying across multiple columns.",
    content: "Add column by column from right to left. Carry when a column totals 10 or more.\n\n• 1,456 + 2,378:\n  Ones: 6+8=14 → write 4, carry 1\n  Tens: 5+7+1=13 → write 3, carry 1\n  Hundreds: 4+3+1=8\n  Thousands: 1+2=3\n  Answer: 3,834",
    examples: [
      { problem: "2,345 + 1,432 = ?", solution: "Ones:5+2=7. Tens:4+3=7. Hundreds:3+4=7. Thousands:2+1=3. Answer: 3,777." },
      { problem: "4,567 + 3,285 = ?", solution: "Ones:7+5=12(2,c1). Tens:6+8+1=15(5,c1). Hundreds:5+2+1=8. Thousands:4+3=7. Answer: 7,852." }
    ],
    exercises: [
      { type: 'mc', question: "3,456 + 2,318 = ?", options: ["5,674", "5,774", "5,764", "5,874"], answer: 1, explanation: "6+8=14(4,c1). 5+1+1=7. 4+3=7. 3+2=5. Answer: 5,774." },
      { type: 'fb', question: "1,500 + 2,500 = ___", answer: "4000", explanation: "1,500 + 2,500 = 4,000." },
      { type: 'tf', question: "2,222 + 3,333 = 5,555", answer: true, explanation: "Each column: 2+3=5. Answer: 5,555. Correct!" }
    ] },

  { id: 3, title: "Multi-Digit Subtraction", description: "Subtract with borrowing across columns.",
    content: "Subtract column by column from right to left. Borrow when needed.\n\n• 5,032 − 1,847:\n  Ones: 2<7, borrow: 12−7=5\n  Tens: 2(was 3,−1)<4, borrow: 12−4=8 (from hundreds: 0−1=−1, borrow from thousands)\n  This gets complex — work carefully!",
    examples: [
      { problem: "6,754 − 2,321 = ?", solution: "4−1=3. 5−2=3. 7−3=4. 6−2=4. Answer: 4,433." },
      { problem: "5,000 − 1,234 = ?", solution: "Borrow chain: 5000−1234 = 3,766." }
    ],
    exercises: [
      { type: 'mc', question: "8,563 − 3,241 = ?", options: ["5,322", "5,332", "5,222", "5,312"], answer: 0, explanation: "3−1=2. 6−4=2. 5−2=3. 8−3=5. Answer: 5,322." },
      { type: 'fb', question: "7,000 − 3,000 = ___", answer: "4000", explanation: "7−3=4 thousands = 4,000." },
      { type: 'tf', question: "4,500 − 2,500 = 2,000", answer: true, explanation: "Correct! 4,500 − 2,500 = 2,000." }
    ] },

  { id: 4, title: "Multiplication by 6 and 7", description: "Learn the 6 and 7 times tables.",
    content: "The 6 times table:\n1×6=6, 2×6=12, 3×6=18, 4×6=24, 5×6=30, 6×6=36, 7×6=42, 8×6=48, 9×6=54, 10×6=60\n\nThe 7 times table:\n1×7=7, 2×7=14, 3×7=21, 4×7=28, 5×7=35, 6×7=42, 7×7=49, 8×7=56, 9×7=63, 10×7=70",
    examples: [
      { problem: "8 × 6 = ?", solution: "8 × 6 = 48." },
      { problem: "7 × 7 = ?", solution: "7 × 7 = 49." }
    ],
    exercises: [
      { type: 'mc', question: "9 × 6 = ?", options: ["48", "54", "56", "63"], answer: 1, explanation: "9 × 6 = 54." },
      { type: 'fb', question: "8 × 7 = ___", answer: "56", explanation: "8 × 7 = 56." },
      { type: 'tf', question: "6 × 7 = 7 × 6 = 42", answer: true, explanation: "Correct! Multiplication is commutative." }
    ] },

  { id: 5, title: "Multiplication by 8 and 9", description: "Learn the 8 and 9 times tables.",
    content: "The 8 times table (double the ×4 table):\n1×8=8, 2×8=16, 3×8=24, 4×8=32, 5×8=40, 6×8=48, 7×8=56, 8×8=64, 9×8=72, 10×8=80\n\nThe 9 times table (finger trick!):\n1×9=9, 2×9=18, 3×9=27, 4×9=36, 5×9=45, 6×9=54, 7×9=63, 8×9=72, 9×9=81, 10×9=90\n\n9× trick: digits always sum to 9! (e.g., 27→2+7=9, 63→6+3=9)",
    examples: [
      { problem: "7 × 8 = ?", solution: "7 × 8 = 56." },
      { problem: "6 × 9 = ?", solution: "6 × 9 = 54. Check: 5+4=9 ✓" }
    ],
    exercises: [
      { type: 'mc', question: "9 × 8 = ?", options: ["64", "72", "81", "63"], answer: 1, explanation: "9 × 8 = 72." },
      { type: 'fb', question: "8 × 8 = ___", answer: "64", explanation: "8 × 8 = 64." },
      { type: 'tf', question: "9 × 9 = 81", answer: true, explanation: "Correct! 9 × 9 = 81. And 8+1=9 ✓" }
    ] },

  { id: 6, title: "Full Multiplication Table", description: "Master the complete multiplication table from 1 to 10.",
    content: "The full table covers 1×1 through 10×10.\n\nKey products to remember:\n• 6×7=42, 6×8=48, 6×9=54\n• 7×8=56, 7×9=63\n• 8×9=72\n\nTips: Use commutativity (a×b = b×a) — you only need to learn half the table!\nPerfect squares: 1,4,9,16,25,36,49,64,81,100",
    examples: [
      { problem: "What is the product of 7 and 9?", solution: "7 × 9 = 63." },
      { problem: "List all perfect squares up to 100.", solution: "1, 4, 9, 16, 25, 36, 49, 64, 81, 100." }
    ],
    exercises: [
      { type: 'mc', question: "6 × 8 = ?", options: ["42", "46", "48", "56"], answer: 2, explanation: "6 × 8 = 48." },
      { type: 'fb', question: "7 × 6 = ___", answer: "42", explanation: "7 × 6 = 42." },
      { type: 'tf', question: "The biggest product in the 10×10 table is 100.", answer: true, explanation: "Yes! 10 × 10 = 100." }
    ] },

  { id: 7, title: "Division with Remainder", description: "Divide when numbers don't split evenly.",
    content: "When a number doesn't divide evenly, there's a remainder.\n\n• 13 ÷ 4 = 3 remainder 1 (because 4×3=12, and 13−12=1)\n• We write: 13 ÷ 4 = 3 R 1\n• The remainder is always less than the divisor\n\nCheck: (quotient × divisor) + remainder = original number\n3 × 4 + 1 = 13 ✓",
    examples: [
      { problem: "17 ÷ 5 = ?", solution: "17 ÷ 5 = 3 R 2 (because 5×3=15, 17−15=2)." },
      { problem: "25 ÷ 7 = ?", solution: "25 ÷ 7 = 3 R 4 (because 7×3=21, 25−21=4)." }
    ],
    exercises: [
      { type: 'mc', question: "14 ÷ 3 = ?", options: ["4 R 1", "4 R 2", "5 R 1", "3 R 2"], answer: 1, explanation: "3×4=12, 14−12=2. So 14÷3 = 4 R 2." },
      { type: 'fb', question: "23 ÷ 6 = 3 R ___", answer: "5", explanation: "6×3=18, 23−18=5. Remainder is 5." },
      { type: 'tf', question: "The remainder must be smaller than the divisor.", answer: true, explanation: "Correct! If the remainder were equal to or larger, we could fit another group." }
    ] },

  { id: 8, title: "Multiplication by 10 and 100", description: "Multiply by 10 and 100 using place value.",
    content: "Multiplying by 10 adds one zero at the end.\nMultiplying by 100 adds two zeros at the end.\n\n• 5 × 10 = 50\n• 34 × 10 = 340\n• 5 × 100 = 500\n• 34 × 100 = 3,400\n\nThis works because each zero shifts digits one place to the left.",
    examples: [
      { problem: "67 × 10 = ?", solution: "67 × 10 = 670. Add one zero." },
      { problem: "45 × 100 = ?", solution: "45 × 100 = 4,500. Add two zeros." }
    ],
    exercises: [
      { type: 'mc', question: "23 × 10 = ?", options: ["230", "2300", "203", "2030"], answer: 0, explanation: "23 × 10 = 230." },
      { type: 'fb', question: "8 × 100 = ___", answer: "800", explanation: "8 × 100 = 800." },
      { type: 'tf', question: "50 × 10 = 500", answer: true, explanation: "Correct! 50 × 10 = 500." }
    ] },

  { id: 9, title: "Division by 10 and 100", description: "Divide by 10 and 100 by removing zeros.",
    content: "Dividing by 10 removes one zero.\nDividing by 100 removes two zeros.\n\n• 350 ÷ 10 = 35\n• 4,200 ÷ 100 = 42\n• 600 ÷ 10 = 60\n\nThis is the opposite of multiplying — digits shift to the right.",
    examples: [
      { problem: "780 ÷ 10 = ?", solution: "780 ÷ 10 = 78. Remove one zero." },
      { problem: "5,600 ÷ 100 = ?", solution: "5,600 ÷ 100 = 56. Remove two zeros." }
    ],
    exercises: [
      { type: 'mc', question: "4,500 ÷ 100 = ?", options: ["4.5", "45", "450", "4500"], answer: 1, explanation: "4,500 ÷ 100 = 45." },
      { type: 'fb', question: "320 ÷ 10 = ___", answer: "32", explanation: "320 ÷ 10 = 32." },
      { type: 'tf', question: "1000 ÷ 10 = 100", answer: true, explanation: "Correct! 1000 ÷ 10 = 100." }
    ] },

  { id: 10, title: "Order of Operations", description: "Learn to solve expressions with mixed operations.",
    content: "When an expression has multiple operations, follow this order:\n\n1. Parentheses (brackets) first\n2. Multiplication and Division (left to right)\n3. Addition and Subtraction (left to right)\n\nExample: 3 + 4 × 2 = 3 + 8 = 11 (NOT 7 × 2 = 14)",
    examples: [
      { problem: "2 + 3 × 5 = ?", solution: "First multiply: 3×5=15. Then add: 2+15=17." },
      { problem: "(2 + 3) × 5 = ?", solution: "Parentheses first: 2+3=5. Then multiply: 5×5=25." }
    ],
    exercises: [
      { type: 'mc', question: "4 + 6 × 2 = ?", options: ["20", "16", "14", "12"], answer: 1, explanation: "Multiply first: 6×2=12. Then add: 4+12=16." },
      { type: 'fb', question: "(8 − 3) × 4 = ___", answer: "20", explanation: "Parentheses: 8−3=5. Then: 5×4=20." },
      { type: 'tf', question: "10 − 2 × 3 = 4", answer: true, explanation: "Multiply first: 2×3=6. Then: 10−6=4. Correct!" }
    ] },

  { id: 11, title: "Expressions with Parentheses", description: "Use parentheses to change the order of operations.",
    content: "Parentheses change which operation happens first.\n\n• Without: 8 + 2 × 3 = 8 + 6 = 14\n• With: (8 + 2) × 3 = 10 × 3 = 30\n\nParentheses act like a priority signal — solve them first, no matter what!",
    examples: [
      { problem: "5 × (4 + 3) = ?", solution: "Parentheses: 4+3=7. Then: 5×7=35." },
      { problem: "(12 − 4) ÷ 2 = ?", solution: "Parentheses: 12−4=8. Then: 8÷2=4." }
    ],
    exercises: [
      { type: 'mc', question: "(6 + 4) × 3 = ?", options: ["18", "22", "30", "36"], answer: 2, explanation: "6+4=10, then 10×3=30." },
      { type: 'fb', question: "7 × (10 − 8) = ___", answer: "14", explanation: "10−8=2, then 7×2=14." },
      { type: 'tf', question: "(3 + 5) × 2 = 3 + 5 × 2", answer: false, explanation: "(3+5)×2 = 16, but 3+5×2 = 3+10 = 13. Different answers!" }
    ] },

  { id: 12, title: "Two-Step Word Problems", description: "Solve word problems requiring two operations.",
    content: "Two-step problems need two calculations.\n\nSteps:\n1. Read and understand what's asked\n2. Identify the first calculation\n3. Use that result for the second calculation\n4. Write the answer with units",
    examples: [
      { problem: "A shop sells 5 boxes of 8 chocolates. After selling 13 chocolates, how many are left?", solution: "Step 1: 5×8=40 total. Step 2: 40−13=27 left." },
      { problem: "Maria has 24 stickers. She buys 3 packs of 6 more. How many now?", solution: "Step 1: 3×6=18 new. Step 2: 24+18=42 stickers." }
    ],
    exercises: [
      { type: 'mc', question: "A class has 4 rows of 7 desks. 3 desks are broken. How many working desks?", options: ["24", "25", "28", "31"], answer: 1, explanation: "4×7=28 total. 28−3=25 working." },
      { type: 'fb', question: "There are 50 apples. 3 bags of 10 are taken. How many left? ___", answer: "20", explanation: "3×10=30 taken. 50−30=20 left." },
      { type: 'tf', question: "100 − 6 × 9 = 46", answer: true, explanation: "6×9=54. 100−54=46. Correct!" }
    ] },

  { id: 13, title: "Fractions: Introduction", description: "Understand what fractions represent.",
    content: "A fraction represents a part of a whole.\n\n• Written as: numerator / denominator (e.g., 3/4)\n• Denominator = total equal parts\n• Numerator = parts we're talking about\n• 1/2 = one half, 1/3 = one third, 1/4 = one quarter\n\nExample: If a pizza is cut into 4 equal slices and you eat 1, you ate 1/4.",
    examples: [
      { problem: "A bar is divided into 5 equal parts. 2 are shaded. What fraction is shaded?", solution: "2/5 (two fifths) is shaded." },
      { problem: "What does 3/8 mean?", solution: "3 out of 8 equal parts." }
    ],
    exercises: [
      { type: 'mc', question: "A cake is cut into 6 equal pieces. You eat 2. What fraction did you eat?", options: ["2/4", "2/6", "6/2", "4/6"], answer: 1, explanation: "You ate 2 out of 6 equal pieces = 2/6." },
      { type: 'tf', question: "In the fraction 3/4, the number 4 is the denominator.", answer: true, explanation: "Correct! The bottom number (4) is the denominator." },
      { type: 'fb', question: "Half of something is written as the fraction 1/___", answer: "2", explanation: "One half = 1/2. The denominator is 2." }
    ] },

  { id: 14, title: "Comparing Fractions", description: "Compare fractions with the same denominator.",
    content: "When fractions have the same denominator, compare the numerators.\n\n• 3/5 > 2/5 (3 parts > 2 parts out of the same 5)\n• 1/4 < 3/4 (1 part < 3 parts out of the same 4)\n\nUnit fractions (numerator = 1): bigger denominator means smaller fraction!\n• 1/3 > 1/5 (thirds are bigger pieces than fifths)",
    examples: [
      { problem: "Compare 5/8 and 3/8.", solution: "5/8 > 3/8 (same denominator, 5 > 3)." },
      { problem: "Compare 1/4 and 1/6.", solution: "1/4 > 1/6 (fourths are bigger pieces than sixths)." }
    ],
    exercises: [
      { type: 'mc', question: "Which is greater: 2/7 or 5/7?", options: ["2/7", "5/7", "They are equal"], answer: 1, explanation: "Same denominator (7). 5 > 2, so 5/7 > 2/7." },
      { type: 'tf', question: "1/2 > 1/3", answer: true, explanation: "Halves are bigger pieces than thirds. 1/2 > 1/3." },
      { type: 'fb', question: "Put the symbol: 4/9 ___ 7/9 (use < or >)", answer: "<", explanation: "Same denominator. 4 < 7, so 4/9 < 7/9." }
    ] },

  { id: 15, title: "Measurement: Kilometers", description: "Learn about kilometers for measuring long distances.",
    content: "The kilometer (km) measures long distances.\n\n• 1 km = 1,000 m\n• The distance around a school track is about 400 m\n• Walking 1 km takes about 12–15 minutes\n\nWe use km for distances between cities, towns, and far-away places.",
    examples: [
      { problem: "Convert 3 km to meters.", solution: "3 km = 3 × 1,000 = 3,000 m." },
      { problem: "A road is 2,500 m long. How many km and m?", solution: "2,500 m = 2 km 500 m." }
    ],
    exercises: [
      { type: 'mc', question: "5 km = ? meters", options: ["500", "5,000", "50,000", "50"], answer: 1, explanation: "5 km = 5 × 1,000 = 5,000 m." },
      { type: 'fb', question: "1,000 m = ___ km", answer: "1", explanation: "1,000 meters equals 1 kilometer." },
      { type: 'tf', question: "A marathon is about 42 km.", answer: true, explanation: "Yes, a marathon is 42.195 km, approximately 42 km." }
    ] },

  { id: 16, title: "Measurement: Grams and Kilograms", description: "Use grams and kilograms for weight.",
    content: "Grams (g) measure light things. Kilograms (kg) measure heavier things.\n\n• 1 kg = 1,000 g\n• A paper clip ≈ 1 g\n• A loaf of bread ≈ 500 g\n• A bag of sugar = 1 kg\n\nConvert: multiply by 1,000 to go kg→g, divide by 1,000 to go g→kg.",
    examples: [
      { problem: "Convert 3 kg to grams.", solution: "3 kg = 3 × 1,000 = 3,000 g." },
      { problem: "A box weighs 2,500 g. How many kg and g?", solution: "2,500 g = 2 kg 500 g." }
    ],
    exercises: [
      { type: 'mc', question: "2 kg 300 g = ? grams", options: ["230", "2,300", "2,003", "23,000"], answer: 1, explanation: "2 kg = 2,000 g, plus 300 g = 2,300 g." },
      { type: 'fb', question: "5,000 g = ___ kg", answer: "5", explanation: "5,000 ÷ 1,000 = 5 kg." },
      { type: 'tf', question: "500 g is half a kilogram.", answer: true, explanation: "Correct! 500 g = 1/2 kg because 1 kg = 1,000 g." }
    ] },

  { id: 17, title: "Perimeter", description: "Calculate the perimeter of shapes.",
    content: "Perimeter is the total distance around a shape.\n\n• Add up all the sides\n• Square: P = 4 × side (all sides equal)\n• Rectangle: P = 2 × (length + width)\n\nPerimeter is measured in units of length (cm, m, km).",
    examples: [
      { problem: "Find the perimeter of a square with side 5 cm.", solution: "P = 4 × 5 = 20 cm." },
      { problem: "Find the perimeter of a rectangle 8 cm long and 3 cm wide.", solution: "P = 2 × (8 + 3) = 2 × 11 = 22 cm." }
    ],
    exercises: [
      { type: 'mc', question: "A square has side 7 cm. Its perimeter is:", options: ["14 cm", "21 cm", "28 cm", "49 cm"], answer: 2, explanation: "P = 4 × 7 = 28 cm." },
      { type: 'fb', question: "Rectangle: length 10 cm, width 4 cm. Perimeter = ___ cm", answer: "28", explanation: "P = 2 × (10 + 4) = 2 × 14 = 28 cm." },
      { type: 'tf', question: "A triangle with sides 3, 4, and 5 cm has perimeter 12 cm.", answer: true, explanation: "3 + 4 + 5 = 12 cm. Correct!" }
    ] },

  { id: 18, title: "Area: Square and Rectangle", description: "Calculate the area of squares and rectangles.",
    content: "Area is the space inside a shape, measured in square units (cm², m²).\n\n• Square: A = side × side (A = s²)\n• Rectangle: A = length × width\n\nArea tells us how many unit squares fit inside the shape.",
    examples: [
      { problem: "Find the area of a square with side 6 cm.", solution: "A = 6 × 6 = 36 cm²." },
      { problem: "Find the area of a rectangle 9 cm by 4 cm.", solution: "A = 9 × 4 = 36 cm²." }
    ],
    exercises: [
      { type: 'mc', question: "A rectangle is 7 cm long and 5 cm wide. Its area is:", options: ["12 cm²", "24 cm²", "35 cm²", "70 cm²"], answer: 2, explanation: "A = 7 × 5 = 35 cm²." },
      { type: 'fb', question: "Area of a square with side 8 cm = ___ cm²", answer: "64", explanation: "A = 8 × 8 = 64 cm²." },
      { type: 'tf', question: "A rectangle 10×3 and a rectangle 6×5 have the same area.", answer: true, explanation: "10×3=30 and 6×5=30. Same area!" }
    ] },

  { id: 19, title: "Time: Calendar, Days, Months", description: "Learn about days, weeks, months, and years.",
    content: "Time facts:\n\n• 1 week = 7 days\n• 1 year = 12 months = 365 days (366 in leap year)\n• Months with 31 days: Jan, Mar, May, Jul, Aug, Oct, Dec\n• Months with 30 days: Apr, Jun, Sep, Nov\n• February: 28 days (29 in leap year)\n\nKnuckle trick: Make fists, count across knuckles (31) and valleys (30).",
    examples: [
      { problem: "How many days in 3 weeks?", solution: "3 × 7 = 21 days." },
      { problem: "How many days in June?", solution: "June has 30 days." }
    ],
    exercises: [
      { type: 'mc', question: "How many months have 31 days?", options: ["4", "5", "6", "7"], answer: 3, explanation: "7 months: Jan, Mar, May, Jul, Aug, Oct, Dec." },
      { type: 'fb', question: "1 year = ___ months", answer: "12", explanation: "A year has 12 months." },
      { type: 'tf', question: "February always has 28 days.", answer: false, explanation: "In a leap year, February has 29 days." }
    ] },

  { id: 20, title: "Roman Numerals", description: "Read and write Roman numerals up to 100.",
    content: "Roman numerals use letters instead of digits:\n\n• I=1, V=5, X=10, L=50, C=100\n• Put smaller before larger to subtract: IV=4, IX=9, XL=40, XC=90\n• Put smaller after larger to add: VI=6, XI=11, LX=60\n\nExamples: XIV=14, XXIII=23, XLII=42, LXXV=75",
    examples: [
      { problem: "Write 27 in Roman numerals.", solution: "27 = XXVII (20+5+2)." },
      { problem: "What is XXXIX in digits?", solution: "XXXIX = 30+9 = 39." }
    ],
    exercises: [
      { type: 'mc', question: "What is XVI in digits?", options: ["14", "15", "16", "17"], answer: 2, explanation: "XVI = X+V+I = 10+5+1 = 16." },
      { type: 'fb', question: "Write 40 in Roman numerals: ___", answer: "XL", explanation: "40 = XL (50−10)." },
      { type: 'tf', question: "IX means 9 in Roman numerals.", answer: true, explanation: "Correct! IX = 10−1 = 9." }
    ] },

  { id: 21, title: "Line, Ray, and Segment", description: "Distinguish between lines, rays, and line segments.",
    content: "These are basic geometric figures:\n\n• Line: extends infinitely in both directions (↔)\n• Ray: has one endpoint and extends infinitely in one direction (→)\n• Line segment: has two endpoints (a fixed length)\n\nA line has no length because it goes on forever. A segment has a measurable length.",
    examples: [
      { problem: "Name something that looks like a line segment.", solution: "A pencil, a ruler's edge, the side of a book — they all have two endpoints." },
      { problem: "Name something that looks like a ray.", solution: "A flashlight beam — it starts at the flashlight and extends outward." }
    ],
    exercises: [
      { type: 'mc', question: "Which has exactly two endpoints?", options: ["Line", "Ray", "Line segment", "All of them"], answer: 2, explanation: "A line segment has exactly two endpoints." },
      { type: 'tf', question: "A ray has one endpoint.", answer: true, explanation: "Correct! A ray starts at one point and goes infinitely in one direction." },
      { type: 'fb', question: "A figure that extends infinitely in both directions is called a ___.", answer: "line", explanation: "A line extends infinitely in both directions." }
    ] },

  { id: 22, title: "Angles: Right, Acute, Obtuse", description: "Identify types of angles.",
    content: "An angle is formed where two lines or segments meet.\n\n• Right angle = exactly 90° (like the corner of a book)\n• Acute angle = less than 90° (sharp, narrow)\n• Obtuse angle = more than 90° but less than 180° (wide)\n• Straight angle = exactly 180° (a straight line)\n\nWe measure angles in degrees (°).",
    examples: [
      { problem: "What type of angle is 45°?", solution: "45° is acute (less than 90°)." },
      { problem: "What type of angle is 120°?", solution: "120° is obtuse (between 90° and 180°)." }
    ],
    exercises: [
      { type: 'mc', question: "A corner of a square makes a ___ angle.", options: ["Acute", "Right", "Obtuse", "Straight"], answer: 1, explanation: "All corners of a square are right angles (90°)." },
      { type: 'tf', question: "An angle of 75° is acute.", answer: true, explanation: "Yes, 75° < 90°, so it's acute." },
      { type: 'fb', question: "An angle greater than 90° is called ___.", answer: "obtuse", explanation: "Angles between 90° and 180° are obtuse." }
    ] },

  { id: 23, title: "Symmetry", description: "Understand lines of symmetry in shapes.",
    content: "A shape has symmetry if you can fold it along a line and both halves match exactly.\n\n• This fold line is called the line of symmetry (or axis of symmetry)\n• A square has 4 lines of symmetry\n• A rectangle has 2 lines of symmetry\n• A circle has infinite lines of symmetry\n• Some shapes (like a scalene triangle) have no lines of symmetry",
    examples: [
      { problem: "How many lines of symmetry does the letter A have?", solution: "The letter A has 1 vertical line of symmetry." },
      { problem: "Does an equilateral triangle have symmetry?", solution: "Yes, it has 3 lines of symmetry (one through each vertex to the opposite side)." }
    ],
    exercises: [
      { type: 'mc', question: "How many lines of symmetry does a square have?", options: ["1", "2", "4", "8"], answer: 2, explanation: "A square has 4 lines: 2 diagonal and 2 through the middle of opposite sides." },
      { type: 'tf', question: "A circle has exactly 1 line of symmetry.", answer: false, explanation: "A circle has infinitely many lines of symmetry (any diameter)." },
      { type: 'fb', question: "A rectangle has ___ lines of symmetry.", answer: "2", explanation: "A rectangle has 2 lines of symmetry (horizontal and vertical through the center)." }
    ] },

  { id: 24, title: "Data and Tables", description: "Read and create simple data tables and graphs.",
    content: "Data is information we collect, often displayed in tables or charts.\n\n• Tally charts use marks (||||) to count\n• Bar charts use bars to show amounts\n• Pictographs use pictures/symbols\n\nReading a table: find the row and column, then read the value where they meet.",
    examples: [
      { problem: "Favorite fruits: Apple=8, Banana=5, Orange=7. Which is most popular?", solution: "Apple (8 votes) is the most popular." },
      { problem: "If the key says ● = 2 students, and Sports has ●●●, how many students chose Sports?", solution: "3 symbols × 2 = 6 students." }
    ],
    exercises: [
      { type: 'mc', question: "Cats=12, Dogs=15, Fish=8. How many more dogs than fish?", options: ["3", "5", "7", "9"], answer: 2, explanation: "15 − 8 = 7 more dogs than fish." },
      { type: 'fb', question: "Red=6, Blue=9, Green=5. Total votes: ___", answer: "20", explanation: "6 + 9 + 5 = 20." },
      { type: 'tf', question: "A pictograph can only show one category.", answer: false, explanation: "Pictographs can show multiple categories using rows of symbols." }
    ] },

  { id: 25, title: "Review and Problem Solving", description: "Review Grade 3 math with mixed problems.",
    content: "Grade 3 key skills review:\n\n• Numbers to 10,000 and place value\n• Multiplication tables 1–9\n• Division and remainders\n• Order of operations with parentheses\n• Fractions (concept and comparison)\n• Perimeter and area\n• Measurement conversions (km, kg, g)",
    examples: [
      { problem: "A rectangular garden is 12 m long and 8 m wide. What is its area and perimeter?", solution: "Area = 12×8 = 96 m². Perimeter = 2×(12+8) = 40 m." },
      { problem: "Share 47 candies equally among 6 children. How many does each get? How many left?", solution: "47÷6 = 7 R 5. Each gets 7 candies, 5 are left over." }
    ],
    exercises: [
      { type: 'mc', question: "What is 4,567 + 3,433?", options: ["7,000", "7,900", "8,000", "7,990"], answer: 2, explanation: "7+3=10(0,c1). 6+3+1=10(0,c1). 5+4+1=10(0,c1). 4+3+1=8. Answer: 8,000." },
      { type: 'fb', question: "7 × 8 − 6 = ___", answer: "50", explanation: "7×8=56. 56−6=50." },
      { type: 'tf', question: "3/5 > 4/5", answer: false, explanation: "3/5 < 4/5. Same denominator, 3 < 4." }
    ] },
];

export const mathGrade4: BookLesson[] = [
  { id: 1, title: "Numbers to 1,000,000", description: "Read and write numbers up to one million.",
    content: "Large numbers use six place values:\n\nHundred-Thousands | Ten-Thousands | Thousands | Hundreds | Tens | Ones\n\n• 345,678 = 300,000 + 40,000 + 5,000 + 600 + 70 + 8\n• 1,000,000 (one million) = 1,000 thousands\n• We use commas to separate groups of three digits",
    examples: [
      { problem: "Write 562,340 in words.", solution: "Five hundred sixty-two thousand, three hundred forty." },
      { problem: "What is the value of 7 in 471,235?", solution: "The 7 is in the ten-thousands place = 70,000." }
    ],
    exercises: [
      { type: 'mc', question: "How many zeros does one million have?", options: ["4", "5", "6", "7"], answer: 2, explanation: "1,000,000 has 6 zeros." },
      { type: 'fb', question: "500,000 + 30,000 + 2,000 + 100 + 40 + 5 = ___", answer: "532145", explanation: "532,145." },
      { type: 'tf', question: "999,999 + 1 = 1,000,000", answer: true, explanation: "Correct! The next number after 999,999 is one million." }
    ] },

  { id: 2, title: "Multi-Digit Addition", description: "Add numbers with many digits, including carrying.",
    content: "Adding large numbers follows the same rules — work right to left, carry when needed.\n\n• 45,678 + 23,456:\n  8+6=14(4,c1), 7+5+1=13(3,c1), 6+4+1=11(1,c1), 5+3+1=9, 4+2=6\n  Answer: 69,134\n\nAlways line up the place values!",
    examples: [
      { problem: "12,345 + 54,321 = ?", solution: "5+1=6, 4+2=6, 3+3=6, 2+4=6, 1+5=6. Answer: 66,666." },
      { problem: "99,999 + 1 = ?", solution: "Multiple carries: 99,999 + 1 = 100,000." }
    ],
    exercises: [
      { type: 'mc', question: "234,567 + 123,433 = ?", options: ["357,000", "358,000", "348,000", "357,900"], answer: 1, explanation: "7+3=10(0,c1),6+3+1=10(0,c1),5+4+1=10(0,c1),4+3+1=8,3+2=5,2+1=3. Answer: 358,000." },
      { type: 'fb', question: "50,000 + 50,000 = ___", answer: "100000", explanation: "50,000 + 50,000 = 100,000." },
      { type: 'tf', question: "111,111 + 222,222 = 333,333", answer: true, explanation: "Each digit: 1+2=3. Answer: 333,333. Correct!" }
    ] },

  { id: 3, title: "Multi-Digit Subtraction", description: "Subtract large numbers with borrowing.",
    content: "Subtracting large numbers — borrow across columns when needed.\n\n• 500,000 − 234,567:\n  Requires multiple borrows from left to right.\n  Answer: 265,433\n\nCheck by adding: 265,433 + 234,567 should equal 500,000.",
    examples: [
      { problem: "876,543 − 123,456 = ?", solution: "3−6: borrow, 13−6=7. 3−5: borrow, 13−5=8. 5−4=1(was 4). 6−3=3. 7−2=5. 8−1=7. Answer: 753,087." },
      { problem: "400,000 − 1 = ?", solution: "400,000 − 1 = 399,999." }
    ],
    exercises: [
      { type: 'mc', question: "100,000 − 45,678 = ?", options: ["55,322", "54,322", "55,432", "54,332"], answer: 1, explanation: "100,000 − 45,678 = 54,322." },
      { type: 'fb', question: "750,000 − 250,000 = ___", answer: "500000", explanation: "750,000 − 250,000 = 500,000." },
      { type: 'tf', question: "999,999 − 999,999 = 0", answer: true, explanation: "Any number minus itself equals 0." }
    ] },

  { id: 4, title: "Multiplication by One-Digit Numbers", description: "Multiply multi-digit numbers by a single digit.",
    content: "Multiply each digit by the single digit, carrying as needed.\n\n• 234 × 5:\n  4×5=20(0,c2), 3×5+2=17(7,c1), 2×5+1=11\n  Answer: 1,170\n\nWork right to left, just like addition!",
    examples: [
      { problem: "456 × 3 = ?", solution: "6×3=18(8,c1), 5×3+1=16(6,c1), 4×3+1=13. Answer: 1,368." },
      { problem: "1,234 × 2 = ?", solution: "4×2=8, 3×2=6, 2×2=4, 1×2=2. Answer: 2,468." }
    ],
    exercises: [
      { type: 'mc', question: "567 × 4 = ?", options: ["2,168", "2,268", "2,368", "2,068"], answer: 1, explanation: "7×4=28(8,c2). 6×4+2=26(6,c2). 5×4+2=22. Answer: 2,268." },
      { type: 'fb', question: "1,000 × 7 = ___", answer: "7000", explanation: "1,000 × 7 = 7,000." },
      { type: 'tf', question: "250 × 4 = 1,000", answer: true, explanation: "Correct! 250 × 4 = 1,000." }
    ] },

  { id: 5, title: "Multiplication by Two-Digit Numbers", description: "Multiply by two-digit numbers using partial products.",
    content: "Multiply by each digit separately, then add the results.\n\n• 34 × 25:\n  34 × 5 = 170 (multiply by ones)\n  34 × 20 = 680 (multiply by tens)\n  170 + 680 = 850\n\nAlternatively: 34 × 25 = 34 × 20 + 34 × 5 = 680 + 170 = 850",
    examples: [
      { problem: "23 × 15 = ?", solution: "23×5=115. 23×10=230. 115+230=345." },
      { problem: "12 × 12 = ?", solution: "12×2=24. 12×10=120. 24+120=144." }
    ],
    exercises: [
      { type: 'mc', question: "45 × 12 = ?", options: ["540", "450", "504", "480"], answer: 0, explanation: "45×2=90. 45×10=450. 90+450=540." },
      { type: 'fb', question: "25 × 20 = ___", answer: "500", explanation: "25 × 20 = 500." },
      { type: 'tf', question: "50 × 50 = 2,500", answer: true, explanation: "Correct! 50 × 50 = 2,500." }
    ] },

  { id: 6, title: "Division by One-Digit Numbers", description: "Long division by a single-digit divisor.",
    content: "Long division divides step by step from left to right.\n\n• 856 ÷ 4:\n  8÷4=2, 05÷4=1 R 1, 16÷4=4\n  Answer: 214\n\nSteps: Divide, Multiply, Subtract, Bring down. Repeat.",
    examples: [
      { problem: "369 ÷ 3 = ?", solution: "3÷3=1, 6÷3=2, 9÷3=3. Answer: 123." },
      { problem: "578 ÷ 2 = ?", solution: "5÷2=2 R 1, 17÷2=8 R 1, 18÷2=9. Answer: 289." }
    ],
    exercises: [
      { type: 'mc', question: "936 ÷ 4 = ?", options: ["234", "224", "244", "214"], answer: 0, explanation: "9÷4=2R1, 13÷4=3R1, 16÷4=4. Answer: 234." },
      { type: 'fb', question: "500 ÷ 5 = ___", answer: "100", explanation: "500 ÷ 5 = 100." },
      { type: 'tf', question: "144 ÷ 6 = 24", answer: true, explanation: "Correct! 6 × 24 = 144." }
    ] },

  { id: 7, title: "Division by Two-Digit Numbers", description: "Divide by two-digit divisors.",
    content: "Dividing by two-digit numbers requires estimating quotient digits.\n\n• 756 ÷ 12:\n  75÷12 ≈ 6 (12×6=72, 75−72=3), bring down 6 → 36÷12=3\n  Answer: 63\n\nEstimate using the first digit of the divisor.",
    examples: [
      { problem: "450 ÷ 15 = ?", solution: "45÷15=3, 0÷15=0. Answer: 30." },
      { problem: "672 ÷ 21 = ?", solution: "67÷21≈3(21×3=63), 42÷21=2. Answer: 32." }
    ],
    exercises: [
      { type: 'mc', question: "840 ÷ 12 = ?", options: ["60", "70", "72", "80"], answer: 1, explanation: "84÷12=7, 0÷12=0. Answer: 70." },
      { type: 'fb', question: "500 ÷ 25 = ___", answer: "20", explanation: "25 × 20 = 500." },
      { type: 'tf', question: "100 ÷ 20 = 5", answer: true, explanation: "Correct! 20 × 5 = 100." }
    ] },

  { id: 8, title: "Divisibility Rules (2, 5, 10)", description: "Quick tests to check divisibility by 2, 5, and 10.",
    content: "Divisibility rules help you check without dividing:\n\n• Divisible by 2: last digit is even (0, 2, 4, 6, 8)\n• Divisible by 5: last digit is 0 or 5\n• Divisible by 10: last digit is 0\n\nExamples: 350 is divisible by 2, 5, and 10. 24 is divisible by 2 only.",
    examples: [
      { problem: "Is 735 divisible by 5?", solution: "Yes, because it ends in 5." },
      { problem: "Is 482 divisible by 2?", solution: "Yes, because it ends in 2 (even)." }
    ],
    exercises: [
      { type: 'mc', question: "Which number is divisible by both 2 and 5?", options: ["25", "32", "40", "55"], answer: 2, explanation: "40 ends in 0, so it's divisible by 2, 5, and 10." },
      { type: 'tf', question: "123 is divisible by 2.", answer: false, explanation: "123 ends in 3 (odd), so it's not divisible by 2." },
      { type: 'fb', question: "A number divisible by 10 must end in ___.", answer: "0", explanation: "Numbers divisible by 10 always end in 0." }
    ] },

  { id: 9, title: "Divisibility Rules (3, 9)", description: "Check divisibility by 3 and 9 using digit sums.",
    content: "More divisibility rules:\n\n• Divisible by 3: sum of all digits is divisible by 3\n  Example: 123 → 1+2+3=6, and 6÷3=2 ✓\n• Divisible by 9: sum of all digits is divisible by 9\n  Example: 729 → 7+2+9=18, and 18÷9=2 ✓\n\nIf a number is divisible by 9, it's also divisible by 3!",
    examples: [
      { problem: "Is 456 divisible by 3?", solution: "4+5+6=15. 15÷3=5. Yes, it is!" },
      { problem: "Is 234 divisible by 9?", solution: "2+3+4=9. 9÷9=1. Yes, it is!" }
    ],
    exercises: [
      { type: 'mc', question: "Which is divisible by 9?", options: ["123", "234", "345", "567"], answer: 2, explanation: "345: 3+4+5=12. Not by 9. Wait: 234: 2+3+4=9 ✓. Answer: 234." },
      { type: 'tf', question: "111 is divisible by 3.", answer: true, explanation: "1+1+1=3. 3÷3=1. Yes!" },
      { type: 'fb', question: "Is 531 divisible by 9? Sum the digits: 5+3+1 = ___", answer: "9", explanation: "5+3+1=9, which is divisible by 9. So yes!" }
    ] },

  { id: 10, title: "Factors and Multiples", description: "Find factors and multiples of numbers.",
    content: "Factors are numbers that divide evenly into another number.\nMultiples are numbers you get when you multiply by whole numbers.\n\n• Factors of 12: 1, 2, 3, 4, 6, 12\n• Multiples of 3: 3, 6, 9, 12, 15, 18, 21...\n\nEvery number is a factor of itself and has 1 as a factor.",
    examples: [
      { problem: "Find all factors of 18.", solution: "1, 2, 3, 6, 9, 18." },
      { problem: "List the first 5 multiples of 4.", solution: "4, 8, 12, 16, 20." }
    ],
    exercises: [
      { type: 'mc', question: "How many factors does 20 have?", options: ["4", "5", "6", "8"], answer: 2, explanation: "Factors of 20: 1,2,4,5,10,20 = 6 factors." },
      { type: 'fb', question: "The smallest multiple of 7 greater than 50 is ___", answer: "56", explanation: "7×7=49, 7×8=56. So 56 is the answer." },
      { type: 'tf', question: "15 is a multiple of 5.", answer: true, explanation: "5×3=15, so yes, 15 is a multiple of 5." }
    ] },

  { id: 11, title: "Equivalent Fractions", description: "Understand fractions that represent the same value.",
    content: "Equivalent fractions look different but represent the same amount.\n\n• 1/2 = 2/4 = 3/6 = 4/8 = 5/10\n• Multiply or divide both numerator and denominator by the same number\n• 2/3 = 4/6 (multiply both by 2)\n• 6/8 = 3/4 (divide both by 2)\n\nSimplifying: divide both parts by their GCD.",
    examples: [
      { problem: "Find a fraction equivalent to 3/5.", solution: "Multiply both by 2: 6/10. So 3/5 = 6/10." },
      { problem: "Simplify 8/12.", solution: "Divide both by 4: 8÷4=2, 12÷4=3. So 8/12 = 2/3." }
    ],
    exercises: [
      { type: 'mc', question: "Which fraction equals 1/3?", options: ["2/5", "3/9", "2/4", "4/9"], answer: 1, explanation: "3/9: divide both by 3 → 1/3. Correct!" },
      { type: 'fb', question: "Complete: 2/5 = 4/___", answer: "10", explanation: "Multiply denominator by 2: 5×2=10. So 2/5 = 4/10." },
      { type: 'tf', question: "6/8 = 3/4", answer: true, explanation: "Divide both by 2: 6÷2=3, 8÷2=4. So 6/8 = 3/4. Correct!" }
    ] },

  { id: 12, title: "Adding Fractions (Same Denominator)", description: "Add fractions with the same denominator.",
    content: "When fractions have the same denominator, just add the numerators.\n\n• 2/7 + 3/7 = 5/7 (add tops: 2+3=5, keep bottom: 7)\n• 1/5 + 3/5 = 4/5\n• If the sum equals the denominator, the result is 1 whole: 3/4 + 1/4 = 4/4 = 1",
    examples: [
      { problem: "3/8 + 2/8 = ?", solution: "3/8 + 2/8 = 5/8." },
      { problem: "5/6 + 1/6 = ?", solution: "5/6 + 1/6 = 6/6 = 1 whole." }
    ],
    exercises: [
      { type: 'mc', question: "4/9 + 3/9 = ?", options: ["7/18", "7/9", "1/9", "12/9"], answer: 1, explanation: "Same denominator: 4+3=7. Answer: 7/9." },
      { type: 'fb', question: "1/5 + 2/5 = ___/5", answer: "3", explanation: "1+2=3. Answer: 3/5." },
      { type: 'tf', question: "2/6 + 4/6 = 1", answer: true, explanation: "2+4=6, so 6/6 = 1. Correct!" }
    ] },

  { id: 13, title: "Subtracting Fractions (Same Denominator)", description: "Subtract fractions with the same denominator.",
    content: "When fractions have the same denominator, subtract the numerators.\n\n• 5/8 − 2/8 = 3/8 (5−2=3, keep 8)\n• 7/10 − 3/10 = 4/10 = 2/5 (simplified)\n\nThe denominator (bottom) stays the same!",
    examples: [
      { problem: "6/7 − 4/7 = ?", solution: "6/7 − 4/7 = 2/7." },
      { problem: "9/10 − 5/10 = ?", solution: "9/10 − 5/10 = 4/10 = 2/5." }
    ],
    exercises: [
      { type: 'mc', question: "8/9 − 5/9 = ?", options: ["3/18", "3/9", "3/0", "13/9"], answer: 1, explanation: "8−5=3, keep 9. Answer: 3/9 = 1/3." },
      { type: 'fb', question: "7/12 − 3/12 = ___/12", answer: "4", explanation: "7−3=4. Answer: 4/12." },
      { type: 'tf', question: "1 − 3/4 = 1/4", answer: true, explanation: "1 = 4/4. So 4/4 − 3/4 = 1/4. Correct!" }
    ] },

  { id: 14, title: "Decimals: Tenths", description: "Understand decimal numbers with one decimal place.",
    content: "Decimals extend place value to the right of the decimal point.\n\n• 0.1 = one tenth = 1/10\n• 0.5 = five tenths = 5/10 = 1/2\n• 3.7 = 3 ones and 7 tenths = 3 + 7/10\n\nThe first digit after the decimal point is the tenths place.",
    examples: [
      { problem: "Write 2/10 as a decimal.", solution: "2/10 = 0.2" },
      { problem: "What fraction is 0.9?", solution: "0.9 = 9/10 (nine tenths)." }
    ],
    exercises: [
      { type: 'mc', question: "What is 3/10 as a decimal?", options: ["3.0", "0.3", "0.03", "30"], answer: 1, explanation: "3/10 = 0.3." },
      { type: 'fb', question: "0.7 = ___/10", answer: "7", explanation: "0.7 = 7/10." },
      { type: 'tf', question: "0.5 = 1/2", answer: true, explanation: "Correct! 0.5 = 5/10 = 1/2." }
    ] },

  { id: 15, title: "Decimals: Hundredths", description: "Understand decimal numbers with two decimal places.",
    content: "The second decimal place is the hundredths place.\n\n• 0.01 = one hundredth = 1/100\n• 0.25 = twenty-five hundredths = 25/100 = 1/4\n• 3.14 = 3 ones, 1 tenth, 4 hundredths\n\nMoney uses hundredths: $3.45 = 3 dollars and 45 cents.",
    examples: [
      { problem: "Write 0.75 as a fraction.", solution: "0.75 = 75/100 = 3/4." },
      { problem: "What is 1/4 as a decimal?", solution: "1/4 = 25/100 = 0.25." }
    ],
    exercises: [
      { type: 'mc', question: "What is 0.50 as a fraction?", options: ["1/5", "5/10", "1/2", "Both B and C"], answer: 3, explanation: "0.50 = 50/100 = 5/10 = 1/2." },
      { type: 'fb', question: "1/100 as a decimal = ___", answer: "0.01", explanation: "1/100 = 0.01." },
      { type: 'tf', question: "0.10 and 0.1 are the same number.", answer: true, explanation: "Yes! Trailing zeros after the decimal don't change the value." }
    ] },

  { id: 16, title: "Comparing Decimals", description: "Compare decimal numbers.",
    content: "Compare decimals place by place from left to right.\n\n• 0.7 vs 0.5: tenths 7>5, so 0.7 > 0.5\n• 3.45 vs 3.54: ones equal, tenths 4<5, so 3.45 < 3.54\n• Add zeros to help compare: 0.5 = 0.50, so 0.50 vs 0.35 → 0.50 > 0.35",
    examples: [
      { problem: "Compare 2.3 and 2.8.", solution: "Ones: 2=2. Tenths: 3<8. So 2.3 < 2.8." },
      { problem: "Order: 0.9, 0.45, 0.6.", solution: "0.45 < 0.6 < 0.9 (convert: 0.45, 0.60, 0.90)." }
    ],
    exercises: [
      { type: 'mc', question: "Which is greater: 0.65 or 0.7?", options: ["0.65", "0.7", "They are equal"], answer: 1, explanation: "0.7 = 0.70 > 0.65." },
      { type: 'tf', question: "1.5 > 1.49", answer: true, explanation: "1.50 > 1.49. Correct!" },
      { type: 'fb', question: "Put the sign: 3.25 ___ 3.52 (use < or >)", answer: "<", explanation: "Ones: 3=3. Tenths: 2<5. So 3.25 < 3.52." }
    ] },

  { id: 17, title: "Perimeter of Complex Shapes", description: "Find the perimeter of L-shapes and composite figures.",
    content: "For complex shapes, add all the outer sides.\n\nTips:\n• Identify all the outer edges\n• Label unknown sides using known measurements\n• An L-shape can be broken into two rectangles\n• Add up every side going around the shape",
    examples: [
      { problem: "An L-shape: outer dimensions 8cm×6cm, notch 3cm×2cm. Find the perimeter.", solution: "Trace around the outside: 8+4+3+2+5+6 = 28 cm (actual sides depend on shape)." },
      { problem: "A square with side 5cm has a 1cm square cut from one corner. Perimeter?", solution: "Original 20cm − 2 sides of 1cm + 2 sides of 1cm = 20cm. The perimeter stays the same!" }
    ],
    exercises: [
      { type: 'mc', question: "A rectangle 10×6 has the same perimeter as a square with side:", options: ["6", "7", "8", "9"], answer: 2, explanation: "Rectangle P=2(10+6)=32. Square: P=4s, so s=32÷4=8." },
      { type: 'fb', question: "A regular hexagon has side 5 cm. Its perimeter = ___ cm", answer: "30", explanation: "6 sides × 5 cm = 30 cm." },
      { type: 'tf', question: "Two shapes with the same area always have the same perimeter.", answer: false, explanation: "No! A 4×4 square (P=16) and 2×8 rectangle (P=20) both have area 16 but different perimeters." }
    ] },

  { id: 18, title: "Area of Complex Shapes", description: "Calculate area by splitting into simpler shapes.",
    content: "Break complex shapes into rectangles, find each area, then add.\n\n• L-shape: Split into two rectangles, find area of each, add them\n• Shape with a hole: Find total area, subtract the hole's area\n\nArea is always in square units (cm², m²).",
    examples: [
      { problem: "An L-shape: 6×4 rectangle with a 2×2 square removed.", solution: "Full: 6×4=24. Removed: 2×2=4. Area: 24−4=20 cm²." },
      { problem: "Two joined rectangles: 3×5 and 4×2.", solution: "15 + 8 = 23 cm²." }
    ],
    exercises: [
      { type: 'mc', question: "A 10×8 rectangle with a 3×3 square cut out. Area?", options: ["71", "77", "80", "89"], answer: 0, explanation: "80 − 9 = 71 cm²." },
      { type: 'fb', question: "Two squares: 5×5 and 3×3 joined. Total area = ___ cm²", answer: "34", explanation: "25 + 9 = 34 cm²." },
      { type: 'tf', question: "Area can never be negative.", answer: true, explanation: "Correct! Area represents physical space and is always positive or zero." }
    ] },

  { id: 19, title: "Units of Measurement Conversion", description: "Convert between different measurement units.",
    content: "Key conversions:\n\n• Length: 1 km = 1,000 m, 1 m = 100 cm, 1 cm = 10 mm\n• Mass: 1 kg = 1,000 g, 1 ton = 1,000 kg\n• Capacity: 1 L = 1,000 mL\n• Time: 1 h = 60 min, 1 min = 60 s\n\nTo convert bigger → smaller: multiply. Smaller → bigger: divide.",
    examples: [
      { problem: "Convert 3.5 km to meters.", solution: "3.5 × 1,000 = 3,500 m." },
      { problem: "Convert 2,500 g to kg.", solution: "2,500 ÷ 1,000 = 2.5 kg." }
    ],
    exercises: [
      { type: 'mc', question: "How many millimeters in 5 cm?", options: ["5", "50", "500", "0.5"], answer: 1, explanation: "1 cm = 10 mm. 5 × 10 = 50 mm." },
      { type: 'fb', question: "2 hours = ___ minutes", answer: "120", explanation: "2 × 60 = 120 minutes." },
      { type: 'tf', question: "1 ton = 1,000 kg", answer: true, explanation: "Correct!" }
    ] },

  { id: 20, title: "Multi-Step Word Problems", description: "Solve problems requiring three or more steps.",
    content: "Complex word problems need careful reading and planning.\n\nApproach:\n1. What do I need to find?\n2. What information is given?\n3. Plan the steps\n4. Solve step by step\n5. Check: Does the answer make sense?",
    examples: [
      { problem: "A baker makes 48 cookies. He packs them in bags of 6. Each bag sells for 3 leva. How much does he earn selling all bags?", solution: "Bags: 48÷6=8. Earnings: 8×3=24 leva." },
      { problem: "A farm has 3 fields of 120 m² each. 80 m² is planted with corn, the rest with wheat. How much wheat?", solution: "Total: 3×120=360 m². Wheat: 360−80=280 m²." }
    ],
    exercises: [
      { type: 'mc', question: "5 boxes × 12 items = 60 items. If 15 are red and the rest blue, how many blue?", options: ["40", "45", "50", "55"], answer: 1, explanation: "60 − 15 = 45 blue items." },
      { type: 'fb', question: "A book has 240 pages. Read 30 pages/day for 5 days. Pages left: ___", answer: "90", explanation: "Read: 30×5=150. Left: 240−150=90." },
      { type: 'tf', question: "If 100 stickers cost 20 leva, then 1 sticker costs 0.20 leva.", answer: true, explanation: "20÷100=0.20 leva per sticker. Correct!" }
    ] },

  { id: 21, title: "Coordinate System Basics", description: "Plot and read points on a coordinate grid.",
    content: "A coordinate system uses two number lines:\n\n• Horizontal axis (x-axis): goes left-right\n• Vertical axis (y-axis): goes up-down\n• A point is written as (x, y)\n• The origin (0, 0) is where the axes cross\n\nTo plot (3, 5): go 3 right, then 5 up.",
    examples: [
      { problem: "What are the coordinates of a point 4 right and 2 up?", solution: "The point is at (4, 2)." },
      { problem: "Where is the point (0, 3)?", solution: "On the y-axis, 3 units up from the origin." }
    ],
    exercises: [
      { type: 'mc', question: "Starting at (0,0), go 5 right and 3 up. Where are you?", options: ["(3,5)", "(5,3)", "(8,0)", "(0,8)"], answer: 1, explanation: "5 right = x=5, 3 up = y=3. Point is (5,3)." },
      { type: 'tf', question: "The point (0,0) is called the origin.", answer: true, explanation: "Correct! The origin is where both axes meet at (0,0)." },
      { type: 'fb', question: "In the point (7, 2), the x-coordinate is ___.", answer: "7", explanation: "In (x,y), the first number is x. So x=7." }
    ] },

  { id: 22, title: "Types of Triangles", description: "Classify triangles by their sides and angles.",
    content: "By sides:\n• Equilateral: all 3 sides equal, all angles 60°\n• Isosceles: 2 sides equal, 2 angles equal\n• Scalene: no sides equal, no angles equal\n\nBy angles:\n• Acute: all angles < 90°\n• Right: one angle = 90°\n• Obtuse: one angle > 90°\n\nThe sum of angles in any triangle is always 180°.",
    examples: [
      { problem: "A triangle has sides 5, 5, and 8. What type?", solution: "Isosceles (two sides are equal: 5 = 5)." },
      { problem: "A triangle has angles 30°, 60°, 90°. What type?", solution: "Right triangle (has a 90° angle)." }
    ],
    exercises: [
      { type: 'mc', question: "A triangle with all sides 6 cm is:", options: ["Scalene", "Isosceles", "Equilateral", "Right"], answer: 2, explanation: "All sides equal = equilateral." },
      { type: 'tf', question: "The angles of a triangle always sum to 180°.", answer: true, explanation: "This is a fundamental property of all triangles." },
      { type: 'fb', question: "A triangle with one angle of 120° is called ___.", answer: "obtuse", explanation: "120° > 90°, so it's an obtuse triangle." }
    ] },

  { id: 23, title: "Circles: Radius and Diameter", description: "Learn the parts of a circle.",
    content: "A circle is a set of points all at the same distance from a center.\n\n• Radius (r): distance from center to edge\n• Diameter (d): distance across the circle through the center\n• d = 2 × r (diameter is twice the radius)\n• r = d ÷ 2\n\nAll radii of a circle are equal in length.",
    examples: [
      { problem: "A circle has radius 5 cm. What is its diameter?", solution: "d = 2 × 5 = 10 cm." },
      { problem: "A circle has diameter 14 cm. What is its radius?", solution: "r = 14 ÷ 2 = 7 cm." }
    ],
    exercises: [
      { type: 'mc', question: "If the diameter is 20 cm, the radius is:", options: ["5 cm", "10 cm", "15 cm", "40 cm"], answer: 1, explanation: "r = d÷2 = 20÷2 = 10 cm." },
      { type: 'fb', question: "A circle with radius 8 has diameter ___.", answer: "16", explanation: "d = 2 × 8 = 16." },
      { type: 'tf', question: "The diameter is the longest possible line segment inside a circle.", answer: true, explanation: "Correct! The diameter passes through the center and is the longest chord." }
    ] },

  { id: 24, title: "Data: Bar Graphs", description: "Read and create bar graphs.",
    content: "Bar graphs use bars to represent data values.\n\n• The x-axis shows categories\n• The y-axis shows values/amounts\n• Each bar's height represents the value\n• Bars should be equal width with equal spacing\n\nBar graphs make it easy to compare different categories at a glance.",
    examples: [
      { problem: "Sports votes: Soccer=15, Basketball=10, Tennis=8. Which bar is tallest?", solution: "Soccer (15) has the tallest bar." },
      { problem: "If the scale goes up by 5, where does a bar for 25 reach?", solution: "It reaches the 5th line (5, 10, 15, 20, 25)." }
    ],
    exercises: [
      { type: 'mc', question: "A bar reaches the line marked 30. The scale goes by 5s. How many scale marks up?", options: ["3", "5", "6", "30"], answer: 2, explanation: "30 ÷ 5 = 6 marks up." },
      { type: 'tf', question: "In a bar graph, taller bars represent larger values.", answer: true, explanation: "Correct! The height of the bar shows the size of the value." },
      { type: 'fb', question: "If Red=12, Blue=18, Green=15, the range of the data is ___", answer: "6", explanation: "Range = Max − Min = 18 − 12 = 6." }
    ] },

  { id: 25, title: "Grade 4 Review (NEA Preparation)", description: "Review all Grade 4 topics for the National Assessment.",
    content: "Key topics for Grade 4 review:\n\n• Numbers to 1,000,000 and operations\n• Multiplication and division by 1 and 2-digit numbers\n• Divisibility rules (2, 3, 5, 9, 10)\n• Fractions: equivalent, add/subtract same denominator\n• Decimals: tenths and hundredths\n• Geometry: triangles, circles, perimeter, area\n• Measurement conversions\n• Problem solving with multiple steps",
    examples: [
      { problem: "Exam-style: A rectangle has perimeter 30 cm and length 9 cm. Find its area.", solution: "Width: (30−2×9)÷2=(30−18)÷2=6 cm. Area: 9×6=54 cm²." },
      { problem: "Exam-style: Simplify 12/16.", solution: "GCD(12,16)=4. 12÷4=3, 16÷4=4. Answer: 3/4." }
    ],
    exercises: [
      { type: 'mc', question: "Which number is divisible by both 3 and 5?", options: ["25", "33", "45", "50"], answer: 2, explanation: "45: ends in 5 (÷5✓), 4+5=9 (÷3✓). Both!" },
      { type: 'fb', question: "3/8 + 4/8 = ___", answer: "7/8", explanation: "3+4=7, keep 8. Answer: 7/8." },
      { type: 'tf', question: "0.25 = 1/4", answer: true, explanation: "0.25 = 25/100 = 1/4. Correct!" }
    ] },
];
