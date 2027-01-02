// Copy for /private-lessons (en) and /zh/private-lessons (zh). Keep the two in step:
// scripts/lesson-request.test.mjs fails the build when an option exists in only one.
// Facts come from data/site.js or from Colin; don't add prices, results or policies he hasn't confirmed.
// scripts/route-pages.js also reads `path` and `meta`, for link previews and search results.

const mapHref = 'https://www.google.com/maps/search/?api=1&query=Drive+Badminton+Centre+Richmond+BC';

export const lessons = {
  en: {
    lang: 'en',
    path: '/private-lessons',
    other: { path: '/zh/private-lessons', lang: 'zh-CN', label: '中文' },
    meta: {
      title: 'Private Badminton Lessons in Richmond, BC',
      description:
        "Private, pair and small-group badminton lessons in Richmond, BC with Colin Zhou, 2023 CCAA Men's Singles National Champion. In English and Chinese. Message Colin directly.",
    },
    header: {
      eyebrow: 'Private lessons',
      title: 'Train with Colin in person',
      lead: 'You message Colin, Colin replies, and Colin is the one on court with you. Coaching in English and Chinese, from first rallies to national-level juniors.',
      cta: 'Plan my lesson',
    },
    facts: {
      title: 'Lessons at a glance',
      items: [
        { label: 'Your coach', value: 'Colin Zhou', text: "2023 CCAA Men's Singles National Champion, former Sichuan Provincial Team player" },
        { label: 'Lesson formats', value: 'Private, pair or small group', text: 'Come alone, or bring family or friends' },
        { label: 'Where', value: 'Drive Badminton Centre', text: 'Richmond, BC', link: { href: mapHref, label: 'Open map' } },
        { label: 'Price', value: 'Quoted per format', text: 'Send a request and Colin replies with the price' },
      ],
    },
    form: {
      eyebrow: 'Plan your lesson',
      title: 'Tell Colin about your game',
      lead: 'Tap what fits and your message writes itself. Every question is optional.',
      player: { legend: 'Who is it for?', options: [{ id: 'me', label: 'Me' }, { id: 'child', label: 'My child' }] },
      level: {
        legend: 'Level',
        options: [
          { id: 'new', label: 'New to badminton' },
          { id: 'casual', label: 'Play for fun' },
          { id: 'regular', label: 'Train regularly' },
          { id: 'compete', label: 'Compete' },
        ],
      },
      format: {
        legend: 'Lesson format',
        options: [
          { id: 'private', label: 'Private' },
          { id: 'pair', label: 'Pair (2 players)' },
          { id: 'group', label: 'Small group' },
        ],
      },
      focus: {
        legend: 'What do you want to work on?',
        hint: 'Pick any that apply',
        options: [
          { id: 'basics', label: 'Grip & basics' },
          { id: 'footwork', label: 'Footwork' },
          { id: 'attack', label: 'Smash & attack' },
          { id: 'defence', label: 'Defence' },
          { id: 'net', label: 'Net play' },
          { id: 'tactics', label: 'Match tactics' },
          { id: 'conditioning', label: 'Conditioning' },
        ],
      },
      times: {
        legend: 'When can you play?',
        hint: 'Pick any that apply',
        options: [
          { id: 'weekday-day', label: 'Weekday daytime' },
          { id: 'weekday-evening', label: 'Weekday evenings' },
          { id: 'weekend', label: 'Weekends' },
        ],
      },
      name: { label: 'Your name' },
      age: { label: "Player's age" },
      notes: { label: 'Anything else', placeholder: 'Goals, injuries, an upcoming tournament…' },
      video: { label: "From Colin's training videos", play: 'Play video' },
      preview: {
        title: 'Your message',
        whatsapp: 'Send on WhatsApp',
        email: 'Send by email',
        copy: 'Copy for WeChat',
        copied: 'Copied. Add Colin on WeChat and paste it in.',
        copyFailed: 'Your browser blocked copying. The message is selected, so copy it by hand.',
        wechat: 'WeChat ID',
        qr: 'QR code',
        note: 'Opens in your own app, so you can edit before sending. This site keeps nothing you type here.',
      },
      message: {
        subject: 'Badminton lesson request',
        intro: "Hi Colin, I found you on your website and I'd like to book a lesson.",
        outro: 'What times and prices do you have?',
        name: 'Name',
        player: 'Lesson for',
        age: 'Age',
        level: 'Level',
        format: 'Format',
        focus: 'Work on',
        times: 'Available',
        notes: 'Notes',
        colon: ': ',
        listSeparator: ', ',
      },
    },
    steps: {
      eyebrow: 'How it works',
      title: 'From message to court',
      items: [
        { title: 'Send your request', text: 'Use the planner above, or just say hello on WhatsApp, WeChat or email.' },
        { title: 'Settle the details', text: 'You and Colin agree on time, court and price directly. No front desk in between.' },
        { title: 'Play your first lesson', text: 'Colin looks at your strengths and what to improve, then works on it with you.' },
        { title: 'Leave with a plan', text: 'You get feedback after the lesson and a plan for what to train next.' },
      ],
    },
    bring: {
      eyebrow: 'Before you come',
      title: 'What to bring',
      items: ['Clean indoor court shoes with non-marking soles', 'Your racket. No racket yet? Say so in your message', 'Water and a small towel', 'Clothes you can lunge and jump in'],
    },
    faq: {
      eyebrow: 'Good to know',
      title: 'Common questions',
      items: [
        { q: 'Will Colin coach me himself?', a: 'Yes. This is his own site, and requests go straight to his phone and inbox.' },
        { q: 'Do you take complete beginners?', a: 'Yes. Beginners start with proper technique, then build speed and power on top of it.' },
        { q: 'Do you coach juniors who compete?', a: 'Yes. Colin has trained more than 10 Canadian national-level players from U13 to U19.' },
        { q: 'Which language are lessons in?', a: 'English or Chinese, whichever you prefer.' },
        { q: 'Can I see how Colin trains first?', a: 'Yes. His training videos are free to watch on this site.', link: { to: '/training#library', label: 'Training videos' } },
      ],
    },
  },

  zh: {
    lang: 'zh-CN',
    path: '/zh/private-lessons',
    other: { path: '/private-lessons', lang: 'en', label: 'English' },
    meta: {
      title: '列治文羽毛球私教课',
      description: 'Colin Zhou 亲自授课的羽毛球私教、双人课和小组课，地点在列治文（Richmond, BC）。2023 年 CCAA 全国男单冠军，中英文教学，直接联系本人约课。',
    },
    header: {
      eyebrow: '私教课',
      title: '跟 Colin 本人练球',
      lead: '你发消息，Colin 本人回复，上场教你的也是他。中英文教学，从刚学打球到国家级青少年选手都教。',
      cta: '开始约课',
    },
    facts: {
      title: '课程一览',
      items: [
        { label: '教练', value: 'Colin Zhou', text: '2023 年 CCAA 全国男单冠军，前四川省队队员' },
        { label: '课型', value: '一对一、双人或小组', text: '可以自己来，也可以和家人朋友一起' },
        { label: '地点', value: 'Drive Badminton Centre', text: '列治文（Richmond, BC）', link: { href: mapHref, label: '打开地图' } },
        { label: '价格', value: '按课型报价', text: '发消息后 Colin 直接告诉你价格' },
      ],
    },
    form: {
      eyebrow: '约课',
      title: '说说你的情况',
      lead: '点选符合的选项，消息会自动写好。每一项都可以不填。',
      player: { legend: '谁来上课？', options: [{ id: 'me', label: '我自己' }, { id: 'child', label: '我的孩子' }] },
      level: {
        legend: '水平',
        options: [
          { id: 'new', label: '刚开始学' },
          { id: 'casual', label: '平时打着玩' },
          { id: 'regular', label: '有固定训练' },
          { id: 'compete', label: '参加比赛' },
        ],
      },
      format: {
        legend: '课型',
        options: [
          { id: 'private', label: '一对一' },
          { id: 'pair', label: '双人课' },
          { id: 'group', label: '小组课' },
        ],
      },
      focus: {
        legend: '想练什么？',
        hint: '可以多选',
        options: [
          { id: 'basics', label: '握拍和基本功' },
          { id: 'footwork', label: '步伐' },
          { id: 'attack', label: '杀球和进攻' },
          { id: 'defence', label: '防守' },
          { id: 'net', label: '网前' },
          { id: 'tactics', label: '比赛战术' },
          { id: 'conditioning', label: '体能' },
        ],
      },
      times: {
        legend: '什么时候方便？',
        hint: '可以多选',
        options: [
          { id: 'weekday-day', label: '平日白天' },
          { id: 'weekday-evening', label: '平日晚上' },
          { id: 'weekend', label: '周末' },
        ],
      },
      name: { label: '你的称呼' },
      age: { label: '学员年龄' },
      notes: { label: '其他想说的', placeholder: '目标、伤病、准备参加的比赛……' },
      video: { label: 'Colin 的训练视频', play: '播放视频' },
      preview: {
        title: '你的消息',
        whatsapp: '用 WhatsApp 发送',
        email: '用邮件发送',
        copy: '复制到微信发送',
        copied: '已复制。在微信加 Colin 好友，粘贴发送即可。',
        copyFailed: '浏览器不允许自动复制。消息已选中，请手动复制。',
        wechat: '微信号',
        qr: '二维码',
        note: '会在你自己的应用里打开，发送前可以修改。本网站不保存你填的内容。',
      },
      message: {
        subject: '羽毛球约课',
        intro: 'Colin 你好，我在网站上看到你，想约课。',
        outro: '请问有哪些时间，价格是多少？',
        name: '称呼',
        player: '学员',
        age: '年龄',
        level: '水平',
        format: '课型',
        focus: '想练',
        times: '方便的时间',
        notes: '备注',
        colon: '：',
        listSeparator: '、',
      },
    },
    steps: {
      eyebrow: '怎么开始',
      title: '从发消息到上场',
      items: [
        { title: '发消息', text: '用上面的选项生成消息，或者直接在 WhatsApp、微信、邮件里打个招呼。' },
        { title: '定好细节', text: '时间、场地和价格直接跟 Colin 商量，不用经过前台。' },
        { title: '上第一节课', text: 'Colin 会看你的强项和要改进的地方，当场开始练。' },
        { title: '带着计划回去', text: '课后有反馈，也会告诉你接下来练什么。' },
      ],
    },
    bring: {
      eyebrow: '来之前',
      title: '带什么',
      items: ['干净、不留痕的室内球鞋', '球拍。还没有的话，在消息里说一声', '水和小毛巾', '方便跨步和起跳的运动服'],
    },
    faq: {
      eyebrow: '常见问题',
      title: '你可能想问',
      items: [
        { q: '是 Colin 本人教吗？', a: '是。这是他自己的网站，消息直接发到他的手机和邮箱。' },
        { q: '零基础可以来吗？', a: '可以。先把动作学对，再在这个基础上练速度和力量。' },
        { q: '教打比赛的青少年吗？', a: '教。Colin 训练过 10 多名 U13 到 U19 的加拿大国家级选手。' },
        { q: '用什么语言上课？', a: '中文或英文，看你习惯。' },
        { q: '可以先看看他怎么练吗？', a: '可以。训练视频都能在网站上免费看。', link: { to: '/training#library', label: '训练视频' } },
      ],
    },
  },
};
