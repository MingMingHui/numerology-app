/** 简体中文 (Simplified Chinese) */
I18n.register('zh-CN', {
  meta: { name: '简体中文', htmlLang: 'zh-CN' },

  page: {
    title: 'NumeroLume — 探索你的个人生命灵数档案',
    description: '免费、私密的数字命理计算器。探索你的生命灵数、命运数、灵魂渴望数以及 25 个以上的其他数字，附完整计算过程、图表和可下载的报告。'
  },

  common: {
    skipToContent: '跳至主要内容',
    optional: '（选填）'
  },

  nav: {
    primary: '主导航',
    toggleMenu: '展开/收起导航菜单',
    calculator: '计算器',
    report: '报告',
    help: '帮助与常见问题',
    themeToggleLabel: '切换浅色与深色主题',
    themeToggleTitle: '切换浅色/深色主题',
    language: '语言'
  },

  hero: {
    eyebrow: '毕达哥拉斯数字命理 · 本地运行 · 隐私安全',
    titleLine1: '探索你的个人',
    titleAccent: '生命灵数档案',
    sub: '输入你的姓名和出生日期，即可揭示你的生命灵数、命运数、灵魂渴望数以及二十五个以上的其他数字——每个数字都附有完整的计算过程、通俗易懂的解读和精美的可视化报告。所有内容都在你的浏览器中运行，不会上传任何数据。',
    cta: '开始你的解读 ↓'
  },

  form: {
    heading: '你的资料',
    lede: '所有计算都会在你的设备上即时完成。除了浏览器自身的本地存储（仅用于让你重新查看上一次的结果）之外，不会保存或发送任何数据。',
    firstName: '名（英文）',
    middleName: '中间名（英文）',
    lastName: '姓（英文）',
    birthDate: '完整出生日期',
    day: '日',
    month: '月',
    year: '年',
    yearPlaceholder: '例如 1990',
    gender: '性别',
    genderNone: '不愿透露',
    genderFemale: '女',
    genderMale: '男',
    genderNonbinary: '非二元性别',
    calculate: '计算我的数字',
    reset: '重置',
    downloadExcel: '⬇ 下载 Excel',
    downloadPdf: '⬇ 下载 PDF',
    print: '🖨 打印报告',
    generatingPdf: '正在生成 PDF…'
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
    heading: '请先修正以下问题再继续：',
    firstNameRequired: '请填写名。',
    firstNameInvalid: '名包含无效字符，请仅使用英文字母。',
    lastNameRequired: '请填写姓。',
    lastNameInvalid: '姓包含无效字符，请仅使用英文字母。',
    middleNameInvalid: '中间名包含无效字符，请仅使用英文字母。',
    yearRequired: '请填写出生年份。',
    dateIncomplete: '请提供完整的出生日期（日、月和年）。',
    monthRange: '月份必须在 1 到 12 之间。',
    daysInMonth: '该月份只有 {{days}} 天。',
    futureDate: '出生日期不能晚于今天。',
    unrealisticYear: '请输入合理的出生年份。'
  },

  errors: {
    pdfFailed: '抱歉，PDF 生成失败。你仍可使用浏览器的“打印 → 另存为 PDF”功能。'
  },

  report: {
    heading: '你的数字命理报告',
    disclaimerLabel: '免责声明：',
    disclaimerText: 'NumeroLume 仅供教育和娱乐用途。数字命理并非经过科学验证的方法。本报告不能替代专业的医疗、法律、财务或心理建议，也不应作为重大人生决定的唯一依据。',
    whatIs: '什么是{{title}}？',
    showSteps: '显示计算步骤',
    masterNumber: '大师数',
    masterNumberTitle: '大师数具有更强的灵性意义，不会再被继续化简。',
    karmicDebtBadge: '业力债务数 {{number}}',
    fullReportFor: '<strong>{{name}}</strong> 的完整报告 —— 出生于 {{year}}年{{month}}月{{day}}日（{{age}} 岁）'
  },

  charts: {
    radarAria: '核心数字平衡雷达图',
    wheelAria: '字母分布数字命理轮盘',
    cyclesAria: '个人流年生命周期折线图',
    energyAria: '表达层面能量分布柱状图',
    coreBalance: '核心数字平衡',
    wheelTitle: '数字命理轮盘 —— 字母数值分布',
    personalYear: '个人流年',
    cyclesTitle: '个人流年生命周期',
    energyDistribution: '能量分布',
    energyTitle: '表达层面 —— 能量分布'
  },

  meaning: {
    positiveTraits: '正面特质',
    growthAreas: '成长课题',
    suitableCareers: '适合的职业',
    strengths: '优势',
    relationships: '感情关系：',
    finance: '财务：',
    health: '健康：',
    lifeLessons: '人生课题：',
    compatibleNumbers: '相合数字：',
    luckyColors: '幸运色：',
    luckyDays: '幸运日：',
    luckyNumbers: '幸运数字：',
    suggestedImprovement: '改善建议：'
  },

  cards: {
    lifePath: { title: '1. 生命灵数', description: '由完整出生日期相加得出——最重要的数字，描述你人生的核心旅程与使命。' },
    destiny: { title: '2. 命运数 / 表达数', description: '由出生全名中的每个字母计算得出——揭示你的天赋以及实现天赋的道路。' },
    soulUrge: { title: '3. 灵魂渴望数（内心渴望数）', description: '由姓名中的元音计算得出——反映你内在的动力与真正的渴望。' },
    personality: { title: '4. 人格数', description: '由姓名中的辅音计算得出——代表你给他人留下的印象。' },
    birthday: { title: '5. 生日数', description: '你出生当天的日期化简后得出——突显你为生命灵数带来的一项特殊天赋。' },
    maturity: { title: '6. 成熟数', description: '生命灵数 + 命运数，化简后得出——描述你在人生后半段逐渐成长为怎样的人。' },
    balance: { title: '7. 平衡数', description: '姓名各部分的首字母相加化简后得出——显示你在困境中如何重新找回情绪平衡。' },
    hiddenPassion: { title: '8. 隐藏热情数', description: '全名中出现次数最多的数字——一项你天生擅长却尚未开发的才能。' },
    challenges: { title: '11. 挑战数', description: '由出生日期推导出的四个数字，代表你在特定人生阶段需要克服的障碍。' },
    pinnacles: { title: '12. 巅峰数', description: '贯穿一生的四个主要周期，每个周期都有其主导数字与课题。' },
    personalYear: { title: '13. 个人流年数', description: '你在当前公历年份的个人主题，在 1 到 9 之间循环。' },
    personalMonth: { title: '14. 个人流月数', description: '叠加在个人流年之上、针对当前月份的更细致主题。' },
    personalDay: { title: '15. 个人流日数', description: '基于个人流月得出的、专属于今天的能量主题。' },
    attitude: { title: '16. 态度数', description: '出生月份 + 出生日期，化简后得出——反映他人对你的第一印象与本能态度。' },
    rational: { title: '17. 理性思维数', description: '基于你的出生日期，反映你在做决定时偏向逻辑还是直觉。' },
    subconscious: { title: '18. 潜意识自我数', description: '由姓名中缺少的业力课题数字数量得出——反映你在压力下的本能自信。' },
    cornerstone: { title: '19. 基石数', description: '名的第一个字母转换成的数字——显示你面对新开始时的自然方式。' },
    capstone: { title: '20. 顶石数', description: '姓的最后一个字母转换成的数字——显示你通常如何完成任务与周期。' },
    firstVowel: { title: '21. 首元音数', description: '姓名中第一个元音的数值——为了解你的内在自我提供另一层洞见。' },
    firstConsonant: { title: '22. 首辅音数', description: '姓名中第一个辅音的数值——为了解第一印象提供另一层洞见。' },
    essence: { title: '27. 本质数', description: '命运数与你当前年龄的结合——显示你此刻人生中活跃的灵性主题。' }
  },

  karmic: {
    title: '业力课题与业力债务数',
    description: '业力课题揭示你姓名中缺少的数字能量——这是你的灵魂此生需要培养的能力。业力债务数（13、14、16、19）指向从前世模式中延续下来的课题。',
    missingLabel: '缺少的数字（业力课题）：',
    noneMissing: '无——1 到 9 的所有能量都存在于你的姓名中。',
    foundIn: '{{number}}（出现在{{label}}中）',
    lessonsLabel: '课题：',
    noDebts: '在你的核心计算中未发现业力债务数（13、14、16、19）。'
  },

  advanced: {
    title: '进阶洞察',
    bridgeNumbers: '桥梁数',
    planeOfExpression: '表达层面',
    dominantPlane: '主导层面：<strong>{{plane}}</strong>',
    lifeCycles: '人生周期',
    universalToday: '宇宙振动（今天）',
    universalValues: '宇宙年数：<strong>{{year}}</strong>，宇宙月数：<strong>{{month}}</strong>，宇宙日数：<strong>{{day}}</strong>'
  },

  planes: { Physical: '身体', Mental: '心智', Emotional: '情感', Intuitive: '直觉' },

  timeline: {
    title: '个人时间轴',
    description: '你的个人流年在数字 1–9 之间循环，塑造你人生中每一年、每一个月的主题。',
    currentCycle: '当前周期：个人流年 {{year}}，个人流月 {{month}}，个人流日 {{day}}',
    upcomingYears: '未来的个人流年'
  },

  pyramid: {
    title: '生命三角 —— 巅峰数与挑战数',
    groupAria: '显示巅峰数与挑战数的数字命理生命三角',
    pinnacle: '巅峰 {{n}}',
    challenge: '挑战 {{n}}',
    pinnacleAria: '巅峰 {{n}}：数字 {{value}}，年龄 {{ages}}',
    challengeAria: '挑战 {{n}}：数字 {{value}}',
    pinnacleTooltip: '巅峰 {{n}} —— 数字 {{value}}',
    agesTooltip: '年龄：{{ages}}',
    challengeTooltip: '挑战 {{n}} —— 数字 {{value}}',
    birth: '出生'
  },

  numbers: {
    lifePath: '生命灵数',
    destiny: '命运数',
    destinyExpression: '命运数 / 表达数',
    soulUrge: '灵魂渴望数',
    personality: '人格数',
    birthday: '生日数',
    maturity: '成熟数',
    balance: '平衡数',
    hiddenPassion: '隐藏热情数',
    personalYear: '个人流年',
    personalMonth: '个人流月',
    personalDay: '个人流日',
    attitude: '态度数',
    rationalThought: '理性思维数',
    subconsciousSelf: '潜意识自我数',
    cornerstone: '基石数',
    capstone: '顶石数',
    firstVowel: '首元音数',
    firstConsonant: '首辅音数',
    essence: '本质数',
    universalYear: '宇宙年数',
    universalMonth: '宇宙月数',
    universalDay: '宇宙日数',
    challengeNumbers: '挑战数',
    pinnacleNumbers: '巅峰数',
    lifeCycles: '人生周期'
  },

  excel: {
    sheetSummary: '摘要',
    sheetCalculations: '计算过程',
    sheetInterpretation: '解读',
    sheetTimeline: '时间轴',
    sheetCompatibility: '相合度',
    reportSummary: '数字命理报告摘要',
    name: '姓名',
    birthDate: '出生日期',
    currentAge: '当前年龄',
    number: '数字',
    value: '数值',
    calculationSteps: '计算步骤',
    title: '称号',
    positiveTraits: '正面特质',
    growthAreas: '成长课题',
    careers: '职业',
    luckyNumbers: '幸运数字',
    year: '年份',
    personalYearNumber: '个人流年数',
    yourNumber: '你的数字',
    mostCompatible: '最相合的数字'
  },

  help: {
    heading: '帮助与常见问题',
    q1: '什么是数字命理？',
    a1: '数字命理是研究数字的象征意义及其被认为对人生产生影响的学问，依据是你的出生日期和姓名中的字母。本应用采用<strong>毕达哥拉斯体系</strong>——西方世界使用最广泛的方法，它为字母表中的每个字母分配一个 1–9 的数字。',
    q2: '计算是如何进行的？',
    a2: '每个数字都是通过将各位数字或字母数值相加，再把结果化简为个位数（1–9）得出的——除非出现<strong>大师数</strong>（11、22、33、44），大师数因其更强的意义而会被保留。报告中的每项计算都附有完整的逐步过程，方便你亲自核对。',
    q3: '我应该输入哪些信息？',
    a3: '请使用出生证明上登记的完整<strong>出生姓名</strong>（英文/拼音）——而不是昵称或婚后姓名——以获得最符合传统的解读。请按照记录准确输入你的出生日期，包括正确的年份。',
    q4: '什么是大师数？',
    a4: '11、22、33 和 44 被视为“大师数”，蕴含更大的潜能与挑战。它们在计算中不会被继续化简（例如 29 → 2+9 = 11，保持为 11，而不化简为 2）。',
    q5: '什么是业力债务数？',
    a5: '13、14、16 和 19 被视为业力债务数。当其中之一作为计算中的第一个总和（化简之前）出现时，它指向一个从过去模式中延续下来、需要在此生解决的课题。',
    q6: '我的数据安全吗？',
    a6: '是的。整个应用完全在你的浏览器中本地运行。你的姓名和出生日期绝不会被传送到任何服务器——唯一用到的存储是浏览器的本地存储，仅用于让你重新查看上一次的报告。'
  },

  footer: {
    builtWith: 'NumeroLume —— 使用原生 HTML、CSS 与 JavaScript 构建。基于 MIT 许可证开源。',
    disclaimer: '仅供教育和娱乐用途。'
  },

  /* ---------- Interpretation content (overlays numerology.js NUMBER_MEANINGS) ---------- */

  weekdays: { Sunday: '星期日', Monday: '星期一', Tuesday: '星期二', Wednesday: '星期三', Thursday: '星期四', Friday: '星期五', Saturday: '星期六' },

  colors: {
    Red: '红色', Gold: '金色', Silver: '银色', White: '白色', Cream: '奶油色', Yellow: '黄色',
    Purple: '紫色', Blue: '蓝色', Green: '绿色', Turquoise: '青绿色', Pink: '粉色',
    Violet: '紫罗兰色', Grey: '灰色', 'Sea green': '海绿色', Black: '黑色',
    'Dark blue': '深蓝色', Crimson: '深红色', 'Deep blue': '藏青色', 'Earth tones': '大地色',
    'Pastel blue': '粉蓝色', Rose: '玫瑰色', 'Forest green': '森林绿'
  },

  karmicDebt: {
    13: { theme: '前世的懒惰；此生需要自律、勤奋和坚持到底，才能凭真本事获得成功。', lessons: ['持之以恒', '自律', '不走捷径'] },
    14: { theme: '前世滥用自由；此生将学习节制、适应力以及负责任地运用自由。', lessons: ['节制', '适应力', '避免放纵'] },
    16: { theme: '与自我膨胀和背弃信任相关的业力债务；常带来突如其来的动荡，从而重建谦卑与灵性觉知。', lessons: ['谦卑', '放下自我', '在变化中实现灵性成长'] },
    19: { theme: '前世滥用权力或独立；此生要学习相互依存，并认识到一味自立的局限。', lessons: ['相互依存', '学会求助', '在独立与合作之间取得平衡'] }
  },

  meanings: {
    1: {
      title: '领导者',
      positive: ['自信', '有创意', '坚定', '独立自主', '勇敢'],
      negative: ['自负', '专横', '固执', '急躁', '自私'],
      career: ['创业者', '高管', '发明家', '总监', '自由职业者'],
      relationships: '需要尊重自己独立性的伴侣；可能不擅长妥协，但一旦投入便非常忠诚。',
      finance: '凭借主动性带来强烈的赚钱动力；有为面子或新事业过度消费的风险。',
      health: '容易因过度工作而压力大、头痛；适合参加有竞争性的体育运动。',
      lifeLessons: '学会合作与倾听，同时不失去自我个性。',
      strengths: ['领导力', '主动性', '创造力'],
      improvements: '多练习耐心，多授权他人；为别人的想法留出空间。'
    },
    2: {
      title: '外交家',
      positive: ['善于协调', '体贴', '有耐心', '乐于支持他人', '直觉敏锐'],
      negative: ['过于敏感', '优柔寡断', '过度依赖', '胆怯'],
      career: ['咨询师', '调解员', '人力资源专员', '外交官', '教师'],
      relationships: '全心投入的伴侣，在情感连接与和谐中茁壮成长。',
      finance: '谨慎的储蓄者；更适合共同理财，而不是独自投机。',
      health: '神经系统敏感；适合瑜伽、冥想等让人平静的日常练习。',
      lifeLessons: '建立自信，并设立健康的界限。',
      strengths: ['同理心', '合作', '圆融得体'],
      improvements: '勇敢表达自己的需求，而不是一味迁就他人。'
    },
    3: {
      title: '沟通者',
      positive: ['有魅力', '有艺术气质', '乐观', '机智', '善于交际'],
      negative: ['注意力分散', '肤浅', '情绪化', '爱夸大'],
      career: ['艺术家', '作家', '表演者', '营销人员', '演说家'],
      relationships: '风趣而深情，需要一位喜欢玩乐、乐于坦诚交流的伴侣。',
      finance: '能凭创意赚得不错，但花钱容易冲动。',
      health: '活力充沛；需留意喉咙、神经及情绪方面的压力。',
      lifeLessons: '学会自律，把创意坚持落实到底。',
      strengths: ['创造力', '沟通能力', '乐观'],
      improvements: '把分散的精力集中在一次只做一个项目上。'
    },
    4: {
      title: '建设者',
      positive: ['有条理', '勤奋', '忠诚', '有方法', '诚实'],
      negative: ['死板', '固执', '过于谨慎', '工作狂'],
      career: ['工程师', '会计师', '项目经理', '建筑师'],
      relationships: '可靠而稳重；更多通过持续的行动而非言语来表达爱。',
      finance: '出色的长期规划者；天生节俭，重视安全感。',
      health: '体质结实；有因过劳而紧绷的风险，规律运动对其有益。',
      lifeLessons: '学会接受变通，让有序的生活多一些随性。',
      strengths: ['自律', '可靠', '务实'],
      improvements: '给随性留出空间，信任过程，不要过度掌控。'
    },
    5: {
      title: '自由灵魂',
      positive: ['适应力强', '富有冒险精神', '进取', '精力充沛', '好奇'],
      negative: ['躁动不安', '冲动', '反复无常', '不负责任'],
      career: ['销售', '旅游业', '记者', '顾问'],
      relationships: '渴望自由与变化；需要一位不会因其独立而感到威胁的伴侣。',
      finance: '收入时多时少；需要自律，避免为新体验冲动消费。',
      health: '精力旺盛；容易神经紧张，需要规律的活动和多样的变化。',
      lifeLessons: '在自由与承诺之间找到平衡。',
      strengths: ['适应力', '好奇心', '魅力'],
      improvements: '下定决心把重要项目做完，而不是总追逐下一件新鲜事。'
    },
    6: {
      title: '守护者',
      positive: ['富有同情心', '有责任感', '善于照顾人', '慷慨', '平衡'],
      negative: ['过度牺牲自己', '控制欲强', '爱操心', '爱干涉'],
      career: ['医疗保健', '教育', '心理咨询', '酒店服务业'],
      relationships: '全心投入家庭与家人；有时付出过多而牺牲了自己。',
      finance: '为所爱之人花钱很大方；也需要为自己的需求做好预算。',
      health: '容易因照顾他人而有压力；自我照顾的习惯对其有益。',
      lifeLessons: '学会照顾他人而不迷失自己。',
      strengths: ['同情心', '责任感', '忠诚'],
      improvements: '设立界限，为自己的需求留出空间，而不只顾及他人。'
    },
    7: {
      title: '探索者',
      positive: ['善于分析', '睿智', '有灵性', '洞察力强', '善于反思'],
      negative: ['冷淡疏离', '多疑', '神秘', '想太多'],
      career: ['研究员', '科学家', '分析师', '灵性导师'],
      relationships: '需要独处来恢复能量；一旦建立信任便非常忠诚。',
      finance: '偏好稳定而非投机；擅长以研究为基础的长期投资。',
      health: '容易精神疲劳；安静的反思、亲近自然和充足的睡眠对其有益。',
      lifeLessons: '学会信任他人，敞开心扉表达情感。',
      strengths: ['洞察力', '专注', '智慧'],
      improvements: '坦诚分享想法和感受，而不是退缩到孤立之中。'
    },
    8: {
      title: '实力派',
      positive: ['雄心勃勃', '高效', '自信', '有战略眼光', '坚韧'],
      negative: ['工作狂', '物质主义', '专横', '冷酷无情'],
      career: ['企业主', '金融', '房地产', '高管'],
      relationships: '忠诚的供养者；需要在事业抱负与陪伴时间之间取得平衡。',
      finance: '天生擅长积累财富和管理大规模资源。',
      health: '有因过劳导致压力相关疾病的风险；需要定期休息。',
      lifeLessons: '在物质追求与同情心、道德之间取得平衡。',
      strengths: ['抱负', '组织能力', '战略思维'],
      improvements: '记住，人的价值不只用成就或财富来衡量。'
    },
    9: {
      title: '人道主义者',
      positive: ['富有同情心', '慷慨', '睿智', '理想主义', '无私'],
      negative: ['自我牺牲', '情绪化', '冷淡疏离', '不切实际'],
      career: ['非营利工作', '艺术', '疗愈行业', '社会运动'],
      relationships: '在爱中慷慨付出，但须避免因满足他人需要而失去自我。',
      finance: '对公益事业和他人慷慨；需要建立规划来积累个人储蓄。',
      health: '共情的敏感可能导致情绪倦怠；需要界限和休息。',
      lifeLessons: '学会优雅地放手，在服务中不牺牲自己。',
      strengths: ['同情心', '远见', '慷慨'],
      improvements: '练习优雅地放下人和事，而不是过度执着。'
    },
    11: {
      title: '直觉启迪者（大师数）',
      positive: ['有远见', '鼓舞人心', '直觉敏锐', '理想主义', '有魅力'],
      negative: ['焦虑', '不切实际', '神经紧绷', '自我怀疑'],
      career: ['灵性导师', '咨询师', '创新者', '演说家'],
      relationships: '直觉极强的伴侣，能感知他人的需要；情感可能非常强烈。',
      finance: '灵感能够带来收入，但需要脚踏实地并切实执行。',
      health: '神经系统高度敏感；需要接地练习和充足的休息。',
      lifeLessons: '将远见卓识落实为切实可行的行动。',
      strengths: ['直觉', '启发力', '远见'],
      improvements: '用具体计划和日常实践来支撑宏大构想，而不只依靠灵感。'
    },
    22: {
      title: '大师建造者（大师数）',
      positive: ['有远见', '务实', '自律', '有影响力', '雄心勃勃'],
      negative: ['不堪重负', '专横', '完美主义', '压力大'],
      career: ['大型企业创业者', '建筑师', '政治家', '工程师'],
      relationships: '专一且有保护欲；可能需要放慢脚步来经营亲密关系。',
      finance: '能够凭借自律的远见建立持久的财富与机构。',
      health: '对自我期望过高可能导致倦怠；需要平衡与休息。',
      lifeLessons: '把宏大的愿景转化为造福大众、务实而持久的结构。',
      strengths: ['远见', '自律', '领导力'],
      improvements: '以现实的节奏推进远大目标，学会授权，而不是独自承担一切。'
    },
    33: {
      title: '大师导师（大师数）',
      positive: ['富有同情心', '无私', '具疗愈力', '睿智', '全心奉献'],
      negative: ['过度牺牲自己', '殉道者心态', '负担过重', '焦虑'],
      career: ['疗愈师', '教师', '人道主义领袖', '咨询师'],
      relationships: '极其愿意付出的伴侣；须谨防在服务他人时迷失自我。',
      finance: '当财务服务于更远大的使命而非仅为个人利益时表现最好。',
      health: '照顾他人情绪可能导致倦怠；需要坚定的界限与自我照顾。',
      lifeLessons: '在服务人类的同时，也尊重自己的需要与极限。',
      strengths: ['同情心', '疗愈的存在感', '智慧'],
      improvements: '练习像付出一样坦然接受；守护好自己的能量储备。'
    },
    44: {
      title: '大师疗愈者（大师数）',
      positive: ['脚踏实地', '坚韧', '自律', '具变革力', '有保护欲'],
      negative: ['死板', '过度劳累', '控制欲强', '固执'],
      career: ['系统构建者', '疗愈师', '财务策略师', '改革者'],
      relationships: '稳重且有保护欲；通过实实在在的安全感与秩序来表达爱。',
      finance: '有很强的潜力建立持久的物质与组织遗产。',
      health: '身体韧性强，但须避免让身体超出可持续的极限。',
      lifeLessons: '运用自律与秩序，为他人创造持久的正向改变。',
      strengths: ['韧性', '秩序', '变革的力量'],
      improvements: '在不懈的拼劲与休息、变通和授权之间取得平衡。'
    }
  }
});
