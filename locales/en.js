/**
 * English — default and fallback language. Every key used by the app must exist here.
 * Number interpretations (meanings / karmic debt themes) come from numerology.js in English,
 * so they are not duplicated here; other locales overlay them via "meanings", "karmicDebt",
 * "colors" and "weekdays".
 */
I18n.register('en', {
  meta: { name: 'English', htmlLang: 'en' },

  page: {
    title: 'NumeroLume — Discover Your Personal Numerology Profile',
    description: 'A free, private numerology calculator. Discover your Life Path, Destiny, Soul Urge and 25+ other numbers with full calculation breakdowns, charts, and downloadable reports.'
  },

  common: {
    skipToContent: 'Skip to main content',
    optional: '(optional)'
  },

  nav: {
    primary: 'Primary',
    toggleMenu: 'Toggle navigation menu',
    calculator: 'Calculator',
    report: 'Report',
    help: 'Help & FAQ',
    themeToggleLabel: 'Toggle light and dark theme',
    themeToggleTitle: 'Toggle light/dark theme',
    language: 'Language'
  },

  hero: {
    eyebrow: 'Pythagorean Numerology · Client-side · Private',
    titleLine1: 'Discover your personal',
    titleAccent: 'numerology profile',
    sub: 'Enter your name and birth date to reveal your Life Path, Destiny, Soul Urge, and over twenty-five other numbers — each with a full calculation breakdown, plain-language interpretation, and beautiful visual report. Everything runs in your browser; nothing is uploaded anywhere.',
    cta: 'Begin your reading ↓'
  },

  form: {
    heading: 'Your Details',
    lede: 'All calculations happen instantly on your device. Nothing is saved or sent anywhere except your browser\'s own local storage (used only so you can revisit your last result).',
    firstName: 'First name',
    middleName: 'Middle name',
    lastName: 'Last name',
    birthDate: 'Full birth date',
    day: 'Day',
    month: 'Month',
    year: 'Year',
    yearPlaceholder: 'e.g. 1990',
    gender: 'Gender',
    genderNone: 'Prefer not to say',
    genderFemale: 'Female',
    genderMale: 'Male',
    genderNonbinary: 'Non-binary',
    calculate: 'Calculate my numbers',
    reset: 'Reset',
    downloadExcel: '⬇ Download Excel',
    downloadPdf: '⬇ Download PDF',
    print: '🖨 Print Report',
    generatingPdf: 'Generating PDF…'
  },

  months: {
    1: 'January', 2: 'February', 3: 'March', 4: 'April', 5: 'May', 6: 'June',
    7: 'July', 8: 'August', 9: 'September', 10: 'October', 11: 'November', 12: 'December'
  },
  monthsShort: {
    1: 'Jan', 2: 'Feb', 3: 'Mar', 4: 'Apr', 5: 'May', 6: 'Jun',
    7: 'Jul', 8: 'Aug', 9: 'Sep', 10: 'Oct', 11: 'Nov', 12: 'Dec'
  },

  validation: {
    heading: 'Please fix the following before continuing:',
    firstNameRequired: 'First name is required.',
    firstNameInvalid: 'First name contains invalid characters. Use letters only.',
    lastNameRequired: 'Last name is required.',
    lastNameInvalid: 'Last name contains invalid characters. Use letters only.',
    middleNameInvalid: 'Middle name contains invalid characters. Use letters only.',
    yearRequired: 'Birth year is required.',
    dateIncomplete: 'Please provide a complete birth date (day, month, and year).',
    monthRange: 'Month must be between 1 and 12.',
    daysInMonth: 'That month only has {{days}} days.',
    futureDate: 'Birth date cannot be in the future.',
    unrealisticYear: 'Please enter a realistic birth year.'
  },

  errors: {
    pdfFailed: 'Sorry, PDF generation failed. You can still use Print → Save as PDF from your browser.'
  },

  report: {
    heading: 'Your Numerology Report',
    disclaimerLabel: 'Disclaimer:',
    disclaimerText: 'NumeroLume is provided for educational and entertainment purposes only. Numerology is not a scientifically validated practice. This report should not replace professional medical, legal, financial, or psychological advice, nor be used as the sole basis for major life decisions.',
    whatIs: 'What is {{title}}?',
    showSteps: 'Show calculation steps',
    masterNumber: 'Master Number',
    masterNumberTitle: 'Master numbers carry amplified spiritual significance and are not reduced further.',
    karmicDebtBadge: 'Karmic Debt {{number}}',
    fullReportFor: 'Full report for <strong>{{name}}</strong> — born {{day}}/{{month}}/{{year}} (age {{age}})'
  },

  charts: {
    radarAria: 'Radar chart of core number balance',
    wheelAria: 'Numerology wheel of letter distribution',
    cyclesAria: 'Line chart of personal year life cycle',
    energyAria: 'Bar chart of plane of expression energy distribution',
    coreBalance: 'Core Number Balance',
    wheelTitle: 'Numerology Wheel — Letter Value Distribution',
    personalYear: 'Personal Year',
    cyclesTitle: 'Personal Year Life Cycle',
    energyDistribution: 'Energy Distribution',
    energyTitle: 'Plane of Expression — Energy Distribution'
  },

  meaning: {
    positiveTraits: 'Positive traits',
    growthAreas: 'Growth areas',
    suitableCareers: 'Suitable careers',
    strengths: 'Strengths',
    relationships: 'Relationships:',
    finance: 'Finance:',
    health: 'Health:',
    lifeLessons: 'Life lessons:',
    compatibleNumbers: 'Compatible numbers:',
    luckyColors: 'Lucky colors:',
    luckyDays: 'Lucky days:',
    luckyNumbers: 'Lucky numbers:',
    suggestedImprovement: 'Suggested improvement:'
  },

  cards: {
    lifePath: { title: '1. Life Path Number', description: 'The sum of your full birth date — the single most important number, describing your core life journey and purpose.' },
    destiny: { title: '2. Destiny / Expression Number', description: 'Derived from every letter in your full birth name — reveals your natural talents and the path to fulfilling them.' },
    soulUrge: { title: '3. Soul Urge (Heart\'s Desire) Number', description: 'Calculated from the vowels in your name — reflects your inner motivations and true desires.' },
    personality: { title: '4. Personality Number', description: 'Calculated from the consonants in your name — represents the impression you make on others.' },
    birthday: { title: '5. Birthday Number', description: 'The day of the month you were born, reduced — highlights a special talent you bring to your Life Path.' },
    maturity: { title: '6. Maturity Number', description: 'Life Path + Destiny, reduced — describes the person you grow into during the second half of life.' },
    balance: { title: '7. Balance Number', description: 'The initials of each part of your name, reduced — indicates how you regain emotional balance during hardship.' },
    hiddenPassion: { title: '8. Hidden Passion Number', description: 'The most frequently repeated number in your full name — an untapped talent you naturally excel at.' },
    challenges: { title: '11. Challenge Numbers', description: 'Four numbers derived from your birth date that represent obstacles to master during specific life stages.' },
    pinnacles: { title: '12. Pinnacle Numbers', description: 'Four major cycles across your lifetime, each with its own governing number and lesson.' },
    personalYear: { title: '13. Personal Year Number', description: 'Your personal theme for the current calendar year, cycling from 1 to 9.' },
    personalMonth: { title: '14. Personal Month Number', description: 'A finer-grained theme layered on top of your Personal Year, for the current month.' },
    personalDay: { title: '15. Personal Day Number', description: 'The energetic theme of today specifically, based on your Personal Month.' },
    attitude: { title: '16. Attitude Number', description: 'Birth month + birth day, reduced — reflects the instinctive first impression / attitude others perceive in you.' },
    rational: { title: '17. Rational Thought Number', description: 'A reflection of how logically vs. intuitively you tend to process decisions, based on your birth day.' },
    subconscious: { title: '18. Subconscious Self Number', description: 'Derived from how many Karmic Lesson numbers are missing from your name — reflects instinctive confidence under pressure.' },
    cornerstone: { title: '19. Cornerstone', description: 'The first letter of your first name, converted to a number — shows your natural approach to new beginnings.' },
    capstone: { title: '20. Capstone', description: 'The last letter of your last name, converted to a number — shows how you tend to complete tasks and cycles.' },
    firstVowel: { title: '21. First Vowel Number', description: 'The value of the first vowel in your name — offers a secondary layer of insight into your inner self.' },
    firstConsonant: { title: '22. First Consonant Number', description: 'The value of the first consonant in your name — a secondary layer of insight into first impressions.' },
    essence: { title: '27. Essence Number', description: 'Your Destiny Number blended with your current age — shows the spiritual theme active in your life right now.' }
  },

  karmic: {
    title: 'Karmic Lessons & Karmic Debt Numbers',
    description: 'Karmic Lessons reveal number-energies missing from your name — skills your soul is here to develop. Karmic Debt numbers (13, 14, 16, 19) point to lessons carried over from past-life patterns.',
    missingLabel: 'Missing numbers (Karmic Lessons):',
    noneMissing: 'None — all energies 1-9 are present in your name.',
    foundIn: '{{number}} (found in {{label}})',
    lessonsLabel: 'Lessons:',
    noDebts: 'No karmic debt numbers (13, 14, 16, 19) were detected in your core calculations.'
  },

  advanced: {
    title: 'Advanced Insights',
    bridgeNumbers: 'Bridge Numbers',
    planeOfExpression: 'Plane of Expression',
    dominantPlane: 'Dominant plane: <strong>{{plane}}</strong>',
    lifeCycles: 'Life Cycles',
    universalToday: 'Universal Vibrations (today)',
    universalValues: 'Universal Year: <strong>{{year}}</strong>, Universal Month: <strong>{{month}}</strong>, Universal Day: <strong>{{day}}</strong>'
  },

  planes: { Physical: 'Physical', Mental: 'Mental', Emotional: 'Emotional', Intuitive: 'Intuitive' },

  timeline: {
    title: 'Personal Timeline',
    description: 'Your Personal Year cycles through numbers 1–9, shaping the theme of each year and month of your life.',
    currentCycle: 'Current cycle: Personal Year {{year}}, Personal Month {{month}}, Personal Day {{day}}',
    upcomingYears: 'Upcoming Personal Years'
  },

  pyramid: {
    title: 'Triangle of Life — Pinnacles & Challenges',
    groupAria: 'Numerology Triangle of Life showing Pinnacles and Challenges',
    pinnacle: 'Pinnacle {{n}}',
    challenge: 'Challenge {{n}}',
    pinnacleAria: 'Pinnacle {{n}}: number {{value}}, ages {{ages}}',
    challengeAria: 'Challenge {{n}}: number {{value}}',
    pinnacleTooltip: 'Pinnacle {{n}} — Number {{value}}',
    agesTooltip: 'Ages: {{ages}}',
    challengeTooltip: 'Challenge {{n}} — Number {{value}}',
    birth: 'Birth'
  },

  /** Short number names reused by the summary grid, charts, karmic-debt sources and Excel export */
  numbers: {
    lifePath: 'Life Path',
    destiny: 'Destiny',
    destinyExpression: 'Destiny / Expression',
    soulUrge: 'Soul Urge',
    personality: 'Personality',
    birthday: 'Birthday',
    maturity: 'Maturity',
    balance: 'Balance',
    hiddenPassion: 'Hidden Passion',
    personalYear: 'Personal Year',
    personalMonth: 'Personal Month',
    personalDay: 'Personal Day',
    attitude: 'Attitude',
    rationalThought: 'Rational Thought',
    subconsciousSelf: 'Subconscious Self',
    cornerstone: 'Cornerstone',
    capstone: 'Capstone',
    firstVowel: 'First Vowel',
    firstConsonant: 'First Consonant',
    essence: 'Essence',
    universalYear: 'Universal Year',
    universalMonth: 'Universal Month',
    universalDay: 'Universal Day',
    challengeNumbers: 'Challenge Numbers',
    pinnacleNumbers: 'Pinnacle Numbers',
    lifeCycles: 'Life Cycles'
  },

  excel: {
    sheetSummary: 'Summary',
    sheetCalculations: 'Calculations',
    sheetInterpretation: 'Interpretation',
    sheetTimeline: 'Timeline',
    sheetCompatibility: 'Compatibility',
    reportSummary: 'Numerology Report Summary',
    name: 'Name',
    birthDate: 'Birth Date',
    currentAge: 'Current Age',
    number: 'Number',
    value: 'Value',
    calculationSteps: 'Calculation Steps',
    title: 'Title',
    positiveTraits: 'Positive Traits',
    growthAreas: 'Growth Areas',
    careers: 'Careers',
    luckyNumbers: 'Lucky Numbers',
    year: 'Year',
    personalYearNumber: 'Personal Year Number',
    yourNumber: 'Your Number',
    mostCompatible: 'Most Compatible Numbers'
  },

  help: {
    heading: 'Help & FAQ',
    q1: 'What is numerology?',
    a1: 'Numerology is the study of the symbolic meaning of numbers and their supposed influence on human life, based on your birth date and the letters of your name. This app uses the <strong>Pythagorean system</strong>, the most widely used method in the Western world, which assigns each letter of the alphabet a number from 1–9.',
    q2: 'How are the calculations done?',
    a2: 'Every number is built by summing digits or letter-values and reducing the result to a single digit (1–9) — unless a <strong>Master Number</strong> (11, 22, 33, 44) appears, which is preserved for its amplified significance. Every calculation in your report includes a full step-by-step breakdown so you can verify the math yourself.',
    q3: 'What information should I enter?',
    a3: 'Use your full <strong>birth name</strong> exactly as it appeared on your birth certificate — not a nickname or married name — for the most traditionally accurate reading. Enter your birth date exactly as recorded, including the correct year.',
    q4: 'What are Master Numbers?',
    a4: '11, 22, 33, and 44 are considered "Master Numbers" carrying heightened potential and challenge. They are not reduced further during calculation (e.g. 29 → 2+9 = 11 stays at 11, not reduced to 2).',
    q5: 'What are Karmic Debt Numbers?',
    a5: '13, 14, 16, and 19 are considered Karmic Debt numbers. When one of these appears as the very first total in a calculation (before reducing), it points to a lesson carried over from a past pattern that this lifetime is here to resolve.',
    q6: 'Is my data private?',
    a6: 'Yes. This entire application runs client-side in your browser. Your name and birth date are never transmitted to any server — the only storage used is your browser\'s local storage, purely so you can revisit your last report.'
  },

  footer: {
    builtWith: 'NumeroLume — built with vanilla HTML, CSS & JavaScript. Open source under the MIT License.',
    disclaimer: 'For educational and entertainment purposes only.'
  }
});
