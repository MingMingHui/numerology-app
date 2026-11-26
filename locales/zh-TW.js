/** 繁體中文 (Traditional Chinese) */
I18n.register('zh-TW', {
  meta: { name: '繁體中文', htmlLang: 'zh-TW' },

  page: {
    title: 'NumeroLume — 探索你的個人生命靈數檔案',
    description: '免費、私密的數字命理計算器。探索你的生命靈數、命運數、靈魂渴望數以及 25 個以上的其他數字，附完整計算過程、圖表和可下載的報告。'
  },

  common: {
    skipToContent: '跳至主要內容',
    optional: '（選填）'
  },

  nav: {
    primary: '主導覽',
    toggleMenu: '展開/收合導覽選單',
    calculator: '計算器',
    report: '報告',
    help: '說明與常見問題',
    themeToggleLabel: '切換淺色與深色主題',
    themeToggleTitle: '切換淺色/深色主題',
    language: '語言'
  },

  hero: {
    eyebrow: '畢達哥拉斯數字命理 · 本機執行 · 隱私安全',
    titleLine1: '探索你的個人',
    titleAccent: '生命靈數檔案',
    sub: '輸入你的姓名和出生日期，即可揭示你的生命靈數、命運數、靈魂渴望數以及二十五個以上的其他數字——每個數字都附有完整的計算過程、淺顯易懂的解讀和精美的視覺化報告。所有內容都在你的瀏覽器中執行，不會上傳任何資料。',
    cta: '開始你的解讀 ↓'
  },

  form: {
    heading: '你的資料',
    lede: '所有計算都會在你的裝置上即時完成。除了瀏覽器本身的本機儲存空間（僅用於讓你重新查看上一次的結果）之外，不會儲存或傳送任何資料。',
    firstName: '名（英文）',
    middleName: '中間名（英文）',
    lastName: '姓（英文）',
    birthDate: '完整出生日期',
    day: '日',
    month: '月',
    year: '年',
    yearPlaceholder: '例如 1990',
    gender: '性別',
    genderNone: '不願透露',
    genderFemale: '女',
    genderMale: '男',
    genderNonbinary: '非二元性別',
    calculate: '計算我的數字',
    reset: '重設',
    downloadExcel: '⬇ 下載 Excel',
    downloadPdf: '⬇ 下載 PDF',
    print: '🖨 列印報告',
    generatingPdf: '正在產生 PDF…'
  },

  months: {
    1: '一月', 2: '二月', 3: '三月', 4: '四月', 5: '五月', 6: '六月',
    7: '七月', 8: '八月', 9: '九月', 10: '十月', 11: '十一月', 12: '十二月'
  },
  monthsShort: {
    1: '1月', 2: '2月', 3: '3月', 4: '4月', 5: '5月', 6: '6月',
    7: '7月', 8: '8月', 9: '9月', 10: '10月', 11: '11月', 12: '12月'
  },

  validation: {
    heading: '請先修正以下問題再繼續：',
    firstNameRequired: '請填寫名。',
    firstNameInvalid: '名包含無效字元，請僅使用英文字母。',
    lastNameRequired: '請填寫姓。',
    lastNameInvalid: '姓包含無效字元，請僅使用英文字母。',
    middleNameInvalid: '中間名包含無效字元，請僅使用英文字母。',
    yearRequired: '請填寫出生年份。',
    dateIncomplete: '請提供完整的出生日期（日、月和年）。',
    monthRange: '月份必須介於 1 到 12 之間。',
    daysInMonth: '該月份只有 {{days}} 天。',
    futureDate: '出生日期不能晚於今天。',
    unrealisticYear: '請輸入合理的出生年份。'
  },

  errors: {
    pdfFailed: '抱歉，PDF 產生失敗。你仍可使用瀏覽器的「列印 → 另存為 PDF」功能。'
  },

  report: {
    heading: '你的數字命理報告',
    disclaimerLabel: '免責聲明：',
    disclaimerText: 'NumeroLume 僅供教育和娛樂用途。數字命理並非經過科學驗證的方法。本報告不能取代專業的醫療、法律、財務或心理建議，也不應作為重大人生決定的唯一依據。',
    whatIs: '什麼是{{title}}？',
    showSteps: '顯示計算步驟',
    masterNumber: '大師數',
    masterNumberTitle: '大師數具有更強的靈性意義，不會再被繼續化簡。',
    karmicDebtBadge: '業力債務數 {{number}}',
    fullReportFor: '<strong>{{name}}</strong> 的完整報告 —— 出生於 {{year}}年{{month}}月{{day}}日（{{age}} 歲）'
  },

  charts: {
    radarAria: '核心數字平衡雷達圖',
    wheelAria: '字母分布數字命理輪盤',
    cyclesAria: '個人流年生命週期折線圖',
    energyAria: '表達層面能量分布長條圖',
    coreBalance: '核心數字平衡',
    wheelTitle: '數字命理輪盤 —— 字母數值分布',
    personalYear: '個人流年',
    cyclesTitle: '個人流年生命週期',
    energyDistribution: '能量分布',
    energyTitle: '表達層面 —— 能量分布'
  },

  meaning: {
    positiveTraits: '正面特質',
    growthAreas: '成長課題',
    suitableCareers: '適合的職業',
    strengths: '優勢',
    relationships: '感情關係：',
    finance: '財務：',
    health: '健康：',
    lifeLessons: '人生課題：',
    compatibleNumbers: '相合數字：',
    luckyColors: '幸運色：',
    luckyDays: '幸運日：',
    luckyNumbers: '幸運數字：',
    suggestedImprovement: '改善建議：'
  },

  cards: {
    lifePath: { title: '1. 生命靈數', description: '由完整出生日期相加得出——最重要的數字，描述你人生的核心旅程與使命。' },
    destiny: { title: '2. 命運數 / 表達數', description: '由出生全名中的每個字母計算得出——揭示你的天賦以及實現天賦的道路。' },
    soulUrge: { title: '3. 靈魂渴望數（內心渴望數）', description: '由姓名中的母音計算得出——反映你內在的動力與真正的渴望。' },
    personality: { title: '4. 人格數', description: '由姓名中的子音計算得出——代表你給他人留下的印象。' },
    birthday: { title: '5. 生日數', description: '你出生當天的日期化簡後得出——突顯你為生命靈數帶來的一項特殊天賦。' },
    maturity: { title: '6. 成熟數', description: '生命靈數 + 命運數，化簡後得出——描述你在人生後半段逐漸成長為怎樣的人。' },
    balance: { title: '7. 平衡數', description: '姓名各部分的首字母相加化簡後得出——顯示你在困境中如何重新找回情緒平衡。' },
    hiddenPassion: { title: '8. 隱藏熱情數', description: '全名中出現次數最多的數字——一項你天生擅長卻尚未開發的才能。' },
    challenges: { title: '11. 挑戰數', description: '由出生日期推導出的四個數字，代表你在特定人生階段需要克服的障礙。' },
    pinnacles: { title: '12. 巔峰數', description: '貫穿一生的四個主要週期，每個週期都有其主導數字與課題。' },
    personalYear: { title: '13. 個人流年數', description: '你在目前西曆年份的個人主題，在 1 到 9 之間循環。' },
    personalMonth: { title: '14. 個人流月數', description: '疊加在個人流年之上、針對當前月份的更細緻主題。' },
    personalDay: { title: '15. 個人流日數', description: '根據個人流月得出的、專屬於今天的能量主題。' },
    attitude: { title: '16. 態度數', description: '出生月份 + 出生日期，化簡後得出——反映他人對你的第一印象與本能態度。' },
    rational: { title: '17. 理性思維數', description: '根據你的出生日期，反映你在做決定時偏向邏輯還是直覺。' },
    subconscious: { title: '18. 潛意識自我數', description: '由姓名中缺少的業力課題數字數量得出——反映你在壓力下的本能自信。' },
    cornerstone: { title: '19. 基石數', description: '名的第一個字母轉換成的數字——顯示你面對新開始時的自然方式。' },
    capstone: { title: '20. 頂石數', description: '姓的最後一個字母轉換成的數字——顯示你通常如何完成任務與週期。' },
    firstVowel: { title: '21. 首母音數', description: '姓名中第一個母音的數值——為了解你的內在自我提供另一層洞見。' },
    firstConsonant: { title: '22. 首子音數', description: '姓名中第一個子音的數值——為了解第一印象提供另一層洞見。' },
    essence: { title: '27. 本質數', description: '命運數與你目前年齡的結合——顯示你此刻人生中活躍的靈性主題。' }
  },

  karmic: {
    title: '業力課題與業力債務數',
    description: '業力課題揭示你姓名中缺少的數字能量——這是你的靈魂此生需要培養的能力。業力債務數（13、14、16、19）指向從前世模式中延續下來的課題。',
    missingLabel: '缺少的數字（業力課題）：',
    noneMissing: '無——1 到 9 的所有能量都存在於你的姓名中。',
    foundIn: '{{number}}（出現在{{label}}中）',
    lessonsLabel: '課題：',
    noDebts: '在你的核心計算中未發現業力債務數（13、14、16、19）。'
  },

  advanced: {
    title: '進階洞察',
    bridgeNumbers: '橋樑數',
    planeOfExpression: '表達層面',
    dominantPlane: '主導層面：<strong>{{plane}}</strong>',
    lifeCycles: '人生週期',
    universalToday: '宇宙振動（今天）',
    universalValues: '宇宙年數：<strong>{{year}}</strong>，宇宙月數：<strong>{{month}}</strong>，宇宙日數：<strong>{{day}}</strong>'
  },

  planes: { Physical: '身體', Mental: '心智', Emotional: '情感', Intuitive: '直覺' },

  timeline: {
    title: '個人時間軸',
    description: '你的個人流年在數字 1–9 之間循環，形塑你人生中每一年、每一個月的主題。',
    currentCycle: '目前週期：個人流年 {{year}}，個人流月 {{month}}，個人流日 {{day}}',
    upcomingYears: '未來的個人流年'
  },

  pyramid: {
    title: '生命三角 —— 巔峰數與挑戰數',
    groupAria: '顯示巔峰數與挑戰數的數字命理生命三角',
    pinnacle: '巔峰 {{n}}',
    challenge: '挑戰 {{n}}',
    pinnacleAria: '巔峰 {{n}}：數字 {{value}}，年齡 {{ages}}',
    challengeAria: '挑戰 {{n}}：數字 {{value}}',
    pinnacleTooltip: '巔峰 {{n}} —— 數字 {{value}}',
    agesTooltip: '年齡：{{ages}}',
    challengeTooltip: '挑戰 {{n}} —— 數字 {{value}}',
    birth: '出生'
  },

  numbers: {
    lifePath: '生命靈數',
    destiny: '命運數',
    destinyExpression: '命運數 / 表達數',
    soulUrge: '靈魂渴望數',
    personality: '人格數',
    birthday: '生日數',
    maturity: '成熟數',
    balance: '平衡數',
    hiddenPassion: '隱藏熱情數',
    personalYear: '個人流年',
    personalMonth: '個人流月',
    personalDay: '個人流日',
    attitude: '態度數',
    rationalThought: '理性思維數',
    subconsciousSelf: '潛意識自我數',
    cornerstone: '基石數',
    capstone: '頂石數',
    firstVowel: '首母音數',
    firstConsonant: '首子音數',
    essence: '本質數',
    universalYear: '宇宙年數',
    universalMonth: '宇宙月數',
    universalDay: '宇宙日數',
    challengeNumbers: '挑戰數',
    pinnacleNumbers: '巔峰數',
    lifeCycles: '人生週期'
  },

  excel: {
    sheetSummary: '摘要',
    sheetCalculations: '計算過程',
    sheetInterpretation: '解讀',
    sheetTimeline: '時間軸',
    sheetCompatibility: '相合度',
    reportSummary: '數字命理報告摘要',
    name: '姓名',
    birthDate: '出生日期',
    currentAge: '目前年齡',
    number: '數字',
    value: '數值',
    calculationSteps: '計算步驟',
    title: '稱號',
    positiveTraits: '正面特質',
    growthAreas: '成長課題',
    careers: '職業',
    luckyNumbers: '幸運數字',
    year: '年份',
    personalYearNumber: '個人流年數',
    yourNumber: '你的數字',
    mostCompatible: '最相合的數字'
  },

  help: {
    heading: '說明與常見問題',
    q1: '什麼是數字命理？',
    a1: '數字命理是研究數字的象徵意義及其被認為對人生產生影響的學問，依據是你的出生日期和姓名中的字母。本應用程式採用<strong>畢達哥拉斯體系</strong>——西方世界使用最廣泛的方法，它為字母表中的每個字母分配一個 1–9 的數字。',
    q2: '計算是如何進行的？',
    a2: '每個數字都是透過將各位數字或字母數值相加，再把結果化簡為個位數（1–9）得出的——除非出現<strong>大師數</strong>（11、22、33、44），大師數因其更強的意義而會被保留。報告中的每項計算都附有完整的逐步過程，方便你親自核對。',
    q3: '我應該輸入哪些資訊？',
    a3: '請使用出生證明上登記的完整<strong>出生姓名</strong>（英文/拼音）——而不是暱稱或婚後姓名——以獲得最符合傳統的解讀。請依照紀錄準確輸入你的出生日期，包括正確的年份。',
    q4: '什麼是大師數？',
    a4: '11、22、33 和 44 被視為「大師數」，蘊含更大的潛能與挑戰。它們在計算中不會被繼續化簡（例如 29 → 2+9 = 11，保持為 11，而不化簡為 2）。',
    q5: '什麼是業力債務數？',
    a5: '13、14、16 和 19 被視為業力債務數。當其中之一作為計算中的第一個總和（化簡之前）出現時，它指向一個從過去模式中延續下來、需要在此生解決的課題。',
    q6: '我的資料安全嗎？',
    a6: '是的。整個應用程式完全在你的瀏覽器中本機執行。你的姓名和出生日期絕不會被傳送到任何伺服器——唯一用到的儲存空間是瀏覽器的本機儲存空間，僅用於讓你重新查看上一次的報告。'
  },

  footer: {
    builtWith: 'NumeroLume —— 使用原生 HTML、CSS 與 JavaScript 建置。以 MIT 授權條款開放原始碼。',
    disclaimer: '僅供教育和娛樂用途。'
  },

  /* ---------- Interpretation content (overlays numerology.js NUMBER_MEANINGS) ---------- */

  weekdays: { Sunday: '星期日', Monday: '星期一', Tuesday: '星期二', Wednesday: '星期三', Thursday: '星期四', Friday: '星期五', Saturday: '星期六' },

  colors: {
    Red: '紅色', Gold: '金色', Silver: '銀色', White: '白色', Cream: '奶油色', Yellow: '黃色',
    Purple: '紫色', Blue: '藍色', Green: '綠色', Turquoise: '青綠色', Pink: '粉紅色',
    Violet: '紫羅蘭色', Grey: '灰色', 'Sea green': '海綠色', Black: '黑色',
    'Dark blue': '深藍色', Crimson: '深紅色', 'Deep blue': '藏青色', 'Earth tones': '大地色',
    'Pastel blue': '粉藍色', Rose: '玫瑰色', 'Forest green': '森林綠'
  },

  karmicDebt: {
    13: { theme: '前世的懶惰；此生需要自律、勤奮和堅持到底，才能憑真本事獲得成功。', lessons: ['持之以恆', '自律', '不走捷徑'] },
    14: { theme: '前世濫用自由；此生將學習節制、適應力以及負責任地運用自由。', lessons: ['節制', '適應力', '避免放縱'] },
    16: { theme: '與自我膨脹和背棄信任相關的業力債務；常帶來突如其來的動盪，從而重建謙卑與靈性覺知。', lessons: ['謙卑', '放下自我', '在變化中實現靈性成長'] },
    19: { theme: '前世濫用權力或獨立；此生要學習相互依存，並認識到一味自立的侷限。', lessons: ['相互依存', '學會求助', '在獨立與合作之間取得平衡'] }
  },

  meanings: {
    1: {
      title: '領導者',
      positive: ['自信', '有創意', '堅定', '獨立自主', '勇敢'],
      negative: ['自負', '專橫', '固執', '急躁', '自私'],
      career: ['創業家', '高階主管', '發明家', '總監', '自由工作者'],
      relationships: '需要尊重自己獨立性的伴侶；可能不擅長妥協，但一旦投入便非常忠誠。',
      finance: '憑藉主動性帶來強烈的賺錢動力；有為面子或新事業過度消費的風險。',
      health: '容易因過度工作而壓力大、頭痛；適合從事有競爭性的體育運動。',
      lifeLessons: '學會合作與傾聽，同時不失去自我個性。',
      strengths: ['領導力', '主動性', '創造力'],
      improvements: '多練習耐心，多授權他人；為別人的想法留出空間。'
    },
    2: {
      title: '外交家',
      positive: ['善於協調', '體貼', '有耐心', '樂於支持他人', '直覺敏銳'],
      negative: ['過於敏感', '優柔寡斷', '過度依賴', '膽怯'],
      career: ['諮商師', '調解員', '人資專員', '外交官', '教師'],
      relationships: '全心投入的伴侶，在情感連結與和諧中茁壯成長。',
      finance: '謹慎的儲蓄者；更適合共同理財，而不是獨自投機。',
      health: '神經系統敏感；適合瑜伽、冥想等讓人平靜的日常練習。',
      lifeLessons: '建立自信，並設立健康的界線。',
      strengths: ['同理心', '合作', '圓融得體'],
      improvements: '勇敢表達自己的需求，而不是一味遷就他人。'
    },
    3: {
      title: '溝通者',
      positive: ['有魅力', '有藝術氣質', '樂觀', '機智', '善於交際'],
      negative: ['注意力分散', '膚淺', '情緒化', '愛誇大'],
      career: ['藝術家', '作家', '表演者', '行銷人員', '演說家'],
      relationships: '風趣而深情，需要一位喜歡玩樂、樂於坦誠交流的伴侶。',
      finance: '能憑創意賺得不錯，但花錢容易衝動。',
      health: '活力充沛；需留意喉嚨、神經及情緒方面的壓力。',
      lifeLessons: '學會自律，把創意堅持落實到底。',
      strengths: ['創造力', '溝通能力', '樂觀'],
      improvements: '把分散的精力集中在一次只做一個專案上。'
    },
    4: {
      title: '建設者',
      positive: ['有條理', '勤奮', '忠誠', '有方法', '誠實'],
      negative: ['死板', '固執', '過於謹慎', '工作狂'],
      career: ['工程師', '會計師', '專案經理', '建築師'],
      relationships: '可靠而穩重；更多透過持續的行動而非言語來表達愛。',
      finance: '出色的長期規劃者；天生節儉，重視安全感。',
      health: '體質結實；有因過勞而緊繃的風險，規律運動對其有益。',
      lifeLessons: '學會接受變通，讓有序的生活多一些隨性。',
      strengths: ['自律', '可靠', '務實'],
      improvements: '給隨性留出空間，信任過程，不要過度掌控。'
    },
    5: {
      title: '自由靈魂',
      positive: ['適應力強', '富有冒險精神', '進取', '精力充沛', '好奇'],
      negative: ['躁動不安', '衝動', '反覆無常', '不負責任'],
      career: ['業務銷售', '旅遊業', '記者', '顧問'],
      relationships: '渴望自由與變化；需要一位不會因其獨立而感到威脅的伴侶。',
      finance: '收入時多時少；需要自律，避免為新體驗衝動消費。',
      health: '精力旺盛；容易神經緊張，需要規律的活動和多樣的變化。',
      lifeLessons: '在自由與承諾之間找到平衡。',
      strengths: ['適應力', '好奇心', '魅力'],
      improvements: '下定決心把重要專案做完，而不是總追逐下一件新鮮事。'
    },
    6: {
      title: '守護者',
      positive: ['富有同情心', '有責任感', '善於照顧人', '慷慨', '平衡'],
      negative: ['過度犧牲自己', '控制欲強', '愛操心', '愛干涉'],
      career: ['醫療保健', '教育', '心理諮商', '餐旅服務業'],
      relationships: '全心投入家庭與家人；有時付出過多而犧牲了自己。',
      finance: '為所愛之人花錢很大方；也需要為自己的需求做好預算。',
      health: '容易因照顧他人而有壓力；自我照顧的習慣對其有益。',
      lifeLessons: '學會照顧他人而不迷失自己。',
      strengths: ['同情心', '責任感', '忠誠'],
      improvements: '設立界線，為自己的需求留出空間，而不只顧及他人。'
    },
    7: {
      title: '探索者',
      positive: ['善於分析', '睿智', '有靈性', '洞察力強', '善於反思'],
      negative: ['冷淡疏離', '多疑', '神秘', '想太多'],
      career: ['研究員', '科學家', '分析師', '靈性導師'],
      relationships: '需要獨處來恢復能量；一旦建立信任便非常忠誠。',
      finance: '偏好穩定而非投機；擅長以研究為基礎的長期投資。',
      health: '容易精神疲勞；安靜的反思、親近自然和充足的睡眠對其有益。',
      lifeLessons: '學會信任他人，敞開心扉表達情感。',
      strengths: ['洞察力', '專注', '智慧'],
      improvements: '坦誠分享想法和感受，而不是退縮到孤立之中。'
    },
    8: {
      title: '實力派',
      positive: ['雄心勃勃', '高效率', '自信', '有戰略眼光', '堅韌'],
      negative: ['工作狂', '物質主義', '專橫', '冷酷無情'],
      career: ['企業主', '金融', '房地產', '高階主管'],
      relationships: '忠誠的供養者；需要在事業抱負與陪伴時間之間取得平衡。',
      finance: '天生擅長累積財富和管理大規模資源。',
      health: '有因過勞導致壓力相關疾病的風險；需要定期休息。',
      lifeLessons: '在物質追求與同情心、道德之間取得平衡。',
      strengths: ['抱負', '組織能力', '戰略思維'],
      improvements: '記住，人的價值不只用成就或財富來衡量。'
    },
    9: {
      title: '人道主義者',
      positive: ['富有同情心', '慷慨', '睿智', '理想主義', '無私'],
      negative: ['自我犧牲', '情緒化', '冷淡疏離', '不切實際'],
      career: ['非營利工作', '藝術', '療癒相關職業', '社會運動'],
      relationships: '在愛中慷慨付出，但須避免因滿足他人需要而失去自我。',
      finance: '對公益事業和他人慷慨；需要建立規劃來累積個人儲蓄。',
      health: '共情的敏感可能導致情緒倦怠；需要界線和休息。',
      lifeLessons: '學會優雅地放手，在服務中不犧牲自己。',
      strengths: ['同情心', '遠見', '慷慨'],
      improvements: '練習優雅地放下人和事，而不是過度執著。'
    },
    11: {
      title: '直覺啟迪者（大師數）',
      positive: ['有遠見', '鼓舞人心', '直覺敏銳', '理想主義', '有魅力'],
      negative: ['焦慮', '不切實際', '神經緊繃', '自我懷疑'],
      career: ['靈性導師', '諮商師', '創新者', '演說家'],
      relationships: '直覺極強的伴侶，能感知他人的需要；情感可能非常強烈。',
      finance: '靈感能夠帶來收入，但需要腳踏實地並確實執行。',
      health: '神經系統高度敏感；需要接地練習和充足的休息。',
      lifeLessons: '將遠見卓識落實為切實可行的行動。',
      strengths: ['直覺', '啟發力', '遠見'],
      improvements: '用具體計畫和日常實踐來支撐宏大構想，而不只依靠靈感。'
    },
    22: {
      title: '大師建造者（大師數）',
      positive: ['有遠見', '務實', '自律', '有影響力', '雄心勃勃'],
      negative: ['不堪負荷', '專橫', '完美主義', '壓力大'],
      career: ['大型企業創業家', '建築師', '政治家', '工程師'],
      relationships: '專一且有保護欲；可能需要放慢腳步來經營親密關係。',
      finance: '能夠憑藉自律的遠見建立持久的財富與機構。',
      health: '對自我期望過高可能導致倦怠；需要平衡與休息。',
      lifeLessons: '把宏大的願景轉化為造福大眾、務實而持久的結構。',
      strengths: ['遠見', '自律', '領導力'],
      improvements: '以務實的節奏推進遠大目標，學會授權，而不是獨自承擔一切。'
    },
    33: {
      title: '大師導師（大師數）',
      positive: ['富有同情心', '無私', '具療癒力', '睿智', '全心奉獻'],
      negative: ['過度犧牲自己', '殉道者心態', '負擔過重', '焦慮'],
      career: ['療癒師', '教師', '人道主義領袖', '諮商師'],
      relationships: '極其願意付出的伴侶；須謹防在服務他人時迷失自我。',
      finance: '當財務服務於更遠大的使命而非僅為個人利益時表現最好。',
      health: '照顧他人情緒可能導致倦怠；需要堅定的界線與自我照顧。',
      lifeLessons: '在服務人類的同時，也尊重自己的需要與極限。',
      strengths: ['同情心', '療癒的存在感', '智慧'],
      improvements: '練習像付出一樣坦然接受；守護好自己的能量儲備。'
    },
    44: {
      title: '大師療癒者（大師數）',
      positive: ['腳踏實地', '堅韌', '自律', '具變革力', '有保護欲'],
      negative: ['死板', '過度勞累', '控制欲強', '固執'],
      career: ['系統建構者', '療癒師', '財務策略師', '改革者'],
      relationships: '穩重且有保護欲；透過實實在在的安全感與秩序來表達愛。',
      finance: '有很強的潛力建立持久的物質與組織遺產。',
      health: '身體韌性強，但須避免讓身體超出可持續的極限。',
      lifeLessons: '運用自律與秩序，為他人創造持久的正向改變。',
      strengths: ['韌性', '秩序', '變革的力量'],
      improvements: '在不懈的衝勁與休息、變通和授權之間取得平衡。'
    }
  }
});
