// Copy for /private-lessons (en) and /zh/private-lessons (zh). Keep the two in step:
// scripts/lesson-request.test.mjs fails the build when an option exists in only one.
// Facts come from data/site.js or from Colin; don't add prices, results or policies he hasn't confirmed.
// scripts/route-pages.js also reads `path` and `meta`, for link previews and search results.

import { lessonPaths } from './lessonPaths.mjs';

const mapHref = 'https://www.google.com/maps/search/?api=1&query=Drive+Badminton+Centre+Richmond+BC';

export const lessons = {
  en: {
    lang: 'en',
    path: lessonPaths.en,
    other: { path: lessonPaths.zh, lang: 'zh-CN', label: '中文' },
    meta: {
      title: 'Private Badminton Lessons in Richmond, BC',
      description:
        "Private, pair and small-group badminton lessons in Richmond, BC with Colin Zhou, 2023 CCAA Men's Singles National Champion. In English and Chinese. Message Colin directly.",
    },
    loop: { play: 'Play clip', pause: 'Pause clip' },
    header: {
      title: 'Train with Colin in person',
      lead: "Private lessons in Richmond, BC with the 2023 CCAA Men's Singles National Champion. In English or Chinese.",
      cta: 'Plan my lesson',
    },
    facts: {
      title: 'Lessons at a glance',
      items: [
        { label: 'Price', value: 'Court fee included', text: 'Message Colin and he replies with the price' },
        { label: 'Where', value: 'Drive Badminton Centre', text: 'Richmond, BC', link: { href: mapHref, label: 'Open map' } },
        { label: 'Who coaches', value: 'Colin himself', text: 'You message him, he replies, and he is on court with you' },
      ],
    },
    problems: {
      title: 'Where do you lose the point?',
      lead: 'Pick the one that sounds like you and see what you would work on.',
      work: 'What you work on',
      add: 'Add to my lesson',
      added: 'Added to my lesson',
      next: 'Write my message',
      watch: 'Watch the full video',
      items: [
        { id: 'attack', quote: 'My smash has no power', text: 'Get behind the shuttle early, rotate through the hit, and land ready for the next shot.', loop: 'smash', video: 'XpX97WJzGpw', zone: 'back' },
        { id: 'net', quote: 'My net shots sit up', text: 'Take the shuttle higher, soften the racket hand, and recover before the reply comes back.', loop: 'net', video: 'dGH-9FRz5ko', zone: 'front' },
        { id: 'footwork', quote: 'I get there too late', text: 'Time the split step, use fewer and bigger steps to the corners, and return to base every time.', loop: 'footwork', video: 'jfyaLvh-0Nc', zone: 'corners' },
        { id: 'defence', quote: "I can't return a smash", text: 'Lower your stance, keep the racket in front, and turn a block into the start of your own attack.', poster: '/media/thumbs/colin-vs-mj2.webp', video: 'lWfaT717nis', zone: 'middle' },
        { id: 'tactics', quote: 'I rally well but lose the match', text: 'Learn which shot sets up the next one, read your opponent, and stay calm on the big points.', poster: '/media/thumbs/colin_national_championships.webp', video: '1CkIzrksj0A', zone: 'all' },
        { id: 'basics', quote: 'I am just starting', text: 'Build the grip, the basic strokes and the way you move first, so there is nothing to unlearn later.', poster: '/media/thumbs/footworks.webp', video: 'jfyaLvh-0Nc', zone: 'all' },
      ],
    },
    formats: {
      title: 'Come alone or bring someone',
      price: 'Court fee is included in every format. Message Colin for the price.',
      choose: 'Choose this',
      chosen: 'Chosen',
      coach: 'Colin',
      player: 'You and your partners',
      items: [
        { id: 'private', players: 1, text: 'One player. Every shot gets Colin\'s full attention.' },
        { id: 'pair', players: 2, text: 'Two players. Good for siblings, friends or a doubles pair.' },
        { id: 'group', players: 3, text: 'A small group training together at a similar level.' },
      ],
    },
    proof: {
      title: 'Learn from someone who has won',
      text: "Colin came up through China's provincial system, then won provincial and national college titles in Canada. He has coached in Canada for over 5 years.",
      items: [
        { title: "2023 CCAA Men's Singles National Champion", text: 'Canadian Collegiate Athletic Association' },
        { title: 'OCAA Champion and Player of the Year', text: 'Ontario Colleges Athletic Association' },
        { title: 'Sichuan Provincial Team', text: "Former men's singles player" },
        { title: '10+ Canadian national-level players coached', text: 'Juniors from U13 to U19' },
      ],
      photos: {
        match: 'Colin lunging for a shuttle at the front court during a match in China',
        banner: 'Colin holding the 2023 CCAA national championship banner',
      },
      more: 'Watch his matches',
    },
    form: {
      title: 'Write to Colin in a few taps',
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
      title: 'From message to court',
      items: [
        { title: 'Send your request', text: 'Use the planner above, or just say hello on WhatsApp, WeChat or email.' },
        { title: 'Settle the details', text: 'You and Colin agree on time, court and price directly. No front desk in between.' },
        { title: 'Play your first lesson', text: 'Colin looks at your strengths and what to improve, then works on it with you.' },
        { title: 'Leave with a plan', text: 'You get feedback after the lesson and a plan for what to train next.' },
      ],
    },
    bring: {
      title: 'What to bring',
      items: ['Clean indoor court shoes with non-marking soles', 'Your racket. No racket yet? Say so in your message', 'Water and a small towel', 'Clothes you can lunge and jump in'],
    },
    faq: {
      title: 'Common questions',
      items: [
        { q: 'Will Colin coach me himself?', a: 'Yes. This is his own site, and requests go straight to his phone and inbox.' },
        { q: 'Do you take complete beginners?', a: 'Yes. Beginners start with proper technique, then build speed and power on top of it.' },
        { q: 'Do you coach juniors who compete?', a: 'Yes. Colin has trained more than 10 Canadian national-level players from U13 to U19.' },
        { q: 'What does the price include?', a: 'The court fee is included. The rest depends on the format you pick, so message Colin for the price.' },
        { q: 'Which language are lessons in?', a: 'English or Chinese, whichever you prefer.' },
        { q: 'Can I see how Colin trains first?', a: 'Yes. His training videos are free to watch on this site.', link: { to: '/training#library', label: 'Training videos' } },
      ],
    },
  },

  zh: {
    lang: 'zh-CN',
    path: lessonPaths.zh,
    other: { path: lessonPaths.en, lang: 'en', label: 'English' },
    meta: {
      title: '列治文羽毛球私教课',
      description: 'Colin Zhou 亲自授课的羽毛球私教、双人课和小组课，地点在列治文（Richmond, BC）。2023 年 CCAA 全国男单冠军，中英文教学，直接联系本人约课。',
    },
    loop: { play: '播放片段', pause: '暂停片段' },
    header: {
      title: '跟 Colin 本人练球',
      lead: '列治文（Richmond, BC）羽毛球私教，由 2023 年 CCAA 全国男单冠军亲自授课。中文、英文都可以。',
      cta: '开始约课',
    },
    facts: {
      title: '课程一览',
      items: [
        { label: '价格', value: '课费含场地费', text: '发消息给 Colin，他直接告诉你价格' },
        { label: '地点', value: 'Drive Badminton Centre', text: '列治文（Richmond, BC）', link: { href: mapHref, label: '打开地图' } },
        { label: '谁来教', value: 'Colin 本人', text: '你发消息，他回复，上场教你的也是他' },
      ],
    },
    problems: {
      title: '你总在哪里丢分？',
      lead: '选一个最像你的情况，看看上课会练什么。',
      work: '上课练什么',
      add: '加到我的课里',
      added: '已加到我的课里',
      next: '去写消息',
      watch: '看完整视频',
      items: [
        { id: 'attack', quote: '杀球没力', text: '提前到位，用转体带动挥拍，落地就准备好打下一拍。', loop: 'smash', video: 'XpX97WJzGpw', zone: 'back' },
        { id: 'net', quote: '网前球总是冒高', text: '抢高点，手上放松，出手后马上回位，等对方的下一拍。', loop: 'net', video: 'dGH-9FRz5ko', zone: 'front' },
        { id: 'footwork', quote: '总是慢半步', text: '练好启动时机，用更少、更大的步子到角落，每一拍都回到中心。', loop: 'footwork', video: 'jfyaLvh-0Nc', zone: 'corners' },
        { id: 'defence', quote: '接不住杀球', text: '降低重心，球拍放在身前，把挡网变成自己进攻的开始。', poster: '/media/thumbs/colin-vs-mj2.webp', video: 'lWfaT717nis', zone: 'middle' },
        { id: 'tactics', quote: '能打多拍，但赢不了', text: '学会用这一拍给下一拍做铺垫，看懂对手，关键分不慌。', poster: '/media/thumbs/colin_national_championships.webp', video: '1CkIzrksj0A', zone: 'all' },
        { id: 'basics', quote: '我刚开始学', text: '先把握拍、基本动作和移动学对，以后不用回头改。', poster: '/media/thumbs/footworks.webp', video: 'jfyaLvh-0Nc', zone: 'all' },
      ],
    },
    formats: {
      title: '一个人来，或者带上朋友',
      price: '每种课型都包含场地费。价格发消息问 Colin。',
      choose: '选这个',
      chosen: '已选',
      coach: 'Colin',
      player: '你和你的同伴',
      items: [
        { id: 'private', players: 1, text: '一名学员，Colin 看你的每一拍。' },
        { id: 'pair', players: 2, text: '两名学员，适合兄弟姐妹、朋友或双打搭档。' },
        { id: 'group', players: 3, text: '水平相近的几个人一起练。' },
      ],
    },
    proof: {
      title: '他自己就是打出来的',
      text: 'Colin 从四川省队的训练体系里打出来，到加拿大后拿下省级和全国大学生冠军，在加拿大执教超过 5 年。',
      items: [
        { title: '2023 年 CCAA 全国男单冠军', text: '加拿大大学生体育协会' },
        { title: 'OCAA 冠军、年度最佳球员', text: '安大略省大学生体育协会' },
        { title: '四川省队', text: '前男单队员' },
        { title: '教过 10 多名加拿大国家级选手', text: 'U13 到 U19 青少年' },
      ],
      photos: {
        match: 'Colin 在中国比赛时跨步救网前球',
        banner: 'Colin 手持 2023 年 CCAA 全国冠军横幅',
      },
      more: '看他的比赛',
    },
    form: {
      title: '点几下，消息就写好了',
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
      title: '从发消息到上场',
      items: [
        { title: '发消息', text: '用上面的选项生成消息，或者直接在 WhatsApp、微信、邮件里打个招呼。' },
        { title: '定好细节', text: '时间、场地和价格直接跟 Colin 商量，不用经过前台。' },
        { title: '上第一节课', text: 'Colin 会看你的强项和要改进的地方，当场开始练。' },
        { title: '带着计划回去', text: '课后有反馈，也会告诉你接下来练什么。' },
      ],
    },
    bring: {
      title: '带什么',
      items: ['干净、不留痕的室内球鞋', '球拍。还没有的话，在消息里说一声', '水和小毛巾', '方便跨步和起跳的运动服'],
    },
    faq: {
      title: '常见问题',
      items: [
        { q: '是 Colin 本人教吗？', a: '是。这是他自己的网站，消息直接发到他的手机和邮箱。' },
        { q: '零基础可以来吗？', a: '可以。先把动作学对，再在这个基础上练速度和力量。' },
        { q: '教打比赛的青少年吗？', a: '教。Colin 训练过 10 多名 U13 到 U19 的加拿大国家级选手。' },
        { q: '价格包含什么？', a: '课费已包含场地费。具体价格看课型，发消息问 Colin 就行。' },
        { q: '用什么语言上课？', a: '中文或英文，看你习惯。' },
        { q: '可以先看看他怎么练吗？', a: '可以。训练视频都能在网站上免费看。', link: { to: '/training#library', label: '训练视频' } },
      ],
    },
  },
};
