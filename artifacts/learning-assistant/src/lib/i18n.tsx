import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Language = "en" | "bg" | "es";

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "bg", label: "Български", flag: "🇧🇬" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

type Translations = {
  // Landing
  tagline: string;
  heroTitle1: string;
  heroTitle2: string;
  heroTitle3: string;
  heroDesc: string;
  getStarted: string;
  // Auth
  loginTitle: string;
  loginSubtitle: string;
  registerTitle: string;
  registerSubtitle: string;
  emailLabel: string;
  passwordLabel: string;
  firstNameLabel: string;
  lastNameLabel: string;
  loginButton: string;
  registerButton: string;
  noAccount: string;
  haveAccount: string;
  orContinueWith: string;
  comingSoon: string;
  available: string;
  startExam: string;
  practiceTestsDesc: string;
  // Sidebar / Nav
  newChat: string;
  menu: string;
  dashboard: string;
  practiceTests: string;
  recentChats: string;
  noChatsYet: string;
  profileSettings: string;
  logOut: string;
  // Dashboard
  welcomeBack: string;
  readyToLearn: string;
  newTutoringChat: string;
  takeAPracticeTest: string;
  totalChats: string;
  testsTaken: string;
  avgScore: string;
  recentChatsTitle: string;
  recentTestsTitle: string;
  noRecentChats: string;
  noRecentTests: string;
  general: string;
  inProgress: string;
  score: string;
  // Chat
  welcomeToTutoring: string;
  selectOrStartChat: string;
  startNewChat: string;
  chatNotFound: string;
  beginningOfChat: string;
  messageTutor: string;
  grade: string;
  // Create Chat Dialog
  newChatTitle: string;
  newChatDesc: string;
  topicTitle: string;
  topicPlaceholder: string;
  subject: string;
  gradeLabel: string;
  math: string;
  english: string;
  bulgarian: string;
  physics: string;
  chemistry: string;
  biology: string;
  history: string;
  geography: string;
  computerScience: string;
  spanish: string;
  startLearning: string;
  fontSize: string;
  fontSmall: string;
  fontDefault: string;
  fontLarge: string;
  // Test Mode
  numberOfQuestions: string;
  generateTest: string;
  generateTestDesc: string;
  textTopic: string;
  uploadImage: string;
  whatTestedOn: string;
  topicPlaceholderTest: string;
  uploadHomework: string;
  clickOrDrag: string;
  supportsFormats: string;
  subjectLabel: string;
  gradeLevelLabel: string;
  generatePracticeTest: string;
  testNotFound: string;
  finalScore: string;
  yourAnswer: string;
  correct: string;
  noAnswerProvided: string;
  tutorFeedback: string;
  submitTest: string;
  takeAnotherTest: string;
  // Difficulty & NEA
  difficultyLabel: string;
  difficultyEasy: string;
  difficultyMedium: string;
  difficultyHard: string;
  difficultyExam: string;
  neaMode: string;
  neaDesc: string;
  neaGrade4: string;
  neaGrade7: string;
  neaGrade10: string;
  neaGrade12: string;
  // Profile
  profileTitle: string;
  profileDesc: string;
  gradeLevel: string;
  avatarColor: string;
  pickColor: string;
  saveChanges: string;
  profileUpdated: string;
  // Onboarding
  onboardingWelcome: string;
  onboardingWelcomeDesc: string;
  onboardingChat: string;
  onboardingChatDesc: string;
  onboardingTests: string;
  onboardingTestsDesc: string;
  onboardingImage: string;
  onboardingImageDesc: string;
  onboardingNEA: string;
  onboardingNEADesc: string;
  onboardingBack: string;
  onboardingNext: string;
  onboardingStart: string;
  // Study Books
  studyBooks: string;
  studyBooksTitle: string;
  studyBooksDesc: string;
  mathBook: string;
  mathBookDesc: string;
  bulgarianBook: string;
  bulgarianBookDesc: string;
  englishBook: string;
  englishBookDesc: string;
  selectGrade: string;
  grades: string;
  lessonsPerGrade: string;
  lessonsLabel: string;
  backToBooks: string;
  backToGrades: string;
  backToLessons: string;
  lesson: string;
  theory: string;
  examples: string;
  practiceExercises: string;
  checkAnswer: string;
  tryAgain: string;
  nextLesson: string;
  previousLesson: string;
  lessonComplete: string;
  allExercisesDone: string;
  funFact: string;
  explanation: string;
  correctAnswerIs: string;
  typeYourAnswer: string;
  // Common
  loading: string;
  language: string;
  colorTheme: string;
  // Landing features
  featuresTitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  // Pricing / Subscription
  pricing: string;
  pricingTitle: string;
  pricingDesc: string;
  freePlan: string;
  freePlanPrice: string;
  plusPlan: string;
  plusPlanPrice: string;
  ultraPlan: string;
  ultraPlanPrice: string;
  perMonth: string;
  messagesPerDay: string;
  testsPerWeek: string;
  studyBooksAccess: string;
  unlimited: string;
  noAccess: string;
  currentPlan: string;
  upgrade: string;
  downgrade: string;
  messageLimitReached: string;
  testLimitReached: string;
  upgradeToContinue: string;
  viewPlans: string;
  booksLocked: string;
  booksLockedDesc: string;
  planActive: string;
  planExpires: string;
  manageSubscription: string;
  paymentSuccess: string;
};

const translations: Record<Language, Translations> = {
  en: {
    tagline: "✨ The future of learning is here",
    heroTitle1: "Your Personal",
    heroTitle2: "AI Learning",
    heroTitle3: "Assistant",
    heroDesc: "Master Math, Science, History, and more with personalized AI tutoring, smart test generation, and instant homework help across 10 subjects.",
    getStarted: "Get Started for Free",
    loginTitle: "Welcome Back",
    loginSubtitle: "Sign in to continue learning",
    registerTitle: "Create Account",
    registerSubtitle: "Start your learning journey",
    emailLabel: "Email",
    passwordLabel: "Password",
    firstNameLabel: "First Name",
    lastNameLabel: "Last Name",
    loginButton: "Sign In",
    registerButton: "Create Account",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    orContinueWith: "or continue with",
    comingSoon: "Coming soon",
    available: "Available",
    startExam: "Start exam",
    practiceTestsDesc: "Simulate an official NVO exam with authentic structure and AI grading",
    newChat: "New Chat",
    menu: "Menu",
    dashboard: "Dashboard",
    practiceTests: "Practice Tests",
    recentChats: "Recent Chats",
    noChatsYet: "No chats yet.",
    profileSettings: "Profile Settings",
    logOut: "Log out",
    welcomeBack: "Welcome back",
    readyToLearn: "Ready to learn something new today?",
    newTutoringChat: "New Tutoring Chat",
    takeAPracticeTest: "Take a Practice Test",
    totalChats: "Total Chats",
    testsTaken: "Tests Taken",
    avgScore: "Avg Score",
    recentChatsTitle: "Recent Chats",
    recentTestsTitle: "Recent Tests",
    noRecentChats: "No recent chats. Start a new one!",
    noRecentTests: "No recent tests. Take a practice test!",
    general: "General",
    inProgress: "In Progress",
    score: "Score",
    welcomeToTutoring: "Welcome to AI Tutoring",
    selectOrStartChat: "Select a conversation from the sidebar or start a new one to begin learning.",
    startNewChat: "Start a New Chat",
    chatNotFound: "Chat not found",
    beginningOfChat: "This is the beginning of your chat. Ask a question or upload a photo of your homework!",
    messageTutor: "Message your AI tutor...",
    grade: "Grade",
    newChatTitle: "New Chat",
    newChatDesc: "Start a new tutoring session.",
    topicTitle: "Topic / Title",
    topicPlaceholder: "e.g., Fractions, Shakespeare...",
    subject: "Subject",
    gradeLabel: "Grade",
    math: "Math",
    english: "English",
    bulgarian: "Bulgarian",
    physics: "Physics",
    chemistry: "Chemistry",
    biology: "Biology",
    history: "History",
    geography: "Geography",
    computerScience: "Computer Science",
    spanish: "Spanish",
    startLearning: "Start Learning",
    fontSize: "Font Size",
    fontSmall: "Small",
    fontDefault: "Default",
    fontLarge: "Large",
    numberOfQuestions: "Number of Questions",
    generateTest: "Generate a Practice Test",
    generateTestDesc: "Create a custom quiz to test your knowledge. Enter a topic or upload a photo of your homework!",
    textTopic: "Text Topic",
    uploadImage: "Upload Image",
    whatTestedOn: "What do you want to be tested on?",
    topicPlaceholderTest: "e.g., Photosynthesis, World War II, Fractions...",
    uploadHomework: "Upload a photo of your homework or textbook",
    clickOrDrag: "Click to browse or drag and drop",
    supportsFormats: "Supports JPG, PNG",
    subjectLabel: "Subject",
    gradeLevelLabel: "Grade Level",
    generatePracticeTest: "Generate Practice Test",
    testNotFound: "Test not found",
    finalScore: "Final Score",
    yourAnswer: "Your Answer:",
    correct: "Correct:",
    noAnswerProvided: "No answer provided",
    tutorFeedback: "Tutor Feedback",
    submitTest: "Submit Test",
    takeAnotherTest: "Take Another Test",
    difficultyLabel: "Difficulty",
    difficultyEasy: "Easy",
    difficultyMedium: "Medium",
    difficultyHard: "Hard",
    difficultyExam: "Exam",
    neaMode: "NEA Exam Prep",
    neaDesc: "Practice for Bulgaria's National External Assessment",
    neaGrade4: "Grade 4 NEA",
    neaGrade7: "Grade 7 NEA",
    neaGrade10: "Grade 10 NEA",
    neaGrade12: "Grade 12 Matura",
    onboardingWelcome: "Welcome to ELAI!",
    onboardingWelcomeDesc: "Your personal AI learning assistant. ELAI stands for Easy Learning AI — built to help students from grades 1 to 12 master any subject with personalized tutoring.",
    onboardingChat: "AI Tutoring Chat",
    onboardingChatDesc: "Chat with expert AI tutors across 10 subjects — Math, Physics, Chemistry, Biology, History, Geography, English, Bulgarian, Computer Science, and more. Get step-by-step explanations at your grade level.",
    onboardingTests: "Smart Practice Tests",
    onboardingTestsDesc: "Generate custom quizzes on any topic with adjustable difficulty. Choose from Easy, Medium, Hard, or Exam level. Get instant AI-powered grading with detailed feedback.",
    onboardingImage: "Homework Help",
    onboardingImageDesc: "Snap a photo of any homework problem — equations, essays, diagrams — and get instant help. ELAI analyzes images and provides detailed, step-by-step solutions.",
    onboardingNEA: "NEA Exam Preparation",
    onboardingNEADesc: "Prepare for Bulgaria's National External Assessment (НВО) for grades 4, 7, 10, and the Grade 12 Matura (ДЗИ). Practice with real exam-style questions tailored to your grade.",
    onboardingBack: "Back",
    onboardingNext: "Next",
    onboardingStart: "Let's Go!",
    studyBooks: "Study Books",
    studyBooksTitle: "Study Books",
    studyBooksDesc: "Interactive textbooks with lessons and exercises for every grade.",
    mathBook: "Mathematics",
    mathBookDesc: "Numbers, algebra, geometry, calculus — from counting to integrals.",
    bulgarianBook: "Bulgarian Language",
    bulgarianBookDesc: "Grammar, literature, and writing — from the alphabet to literary analysis.",
    englishBook: "English Language",
    englishBookDesc: "Vocabulary, grammar, reading, and writing — from basics to advanced.",
    selectGrade: "Select a grade to start learning",
    grades: "grades",
    lessonsPerGrade: "lessons per grade",
    lessonsLabel: "lessons",
    backToBooks: "Back to Books",
    backToGrades: "Back to Grades",
    backToLessons: "Back to Lessons",
    lesson: "Lesson",
    theory: "Theory",
    examples: "Examples",
    practiceExercises: "Practice Exercises",
    checkAnswer: "Check",
    tryAgain: "Try Again",
    nextLesson: "Next Lesson",
    previousLesson: "Previous Lesson",
    lessonComplete: "Lesson Complete!",
    allExercisesDone: "You've completed all exercises. Great job!",
    funFact: "Fun Fact",
    explanation: "Explanation",
    correctAnswerIs: "Correct answer:",
    typeYourAnswer: "Type your answer...",
    profileTitle: "Profile Settings",
    profileDesc: "Manage your account preferences.",
    gradeLevel: "Grade Level",
    avatarColor: "Avatar Color",
    pickColor: "Pick a custom color",
    saveChanges: "Save Changes",
    profileUpdated: "Profile updated successfully",
    loading: "Loading...",
    language: "Language",
    colorTheme: "Color Theme",
    featuresTitle: "Everything you need to excel",
    feature1Title: "AI Tutoring",
    feature1Desc: "Get personalized step-by-step explanations in Math, Physics, Chemistry, Biology, History, and more from an expert AI tutor that knows your grade level.",
    feature2Title: "Practice Tests",
    feature2Desc: "Generate custom quizzes on any topic with AI-powered grading and detailed feedback to track your progress.",
    feature3Title: "Homework Help",
    feature3Desc: "Snap a photo of any homework problem and get instant, detailed help — from equations to essays.",
    pricing: "Pricing",
    pricingTitle: "Choose Your Plan",
    pricingDesc: "Unlock more features with EL AI Plus or Ultra.",
    freePlan: "Free",
    freePlanPrice: "0",
    plusPlan: "EL AI Plus",
    plusPlanPrice: "1.99",
    ultraPlan: "EL AI Ultra",
    ultraPlanPrice: "4.99",
    perMonth: "/month",
    messagesPerDay: "messages per day",
    testsPerWeek: "tests per week",
    studyBooksAccess: "Study Books access",
    unlimited: "Unlimited",
    noAccess: "No access",
    currentPlan: "Current Plan",
    upgrade: "Upgrade",
    downgrade: "Downgrade",
    messageLimitReached: "Daily message limit reached",
    testLimitReached: "Weekly test limit reached",
    upgradeToContinue: "Upgrade your plan for more access.",
    viewPlans: "View Plans",
    booksLocked: "Study Books are locked",
    booksLockedDesc: "Upgrade to EL AI Plus or Ultra to access Study Books.",
    planActive: "Active",
    planExpires: "Expires",
    manageSubscription: "Manage Subscription",
    paymentSuccess: "Payment successful! Your plan has been upgraded.",
  },
  bg: {
    tagline: "✨ Бъдещето на ученето е тук",
    heroTitle1: "Твоят личен",
    heroTitle2: "AI Учител",
    heroTitle3: "Асистент",
    heroDesc: "Твоето персонализирано самообучение с помощта на AI Учител Асистент в подготовката ти за учебни материали от I до VII клас, вкллючително тестове, входни и изходни нива, национално външно оценяване.",
    getStarted: "Започни безплатно",
    loginTitle: "Добре дошли отново",
    loginSubtitle: "Влезте, за да продължите да учите",
    registerTitle: "Създай акаунт",
    registerSubtitle: "Започни своето учебно пътешествие",
    emailLabel: "Имейл",
    passwordLabel: "Парола",
    firstNameLabel: "Име",
    lastNameLabel: "Фамилия",
    loginButton: "Вход",
    registerButton: "Създай акаунт",
    noAccount: "Нямаш акаунт?",
    haveAccount: "Вече имаш акаунт?",
    orContinueWith: "или продължи с",
    comingSoon: "Очаквайте скоро",
    available: "Активен",
    startExam: "Стартирай изпит",
    practiceTestsDesc: "Симулирай официален НВО изпит с автентична структура и AI оценяване",
    newChat: "Нов чат",
    menu: "Меню",
    dashboard: "Табло",
    practiceTests: "Практически тестове",
    recentChats: "Последни чатове",
    noChatsYet: "Все още няма чатове.",
    profileSettings: "Настройки на профила",
    logOut: "Изход",
    welcomeBack: "Добре дошъл",
    readyToLearn: "Готов ли си да научиш нещо ново днес?",
    newTutoringChat: "Нов обучителен чат",
    takeAPracticeTest: "Направи практически тест",
    totalChats: "Общо чатове",
    testsTaken: "Направени тестове",
    avgScore: "Среден резултат",
    recentChatsTitle: "Последни чатове",
    recentTestsTitle: "Последни тестове",
    noRecentChats: "Няма последни чатове. Започни нов!",
    noRecentTests: "Няма последни тестове. Направи практически тест!",
    general: "Общ",
    inProgress: "В процес",
    score: "Резултат",
    welcomeToTutoring: "Добре дошъл в AI обучението",
    selectOrStartChat: "Избери разговор от страничната лента или започни нов, за да започнеш да учиш.",
    startNewChat: "Започни нов чат",
    chatNotFound: "Чатът не е намерен",
    beginningOfChat: "Това е началото на твоя чат. Задай въпрос или качи снимка на домашното си!",
    messageTutor: "Изпрати съобщение на AI учителя...",
    grade: "Клас",
    newChatTitle: "Нов чат",
    newChatDesc: "Започни нова обучителна сесия.",
    topicTitle: "Тема / Заглавие",
    topicPlaceholder: "напр. Дроби, Шекспир...",
    subject: "Предмет",
    gradeLabel: "Клас",
    math: "Математика",
    english: "Английски",
    bulgarian: "Български",
    physics: "Физика",
    chemistry: "Химия",
    biology: "Биология",
    history: "История",
    geography: "География",
    computerScience: "Информатика",
    spanish: "Испански",
    startLearning: "Започни да учиш",
    fontSize: "Размер на шрифта",
    fontSmall: "Малък",
    fontDefault: "Стандартен",
    fontLarge: "Голям",
    numberOfQuestions: "Брой въпроси",
    generateTest: "Генерирай практически тест",
    generateTestDesc: "Създай персонализиран тест, за да проверваш знанията си. Въведи тема или качи снимка на домашното!",
    textTopic: "Текстова тема",
    uploadImage: "Качи изображение",
    whatTestedOn: "По какво искаш да се тестваш?",
    topicPlaceholderTest: "напр. Фотосинтеза, Втората световна война, Дроби...",
    uploadHomework: "Качи снимка на домашното или учебника",
    clickOrDrag: "Кликни за разглеждане или провлачи и пусни",
    supportsFormats: "Поддържа JPG, PNG",
    subjectLabel: "Предмет",
    gradeLevelLabel: "Ниво на клас",
    generatePracticeTest: "Генерирай тест",
    testNotFound: "Тестът не е намерен",
    finalScore: "Краен резултат",
    yourAnswer: "Твоят отговор:",
    correct: "Верен:",
    noAnswerProvided: "Не е даден отговор",
    tutorFeedback: "Обратна връзка от учителя",
    submitTest: "Предай теста",
    takeAnotherTest: "Направи друг тест",
    difficultyLabel: "Трудност",
    difficultyEasy: "Лесно",
    difficultyMedium: "Средно",
    difficultyHard: "Трудно",
    difficultyExam: "Изпит",
    neaMode: "Подготовка за НВО",
    neaDesc: "Тренировка за Национално Външно Оценяване",
    neaGrade4: "НВО 4 клас",
    neaGrade7: "НВО 7 клас",
    neaGrade10: "НВО 10 клас",
    neaGrade12: "ДЗИ (Матура)",
    onboardingWelcome: "Добре дошъл в ELAI!",
    onboardingWelcomeDesc: "Твоят личен AI учебен асистент. ELAI означава Easy Learning AI — създаден да помогне на ученици от 1 до 12 клас да овладеят всеки предмет с персонализирано обучение.",
    onboardingChat: "AI Обучителен Чат",
    onboardingChatDesc: "Чати с експертни AI учители по 10 предмета — Математика, Физика, Химия, Биология, История, География, Английски, Български, Информатика и още. Получи обяснения стъпка по стъпка.",
    onboardingTests: "Умни Практически Тестове",
    onboardingTestsDesc: "Генерирай тестове по всяка тема с регулируема трудност. Избери Лесно, Средно, Трудно или ниво Изпит. Получи мигновено AI оценяване с подробна обратна връзка.",
    onboardingImage: "Помощ с Домашното",
    onboardingImageDesc: "Снимай всяка задача от домашното — уравнения, есета, диаграми — и получи мигновена помощ. ELAI анализира изображения и дава подробни решения стъпка по стъпка.",
    onboardingNEA: "Подготовка за НВО",
    onboardingNEADesc: "Подготви се за Националното Външно Оценяване (НВО) за 4, 7, 10 клас и Държавните Зрелостни Изпити (ДЗИ/Матура) за 12 клас. Тренирай с въпроси в стила на истинския изпит.",
    onboardingBack: "Назад",
    onboardingNext: "Напред",
    onboardingStart: "Да започнем!",
    studyBooks: "Учебници",
    studyBooksTitle: "Учебници",
    studyBooksDesc: "Интерактивни учебници с уроци и упражнения за всеки клас.",
    mathBook: "Математика",
    mathBookDesc: "Числа, алгебра, геометрия, анализ — от броене до интеграли.",
    bulgarianBook: "Български език",
    bulgarianBookDesc: "Граматика, литература и писане — от азбуката до литературен анализ.",
    englishBook: "Английски език",
    englishBookDesc: "Лексика, граматика, четене и писане — от основите до напреднало ниво.",
    selectGrade: "Избери клас, за да започнеш да учиш",
    grades: "класа",
    lessonsPerGrade: "урока на клас",
    lessonsLabel: "урока",
    backToBooks: "Към учебниците",
    backToGrades: "Към класовете",
    backToLessons: "Към уроците",
    lesson: "Урок",
    theory: "Теория",
    examples: "Примери",
    practiceExercises: "Упражнения",
    checkAnswer: "Провери",
    tryAgain: "Опитай пак",
    nextLesson: "Следващ урок",
    previousLesson: "Предишен урок",
    lessonComplete: "Урокът е завършен!",
    allExercisesDone: "Завърши всички упражнения. Браво!",
    funFact: "Любопитен факт",
    explanation: "Обяснение",
    correctAnswerIs: "Верен отговор:",
    typeYourAnswer: "Напиши отговора си...",
    profileTitle: "Настройки на профила",
    profileDesc: "Управлявай предпочитанията на акаунта си.",
    gradeLevel: "Ниво на клас",
    avatarColor: "Цвят на аватара",
    pickColor: "Избери цвят",
    saveChanges: "Запази промените",
    profileUpdated: "Профилът е актуализиран успешно",
    loading: "Зареждане...",
    language: "Език",
    colorTheme: "Цветна тема",
    featuresTitle: "Всичко, от което се нуждаеш",
    feature1Title: "AI Обучение",
    feature1Desc: "Получи персонализирани обяснения стъпка по стъпка по математика, физика, химия, биология, история и още от AI учител, съобразен с твоя клас.",
    feature2Title: "Практически тестове",
    feature2Desc: "Генерирай персонализирани тестове по всяка тема с AI оценяване и подробна обратна връзка.",
    feature3Title: "Помощ с домашното",
    feature3Desc: "Снимай всяка задача и получи незабавна помощ — от уравнения до есета.",
    pricing: "Ценови планове",
    pricingTitle: "Избери своя план",
    pricingDesc: "Отключи повече функции с EL AI Plus или Ultra.",
    freePlan: "Безплатен",
    freePlanPrice: "0",
    plusPlan: "EL AI Plus",
    plusPlanPrice: "1.99",
    ultraPlan: "EL AI Ultra",
    ultraPlanPrice: "4.99",
    perMonth: "/месец",
    messagesPerDay: "съобщения на ден",
    testsPerWeek: "теста на седмица",
    studyBooksAccess: "Достъп до учебници",
    unlimited: "Неограничен",
    noAccess: "Без достъп",
    currentPlan: "Текущ план",
    upgrade: "Надгради",
    downgrade: "Понижи",
    messageLimitReached: "Дневният лимит за съобщения е достигнат",
    testLimitReached: "Седмичният лимит за тестове е достигнат",
    upgradeToContinue: "Надгради плана си за повече достъп.",
    viewPlans: "Виж плановете",
    booksLocked: "Учебниците са заключени",
    booksLockedDesc: "Надгради до EL AI Plus или Ultra за достъп до учебниците.",
    planActive: "Активен",
    planExpires: "Изтича",
    manageSubscription: "Управление на абонамент",
    paymentSuccess: "Плащането е успешно! Планът ви е надграден.",
  },
  es: {
    tagline: "✨ El futuro del aprendizaje está aquí",
    heroTitle1: "Tu Asistente",
    heroTitle2: "de Aprendizaje",
    heroTitle3: "con IA",
    heroDesc: "Domina Matemáticas, Ciencias, Historia y más con tutoría personalizada con IA, generación de exámenes inteligente y ayuda instantánea en 10 materias.",
    getStarted: "Empieza gratis",
    loginTitle: "Bienvenido de nuevo",
    loginSubtitle: "Inicia sesion para seguir aprendiendo",
    registerTitle: "Crear cuenta",
    registerSubtitle: "Comienza tu viaje de aprendizaje",
    emailLabel: "Correo electronico",
    passwordLabel: "Contrasena",
    firstNameLabel: "Nombre",
    lastNameLabel: "Apellido",
    loginButton: "Iniciar sesion",
    registerButton: "Crear cuenta",
    noAccount: "No tienes una cuenta?",
    haveAccount: "Ya tienes una cuenta?",
    orContinueWith: "o continuar con",
    comingSoon: "Proximamente",
    available: "Disponible",
    startExam: "Iniciar examen",
    practiceTestsDesc: "Simula un examen oficial con estructura auténtica y calificación AI",
    newChat: "Nuevo chat",
    menu: "Menú",
    dashboard: "Panel",
    practiceTests: "Exámenes de práctica",
    recentChats: "Chats recientes",
    noChatsYet: "Aún no hay chats.",
    profileSettings: "Configuración del perfil",
    logOut: "Cerrar sesión",
    welcomeBack: "Bienvenido de nuevo",
    readyToLearn: "¿Listo para aprender algo nuevo hoy?",
    newTutoringChat: "Nuevo chat de tutoría",
    takeAPracticeTest: "Hacer un examen de práctica",
    totalChats: "Total de chats",
    testsTaken: "Exámenes realizados",
    avgScore: "Puntuación media",
    recentChatsTitle: "Chats recientes",
    recentTestsTitle: "Exámenes recientes",
    noRecentChats: "No hay chats recientes. ¡Empieza uno nuevo!",
    noRecentTests: "No hay exámenes recientes. ¡Haz un examen de práctica!",
    general: "General",
    inProgress: "En progreso",
    score: "Puntuación",
    welcomeToTutoring: "Bienvenido a la tutoría con IA",
    selectOrStartChat: "Selecciona una conversación de la barra lateral o empieza una nueva para comenzar a aprender.",
    startNewChat: "Iniciar un nuevo chat",
    chatNotFound: "Chat no encontrado",
    beginningOfChat: "Este es el comienzo de tu chat. ¡Haz una pregunta o sube una foto de tu tarea!",
    messageTutor: "Escríbele a tu tutor de IA...",
    grade: "Grado",
    newChatTitle: "Nuevo chat",
    newChatDesc: "Iniciar una nueva sesión de tutoría.",
    topicTitle: "Tema / Título",
    topicPlaceholder: "ej., Fracciones, Shakespeare...",
    subject: "Materia",
    gradeLabel: "Grado",
    math: "Matemáticas",
    english: "Inglés",
    bulgarian: "Búlgaro",
    physics: "Física",
    chemistry: "Química",
    biology: "Biología",
    history: "Historia",
    geography: "Geografía",
    computerScience: "Informática",
    spanish: "Español",
    startLearning: "Empezar a aprender",
    fontSize: "Tamaño de fuente",
    fontSmall: "Pequeño",
    fontDefault: "Normal",
    fontLarge: "Grande",
    numberOfQuestions: "Número de preguntas",
    generateTest: "Generar un examen de práctica",
    generateTestDesc: "Crea un cuestionario personalizado para poner a prueba tus conocimientos. ¡Ingresa un tema o sube una foto de tu tarea!",
    textTopic: "Tema de texto",
    uploadImage: "Subir imagen",
    whatTestedOn: "¿Sobre qué quieres ser examinado?",
    topicPlaceholderTest: "ej., Fotosíntesis, Segunda Guerra Mundial, Fracciones...",
    uploadHomework: "Sube una foto de tu tarea o libro de texto",
    clickOrDrag: "Haz clic para explorar o arrastra y suelta",
    supportsFormats: "Admite JPG, PNG",
    subjectLabel: "Materia",
    gradeLevelLabel: "Nivel de grado",
    generatePracticeTest: "Generar examen",
    testNotFound: "Examen no encontrado",
    finalScore: "Puntuación final",
    yourAnswer: "Tu respuesta:",
    correct: "Correcta:",
    noAnswerProvided: "No se proporcionó respuesta",
    tutorFeedback: "Comentarios del tutor",
    submitTest: "Entregar examen",
    takeAnotherTest: "Hacer otro examen",
    difficultyLabel: "Dificultad",
    difficultyEasy: "Fácil",
    difficultyMedium: "Media",
    difficultyHard: "Difícil",
    difficultyExam: "Examen",
    neaMode: "Preparación NEA",
    neaDesc: "Práctica para la Evaluación Nacional Externa de Bulgaria",
    neaGrade4: "NEA Grado 4",
    neaGrade7: "NEA Grado 7",
    neaGrade10: "NEA Grado 10",
    neaGrade12: "Matura Grado 12",
    onboardingWelcome: "Bienvenido a ELAI!",
    onboardingWelcomeDesc: "Tu asistente de aprendizaje con IA personal. ELAI significa Easy Learning AI — diseñado para ayudar a estudiantes de 1ro a 12vo grado a dominar cualquier materia con tutoría personalizada.",
    onboardingChat: "Chat de Tutoría con IA",
    onboardingChatDesc: "Chatea con tutores de IA expertos en 10 materias — Matemáticas, Física, Química, Biología, Historia, Geografía, Inglés, Búlgaro, Informática y más. Obtén explicaciones paso a paso.",
    onboardingTests: "Exámenes de Práctica Inteligentes",
    onboardingTestsDesc: "Genera cuestionarios personalizados sobre cualquier tema con dificultad ajustable. Elige entre Fácil, Media, Difícil o nivel Examen. Obtén calificación instantánea con retroalimentación detallada.",
    onboardingImage: "Ayuda con Tareas",
    onboardingImageDesc: "Toma una foto de cualquier tarea — ecuaciones, ensayos, diagramas — y obtén ayuda instantánea. ELAI analiza imágenes y proporciona soluciones detalladas paso a paso.",
    onboardingNEA: "Preparación NEA",
    onboardingNEADesc: "Prepárate para la Evaluación Nacional Externa de Bulgaria (НВО) para los grados 4, 7, 10 y la Matura de Grado 12 (ДЗИ). Practica con preguntas estilo examen real adaptadas a tu grado.",
    onboardingBack: "Atrás",
    onboardingNext: "Siguiente",
    onboardingStart: "¡Vamos!",
    studyBooks: "Libros de Estudio",
    studyBooksTitle: "Libros de Estudio",
    studyBooksDesc: "Libros de texto interactivos con lecciones y ejercicios para cada grado.",
    mathBook: "Matemáticas",
    mathBookDesc: "Números, álgebra, geometría, cálculo — desde contar hasta integrales.",
    bulgarianBook: "Lengua Búlgara",
    bulgarianBookDesc: "Gramática, literatura y escritura — desde el alfabeto hasta el análisis literario.",
    englishBook: "Lengua Inglesa",
    englishBookDesc: "Vocabulario, gramática, lectura y escritura — desde lo básico hasta avanzado.",
    selectGrade: "Selecciona un grado para empezar a aprender",
    grades: "grados",
    lessonsPerGrade: "lecciones por grado",
    lessonsLabel: "lecciones",
    backToBooks: "Volver a Libros",
    backToGrades: "Volver a Grados",
    backToLessons: "Volver a Lecciones",
    lesson: "Lección",
    theory: "Teoría",
    examples: "Ejemplos",
    practiceExercises: "Ejercicios de Práctica",
    checkAnswer: "Verificar",
    tryAgain: "Intentar de nuevo",
    nextLesson: "Siguiente Lección",
    previousLesson: "Lección Anterior",
    lessonComplete: "¡Lección Completa!",
    allExercisesDone: "Has completado todos los ejercicios. ¡Buen trabajo!",
    funFact: "Dato Curioso",
    explanation: "Explicación",
    correctAnswerIs: "Respuesta correcta:",
    typeYourAnswer: "Escribe tu respuesta...",
    profileTitle: "Configuración del perfil",
    profileDesc: "Administra las preferencias de tu cuenta.",
    gradeLevel: "Nivel de grado",
    avatarColor: "Color del avatar",
    pickColor: "Elige un color",
    saveChanges: "Guardar cambios",
    profileUpdated: "Perfil actualizado correctamente",
    loading: "Cargando...",
    language: "Idioma",
    colorTheme: "Tema de color",
    featuresTitle: "Todo lo que necesitas para destacar",
    feature1Title: "Tutoría con IA",
    feature1Desc: "Obtén explicaciones personalizadas paso a paso en Matemáticas, Física, Química, Biología, Historia y más de un tutor de IA experto adaptado a tu nivel.",
    feature2Title: "Exámenes de práctica",
    feature2Desc: "Genera cuestionarios personalizados sobre cualquier tema con calificación impulsada por IA y retroalimentación detallada.",
    feature3Title: "Ayuda con tareas",
    feature3Desc: "Toma una foto de cualquier tarea y obtén ayuda instantánea y detallada, desde ecuaciones hasta ensayos.",
    pricing: "Precios",
    pricingTitle: "Elige tu plan",
    pricingDesc: "Desbloquea mas funciones con EL AI Plus o Ultra.",
    freePlan: "Gratis",
    freePlanPrice: "0",
    plusPlan: "EL AI Plus",
    plusPlanPrice: "1.99",
    ultraPlan: "EL AI Ultra",
    ultraPlanPrice: "4.99",
    perMonth: "/mes",
    messagesPerDay: "mensajes por dia",
    testsPerWeek: "examenes por semana",
    studyBooksAccess: "Acceso a Libros de Estudio",
    unlimited: "Ilimitado",
    noAccess: "Sin acceso",
    currentPlan: "Plan actual",
    upgrade: "Mejorar",
    downgrade: "Reducir",
    messageLimitReached: "Limite diario de mensajes alcanzado",
    testLimitReached: "Limite semanal de examenes alcanzado",
    upgradeToContinue: "Mejora tu plan para mas acceso.",
    viewPlans: "Ver planes",
    booksLocked: "Los Libros de Estudio estan bloqueados",
    booksLockedDesc: "Mejora a EL AI Plus o Ultra para acceder a los Libros de Estudio.",
    planActive: "Activo",
    planExpires: "Expira",
    manageSubscription: "Gestionar suscripción",
    paymentSuccess: "¡Pago exitoso! Tu plan ha sido mejorado.",
  },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (l: Language) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("elai-language");
    return (stored as Language) || "en";
  });

  const setLanguage = (l: Language) => {
    setLanguageState(l);
    localStorage.setItem("elai-language", l);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
