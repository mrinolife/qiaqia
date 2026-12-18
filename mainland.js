/* Original scenario practice for HSK Level 2 (3.0). Vocabulary and grammar
   targets were checked against the HSK 3.0 syllabus. Scripts and exercises
   are authored for QiaQia. Unit IDs and vocabulary IDs persist per profile. */
(() => {
  const makeLine = ([hanzi, pinyin, en]) => ({ hanzi, pinyin, en });
  const course = [
    {
      id: "hobbies", title: "聊爱好 Talk about hobbies", host: "usagi", icon: "talk", learner: "b",
      words: [
        ["爱好", "àihào", "hobby"], ["从小", "cóngxiǎo", "since childhood"], ["画", "huà", "to draw or paint"],
        ["跳舞", "tiàowǔ", "to dance"], ["过", "guo", "past-experience particle", "学过"], ["运动", "yùndòng", "exercise; sport"],
      ],
      grammar: ["Past experiences with 过", "Verb + 过 · 没 + verb + 过", "Use 过 after a verb to say you've done something before. To say you haven't, add 没 before the verb and keep 过."],
      build: [["我", "没有", "学", "过", "跳舞"], "I've never learned to dance."],
      lines: [
        ["你平时喜欢做什么？", "Nǐ píngshí xǐhuan zuò shénme?", "What do you usually like doing?"],
        ["我从小就爱画画。你呢？", "Wǒ cóngxiǎo jiù ài huàhuà. Nǐ ne?", "I've loved drawing since I was little. How about you?"],
        ["我爱运动，也学过跳舞。你学过吗？", "Wǒ ài yùndòng, yě xuéguo tiàowǔ. Nǐ xuéguo ma?", "I love sports, and I've learned to dance before. Have you?"],
        ["我没学过，不过我想试试。", "Wǒ méi xuéguo, búguò wǒ xiǎng shìshi.", "I haven't, but I'd like to try."],
      ],
      check: [2, "What has this speaker studied before?", "Dancing", "Drawing", "Swimming"],
    },
    {
      id: "shopping", title: "选书包 Compare two items", host: "hachiware", icon: "bag",
      words: [
        ["书包", "shūbāo", "schoolbag"], ["颜色", "yánsè", "color"], ["红色", "hóngsè", "red"],
        ["黑色", "hēisè", "black"], ["长", "cháng", "long", "长一点儿"], ["最", "zuì", "most; -est"],
      ],
      grammar: ["Comparisons with 比", "A + 比 + B + adjective (+ 一点儿)", "Say A 比 B 大 when A is bigger. Add 一点儿 after the adjective for a small difference. Use 最 to name the one that's biggest in the group."],
      build: [["红色的", "比", "黑色的", "大", "一点儿"], "The red one is a little bigger than the black one."],
      lines: [
        ["你好，我想看看这两个书包。", "Nǐ hǎo, wǒ xiǎng kànkan zhè liǎng ge shūbāo.", "Hi, I'd like to look at these two bags."],
        ["红色的比黑色的大一点儿。", "Hóngsè de bǐ hēisè de dà yìdiǎnr.", "The red one is a little bigger than the black one."],
        ["哪个书包最便宜？", "Nǎ ge shūbāo zuì piányi?", "Which schoolbag is the cheapest?"],
        ["黑色的最便宜，才六十块。", "Hēisè de zuì piányi, cái liùshí kuài.", "The black one is the cheapest. It's only sixty yuan."],
      ],
      check: [3, "Which bag costs less?", "The black bag", "The red bag", "They cost the same"],
    },
    {
      id: "class", title: "考完试 After a test", host: "chiikawa", icon: "pencil", learner: "b",
      words: [
        ["考试", "kǎoshì", "test; to sit a test"], ["题", "tí", "question or problem"], ["词", "cí", "word"],
        ["懂", "dǒng", "to understand"], ["完", "wán", "to finish"], ["教室", "jiàoshì", "classroom"],
      ],
      grammar: ["Results after verbs", "Verb + 完 / 懂 · 没 + verb + result", "看懂 means you read something and understood it. 做完 means you finished doing it. 没看懂 says the understanding did not happen."],
      build: [["我", "没", "看", "懂", "最后一题"], "I didn't understand the last question."],
      lines: [
        ["你做完了吗？我还在教室。", "Nǐ zuòwán le ma? Wǒ hái zài jiàoshì.", "Have you finished? I'm still in the classroom."],
        ["做完了，可我没看懂最后一题。", "Zuòwán le, kě wǒ méi kàndǒng zuìhòu yì tí.", "I finished, but I didn't understand the last question."],
        ["是不是有一个词不认识？", "Shì bu shì yǒu yí ge cí bú rènshi?", "Was there a word you didn't know?"],
        ["对。我们一会儿一起看看吧。", "Duì. Wǒmen yíhuìr yìqǐ kànkan ba.", "Yes. Let's take a look at it together in a bit."],
      ],
      check: [1, "What did the learner struggle with?", "The last question", "Finishing the test", "Finding the classroom"],
    },
    {
      id: "work", title: "聊工作 Talk about work", host: "kani", icon: "bag", learner: "b",
      words: [
        ["已经", "yǐjīng", "already"], ["开始", "kāishǐ", "to start"], ["准备", "zhǔnbèi", "to prepare; plan to"],
        ["事情", "shìqing", "matter; thing to do"], ["忘", "wàng", "to forget"], ["记得", "jìde", "to remember"],
      ],
      grammar: ["Focus a past detail with 是…的", "Subject + 是 + past detail + verb + 的", "Use 是…的 to ask or explain when, where, or how a known past action happened. In 是去年开始的, 去年 is the detail you are emphasizing."],
      build: [["我", "是", "去年", "开始", "在这儿工作", "的"], "I started working here last year."],
      lines: [
        ["你是什么时候开始在这儿工作的？", "Nǐ shì shénme shíhou kāishǐ zài zhèr gōngzuò de?", "When did you start working here?"],
        ["我是去年开始的，已经快一年了。", "Wǒ shì qùnián kāishǐ de, yǐjīng kuài yì nián le.", "I started last year. It's already been almost a year."],
        ["今天的事情都准备好了吗？", "Jīntiān de shìqing dōu zhǔnbèi hǎo le ma?", "Is everything ready for today?"],
        ["准备好了。还好我没忘带电脑。", "Zhǔnbèi hǎo le. Hái hǎo wǒ méi wàng dài diànnǎo.", "All ready. Good thing I remembered my computer."],
      ],
      check: [1, "When did the speaker start the job?", "Last year", "Last month", "This morning"],
    },
    {
      id: "lunch", title: "午饭吃什么 Plan lunch", host: "kurimanju", icon: "noodles",
      words: [
        ["饭馆", "fànguǎn", "restaurant"], ["红茶", "hóngchá", "black tea"], ["奶茶", "nǎichá", "milk tea"],
        ["咖啡", "kāfēi", "coffee"], ["还是", "háishi", "or, in a choice question"], ["不错", "búcuò", "pretty good"],
      ],
      grammar: ["Choice questions with 还是", "Option A + 还是 + option B？", "Use 还是 when asking a person to choose between options. Answer with the option you want. Keep 吗 off a choice question like 喝茶还是喝咖啡？"],
      build: [["你", "喝", "红茶", "还是", "咖啡"], "Would you like black tea or coffee?"],
      lines: [
        ["中午去饭馆吃，还是在家吃？", "Zhōngwǔ qù fànguǎn chī, háishi zài jiā chī?", "Shall we eat at a restaurant at noon or eat at home?"],
        ["去饭馆吧。楼下那家不错。", "Qù fànguǎn ba. Lóuxià nà jiā búcuò.", "Let's go out. The place downstairs is pretty good."],
        ["好。你喝红茶还是奶茶？", "Hǎo. Nǐ hē hóngchá háishi nǎichá?", "Okay. Black tea or milk tea for you?"],
        ["红茶吧，我中午不喝奶茶。", "Hóngchá ba, wǒ zhōngwǔ bù hē nǎichá.", "Black tea, please. I don't have milk tea at lunchtime."],
      ],
      check: [3, "What does the friend choose to drink?", "Black tea", "Milk tea", "Coffee"],
    },
    {
      id: "room", title: "东西在哪儿 Describe a room", host: "shisa", icon: "map", learner: "b",
      words: [
        ["门", "mén", "door"], ["门口", "ménkǒu", "doorway; entrance"], ["里面", "lǐmiàn", "inside"],
        ["左边", "zuǒbian", "left side"], ["旁边", "pángbiān", "beside"], ["着", "zhe", "continuing-state particle", "站着"],
      ],
      grammar: ["What is there with 着", "Place + verb + 着 + noun", "Use 着 to describe a continuing state. In 门口站着一个人, someone is standing at the door. The place comes first when you describe the scene."],
      build: [["门口", "站", "着", "一个", "人"], "Someone is standing at the doorway."],
      lines: [
        ["你好，李老师在哪个教室？", "Nǐ hǎo, Lǐ lǎoshī zài nǎ ge jiàoshì?", "Hi, which classroom is Ms. Li in?"],
        ["就在左边。门口站着一个人。", "Jiù zài zuǒbian. Ménkǒu zhànzhe yí ge rén.", "Right there on the left. Someone is standing at the doorway."],
        ["那个人是李老师吗？", "Nà ge rén shì Lǐ lǎoshī ma?", "Is that Ms. Li?"],
        ["不是，李老师在里面，坐在窗户旁边。", "Bú shì, Lǐ lǎoshī zài lǐmiàn, zuò zài chuānghu pángbiān.", "No, Ms. Li is inside, sitting by the window."],
      ],
      check: [3, "Where is Ms. Li?", "Inside, by the window", "Standing at the door", "In the hall on the right"],
    },
    {
      id: "weather", title: "阴天也出门 Make plans around the weather", host: "momonga", icon: "weather",
      words: [
        ["晴", "qíng", "clear; sunny"], ["阴", "yīn", "overcast"], ["可能", "kěnéng", "maybe; possibly"],
        ["外面", "wàimiàn", "outside"], ["虽然", "suīrán", "although"], ["但是", "dànshì", "but"],
      ],
      grammar: ["Contrast with 虽然…但是…", "虽然 + situation，但是 + contrasting result", "Use 虽然 to concede one fact, then 但是 to introduce what is still true or what you plan to do."],
      build: [["虽然", "今天是阴天", "但是", "我", "还想", "出去"], "Although it's overcast today, I still want to go out."],
      lines: [
        ["外面是阴天，下午可能下雨。", "Wàimiàn shì yīntiān, xiàwǔ kěnéng xiàyǔ.", "It's overcast outside. It might rain this afternoon."],
        ["那我们还去公园吗？", "Nà wǒmen hái qù gōngyuán ma?", "Are we still going to the park, then?"],
        ["虽然可能下雨，但是我还想去。", "Suīrán kěnéng xiàyǔ, dànshì wǒ hái xiǎng qù.", "It might rain, but I still want to go."],
        ["好，那我们上午去吧。", "Hǎo, nà wǒmen shàngwǔ qù ba.", "Okay, let's go in the morning, then."],
      ],
      check: [3, "When will they go to the park?", "In the morning", "In the afternoon", "Tomorrow"],
    },
    {
      id: "health", title: "身体不舒服 Talk about how you feel", host: "rakko", icon: "heart", learner: "b",
      words: [
        ["舒服", "shūfu", "comfortable; feeling well"], ["累", "lèi", "tired"], ["手", "shǒu", "hand"],
        ["药", "yào", "medicine"], ["因为", "yīnwèi", "because"], ["所以", "suǒyǐ", "so; therefore"],
      ],
      grammar: ["Give a reason with 因为…所以…", "因为 + reason，所以 + result", "Put the reason after 因为 and the result after 所以. In a short answer you can give just the reason, for example 因为我没睡好."],
      build: [["因为", "我", "没睡好", "所以", "今天", "很累"], "I'm tired today because I didn't sleep well."],
      lines: [
        ["你今天怎么看起来这么累？", "Nǐ jīntiān zěnme kàn qǐlai zhème lèi?", "How come you look so tired today?"],
        ["因为我昨天没睡好，所以今天很累。", "Yīnwèi wǒ zuótiān méi shuì hǎo, suǒyǐ jīntiān hěn lèi.", "I'm tired today because I didn't sleep well last night."],
        ["现在感觉好一点儿了吗？", "Xiànzài gǎnjué hǎo yìdiǎnr le ma?", "Are you feeling a little better now?"],
        ["好一点儿了，谢谢你。", "Hǎo yìdiǎnr le, xièxie nǐ.", "A little better, thanks."],
      ],
      check: [1, "Why is the speaker tired?", "They didn't sleep well", "They walked a long way", "They worked late"],
    },
    {
      id: "commute", title: "赶公交 Find the bus stop", host: "hachiware", icon: "metro",
      words: [
        ["车站", "chēzhàn", "station or stop"], ["公交车", "gōngjiāochē", "city bus"], ["打车", "dǎchē", "to take a taxi"],
        ["往", "wǎng", "toward"], ["前面", "qiánmiàn", "ahead; in front"], ["路", "lù", "road; way"],
      ],
      grammar: ["Directions with 往", "往 + direction + movement verb", "Put 往 and the direction before the movement verb. 往前走 means walk straight ahead. 往右走 means go to the right."],
      build: [["从", "这儿", "往", "前", "走"], "Walk straight ahead from here."],
      lines: [
        ["请问，公交车站离这儿远吗？", "Qǐngwèn, gōngjiāochēzhàn lí zhèr yuǎn ma?", "Excuse me, is the bus stop far from here?"],
        ["不远。从这儿往前走，再往右走。", "Bù yuǎn. Cóng zhèr wǎng qián zǒu, zài wǎng yòu zǒu.", "It's close. Go straight ahead from here, then go right."],
        ["走五分钟能到吗？", "Zǒu wǔ fēnzhōng néng dào ma?", "Can I get there in five minutes on foot?"],
        ["能，就在前面那家饭馆旁边。", "Néng, jiù zài qiánmiàn nà jiā fànguǎn pángbiān.", "Yes. It's next to the restaurant up ahead."],
      ],
      check: [1, "Which way do you go after walking straight?", "Right", "Left", "Back the way you came"],
    },
    {
      id: "family-time", title: "回家过生日 Celebrate with family", host: "kani", icon: "family",
      words: [
        ["回来", "huílái", "to come back"], ["小时候", "xiǎoshíhou", "when one was little"], ["爷爷", "yéye", "grandfather on your father's side"],
        ["一起", "yìqǐ", "together"], ["生日", "shēngrì", "birthday"], ["送", "sòng", "to give; deliver"],
      ],
      grammar: ["Follow one action with 一…就…", "一 + first action + 就 + next action", "Use 一…就 when the second action follows right after the first. 你一回来我们就吃饭 means we'll eat as soon as you return."],
      build: [["你", "一", "回来", "我们", "就", "吃饭"], "We'll eat as soon as you get back."],
      lines: [
        ["今天爷爷过生日，我六点回来。", "Jīntiān yéye guò shēngrì, wǒ liù diǎn huílai.", "It's Grandpa's birthday today. I'll be back at six."],
        ["你一回来，我们就一起吃饭。", "Nǐ yì huílai, wǒmen jiù yìqǐ chīfàn.", "As soon as you get back, we'll eat together."],
        ["我想送爷爷一本书。你呢？", "Wǒ xiǎng sòng yéye yì běn shū. Nǐ ne?", "I want to give Grandpa a book. How about you?"],
        ["我给他做面条儿。他小时候就爱吃。", "Wǒ gěi tā zuò miàntiáor. Tā xiǎoshíhou jiù ài chī.", "I'm making him noodles. He's loved them since he was little."],
      ],
      check: [2, "What does the speaker want to give Grandpa?", "A book", "A watch", "A bag"],
    },
    {
      id: "sports", title: "周末打球 Talk about sports", host: "usagi", icon: "run", learner: "b",
      words: [
        ["篮球", "lánqiú", "basketball"], ["足球", "zúqiú", "football; soccer"], ["踢", "tī", "to kick"],
        ["得", "de", "links a verb to how it is done", "跑得快"], ["慢", "màn", "slow"], ["球", "qiú", "ball"],
      ],
      grammar: ["Say how an action goes with 得", "Verb + 得 + description", "Put 得 after the verb to describe how the action is performed. In 他跑得很快, 快 describes his running speed."],
      build: [["他", "跑", "得", "很", "快"], "He runs very fast."],
      lines: [
        ["你周末想踢足球还是打篮球？", "Nǐ zhōumò xiǎng tī zúqiú háishi dǎ lánqiú?", "Do you want to play soccer or basketball this weekend?"],
        ["打篮球吧。我跑得有点儿慢。", "Dǎ lánqiú ba. Wǒ pǎo de yǒudiǎnr màn.", "Basketball. I run a little slowly."],
        ["没关系，你投得很准！", "Méi guānxi, nǐ tóu de hěn zhǔn!", "That's fine. You're a really accurate shooter!"],
        ["那星期六下午一起打吧。", "Nà xīngqīliù xiàwǔ yìqǐ dǎ ba.", "Then let's play together Saturday afternoon."],
      ],
      check: [1, "Which sport do they pick?", "Basketball", "Soccer", "Swimming"],
    },
    {
      id: "event", title: "活动快要开始了 Get ready for an event", host: "chiikawa", icon: "clock",
      words: [
        ["快要", "kuàiyào", "to be about to"], ["位", "wèi", "polite measure word for people"], ["本子", "běnzi", "notebook"],
        ["拿", "ná", "to take; pick up"], ["不好意思", "bù hǎoyìsi", "excuse me; sorry"], ["帮忙", "bāngmáng", "to help out"],
      ],
      grammar: ["Something is about to happen", "Subject + 快要 + action + 了", "Use 快要…了 when something is about to happen. 快要开始了 announces an imminent start. The sentence-final 了 signals the change that is coming."],
      build: [["活动", "快要", "开始", "了"], "The event is about to start."],
      lines: [
        ["不好意思，请问活动几点开始？", "Bù hǎoyìsi, qǐngwèn huódòng jǐ diǎn kāishǐ?", "Excuse me, what time does the event start?"],
        ["三点。快要开始了，请这边坐。", "Sān diǎn. Kuàiyào kāishǐ le, qǐng zhèbiān zuò.", "At three. It's about to start. Please sit over here."],
        ["我朋友一会儿来。我们两位，可以坐这儿吗？", "Wǒ péngyou yíhuìr lái. Wǒmen liǎng wèi, kěyǐ zuò zhèr ma?", "My friend will be here soon. Can the two of us sit here?"],
        ["可以。您能帮忙拿两个本子吗？", "Kěyǐ. Nín néng bāngmáng ná liǎng ge běnzi ma?", "Sure. Could you help grab two notebooks?"],
      ],
      check: [3, "What does the host ask the guest to pick up?", "Two notebooks", "Two books", "Two cups of tea"],
    },
  ];

  // The new HSK 3.0 syllabus adds 200 Level 2 entries to the 300 Level 1 entries.
  // Each scenario uses original dialogues, not official exam questions. The original
  // unit IDs and vocabulary IDs above are preserved for saved progress.
  const expanded = [
  {
    "id": "airport",
    "topic": "travel",
    "title": "出国旅行 Travel abroad",
    "title_vi": "出国旅行 Đi du lịch nước ngoài",
    "host": "usagi",
    "icon": "plane",
    "learner": "b",
    "words": [
      [
        "出国",
        "chūguó",
        "go abroad",
        "出国",
        null,
        "ra nước ngoài"
      ],
      [
        "外国",
        "wàiguó",
        "foreign country",
        "外国",
        null,
        "nước ngoài"
      ],
      [
        "机场",
        "jīchǎng",
        "airport",
        "机场",
        null,
        "sân bay"
      ],
      [
        "机票",
        "jīpiào",
        "air ticket",
        "机票",
        null,
        "vé máy bay"
      ],
      [
        "飞",
        "fēi",
        "fly",
        "飞",
        null,
        "bay"
      ],
      [
        "票",
        "piào",
        "ticket",
        "票",
        null,
        "vé"
      ]
    ],
    "grammar": [
      "Future plans with 要",
      "Subject + time + 要 + verb",
      "Use 要 for a planned action. 是…的 is for a completed past detail, so do not use it for next month."
    ],
    "grammar_vi": [
      "Nói dự định với 要",
      "Chủ ngữ + thời gian + 要 + động từ",
      "Dùng 要 cho hành động dự định. 是…的 dùng cho chi tiết đã xảy ra, không dùng cho tháng sau."
    ],
    "build": [
      [
        "我",
        "下个月",
        "要",
        "坐飞机",
        "出国"
      ],
      "I am going abroad by plane next month."
    ],
    "build_vi": "Tháng sau mình sẽ ra nước ngoài bằng máy bay.",
    "lines": [
      [
        "你什么时候出国？",
        "Nǐ shénme shíhou chūguó?",
        "When are you going abroad?",
        "Bạn đi nước ngoài khi nào?"
      ],
      [
        "我下个月要出国。",
        "Wǒ xià ge yuè yào chūguó.",
        "I am going abroad next month.",
        "Mình đi nước ngoài tháng sau."
      ],
      [
        "你买机票了吗？机场远不远？",
        "Nǐ mǎi jīpiào le ma? Jīchǎng yuǎn bu yuǎn?",
        "Did you buy the ticket? Is the airport far?",
        "Bạn mua vé chưa? Sân bay có xa không?"
      ],
      [
        "买了。飞机九点飞，票在包里。",
        "Mǎi le. Fēijī jiǔ diǎn fēi, piào zài bāo lǐ.",
        "Yes. The plane flies at nine; the ticket is in my bag.",
        "Rồi. Máy bay bay lúc chín giờ, vé ở trong túi."
      ]
    ],
    "check": [
      3,
      "Where is the ticket?",
      "In the bag",
      "At the airport",
      "In a foreign country"
    ],
    "check_vi": [
      "Vé ở đâu?",
      "Trong túi",
      "Ở sân bay",
      "Ở nước ngoài"
    ]
  },
  {
    "id": "metro",
    "topic": "directions",
    "title": "坐地铁 Take the metro",
    "title_vi": "坐地铁 Đi tàu điện ngầm",
    "host": "hachiware",
    "icon": "metro",
    "learner": "b",
    "words": [
      [
        "地铁",
        "dìtiě",
        "metro",
        "地铁",
        null,
        "tàu điện ngầm"
      ],
      [
        "站",
        "zhàn",
        "station",
        "站",
        null,
        "ga"
      ],
      [
        "路上",
        "lùshang",
        "on the way",
        "路上",
        null,
        "trên đường"
      ],
      [
        "近",
        "jìn",
        "near",
        "近",
        null,
        "gần"
      ],
      [
        "远",
        "yuǎn",
        "far",
        "远",
        null,
        "xa"
      ],
      [
        "离",
        "lí",
        "be from",
        "离",
        null,
        "cách"
      ],
      [
        "走路",
        "zǒulù",
        "walk",
        "走路",
        null,
        "đi bộ"
      ]
    ],
    "grammar": [
      "Distance with 离",
      "Place A 离 Place B + adjective",
      "Use 离 to say how far one place is from another."
    ],
    "grammar_vi": [
      "Nói khoảng cách với 离",
      "Địa điểm A 离 địa điểm B + tính từ",
      "Dùng 离 để nói một nơi cách một nơi khác bao xa."
    ],
    "build": [
      [
        "地铁站",
        "离",
        "这里",
        "很",
        "近"
      ],
      "The metro station is very near here."
    ],
    "build_vi": "Ga tàu điện ngầm cách đây rất gần.",
    "lines": [
      [
        "地铁站离这里远吗？",
        "Dìtiě zhàn lí zhèlǐ yuǎn ma?",
        "Is the metro station far from here?",
        "Ga tàu điện ngầm cách đây có xa không?"
      ],
      [
        "不远，走路五分钟就到。",
        "Bù yuǎn, zǒulù wǔ fēnzhōng jiù dào.",
        "No, it is five minutes on foot.",
        "Không xa, đi bộ năm phút là tới."
      ],
      [
        "路上要过几个站？",
        "Lùshang yào guò jǐ ge zhàn?",
        "How many stations do we pass?",
        "Trên đường phải qua mấy ga?"
      ],
      [
        "三个站，别担心，很近。",
        "Sān ge zhàn, bié dānxīn, hěn jìn.",
        "Three stations. Don't worry, it is near.",
        "Ba ga thôi, đừng lo, gần mà."
      ]
    ],
    "check": [
      1,
      "How long does it take on foot?",
      "Five minutes",
      "Three hours",
      "One station"
    ],
    "check_vi": [
      "Đi bộ mất bao lâu?",
      "Năm phút",
      "Ba tiếng",
      "Một ga"
    ]
  },
  {
    "id": "directions",
    "topic": "directions",
    "title": "找路 Find the way",
    "title_vi": "找路 Tìm đường",
    "host": "shisa",
    "icon": "map",
    "learner": "b",
    "words": [
      [
        "左",
        "zuǒ",
        "left",
        "左",
        null,
        "trái"
      ],
      [
        "右",
        "yòu",
        "right",
        "右",
        null,
        "phải"
      ],
      [
        "右边",
        "yòubian",
        "right side",
        "右边",
        null,
        "bên phải"
      ],
      [
        "后面",
        "hòumiàn",
        "behind",
        "后面",
        null,
        "phía sau"
      ],
      [
        "过",
        "guò",
        "cross/pass",
        "过马路",
        "verb",
        "băng qua"
      ],
      [
        "走",
        "zǒu",
        "go/walk",
        "走",
        null,
        "đi"
      ]
    ],
    "grammar": [
      "Directional commands",
      "先 + action, 然后 + action",
      "Give directions in sequence with 先…然后…."
    ],
    "grammar_vi": [
      "Câu chỉ đường",
      "先 + hành động, 然后 + hành động",
      "Nói các bước theo thứ tự bằng 先…然后…."
    ],
    "build": [
      [
        "先",
        "走",
        "到",
        "右边",
        "，再",
        "过",
        "马路"
      ],
      "First walk to the right, then cross the street."
    ],
    "build_vi": "Trước tiên đi sang bên phải, rồi băng qua đường.",
    "lines": [
      [
        "请问，邮局怎么走？",
        "Qǐngwèn, yóujú zěnme zǒu?",
        "Excuse me, how do I get to the post office?",
        "Xin hỏi đi đến bưu điện thế nào?"
      ],
      [
        "先往左走，再往右走。",
        "Xiān wǎng zuǒ zǒu, zài wǎng yòu zǒu.",
        "First go left, then go right.",
        "Trước tiên đi sang trái, rồi sang phải."
      ],
      [
        "过马路以后，邮局在右边吗？",
        "Guò mǎlù yǐhòu, yóujú zài yòubian ma?",
        "After crossing the street, is it on the right?",
        "Qua đường rồi bưu điện ở bên phải à?"
      ],
      [
        "对，在那栋楼后面。",
        "Duì, zài nà dòng lóu hòumiàn.",
        "Yes, behind that building.",
        "Đúng, ở phía sau tòa nhà kia."
      ]
    ],
    "check": [
      3,
      "Where is the post office?",
      "Behind the building",
      "On the left",
      "Across from the station"
    ],
    "check_vi": [
      "Bưu điện ở đâu?",
      "Sau tòa nhà",
      "Bên trái",
      "Đối diện nhà ga"
    ]
  },
  {
    "id": "building",
    "topic": "directions",
    "title": "在大楼里 In a building",
    "title_vi": "在大楼里 Trong tòa nhà",
    "host": "chiikawa",
    "icon": "map",
    "learner": "a",
    "words": [
      [
        "楼",
        "lóu",
        "floor/building",
        "楼",
        null,
        "tầng/tòa nhà"
      ],
      [
        "间",
        "jiān",
        "measure word for rooms",
        "间",
        null,
        "lượng từ phòng"
      ],
      [
        "上面",
        "shàngmiàn",
        "above/upstairs",
        "上面",
        null,
        "phía trên"
      ],
      [
        "下面",
        "xiàmiàn",
        "below/downstairs",
        "下面",
        null,
        "phía dưới"
      ],
      [
        "面",
        "miàn",
        "side/surface",
        "面",
        null,
        "phía"
      ],
      [
        "洗手间",
        "xǐshǒujiān",
        "restroom",
        "洗手间",
        null,
        "nhà vệ sinh"
      ]
    ],
    "grammar": [
      "Location with 在",
      "Subject + 在 + place",
      "Put 在 before the place to say where something is."
    ],
    "grammar_vi": [
      "Nói vị trí với 在",
      "Chủ ngữ + 在 + địa điểm",
      "Đặt 在 trước địa điểm để nói vật/người ở đâu."
    ],
    "build": [
      [
        "洗手间",
        "在",
        "楼",
        "下面"
      ],
      "The restroom is downstairs."
    ],
    "build_vi": "Nhà vệ sinh ở dưới tầng.",
    "lines": [
      [
        "请问，洗手间在哪儿？",
        "Qǐngwèn, xǐshǒujiān zài nǎr?",
        "Excuse me, where is the restroom?",
        "Xin hỏi nhà vệ sinh ở đâu?"
      ],
      [
        "在一楼。你看，地图下面有洗手间的标志。",
        "Zài yì lóu. Nǐ kàn, dìtú xiàmiàn yǒu xǐshǒujiān de biāozhì.",
        "On the first floor. Look, there is a restroom symbol at the bottom of the map.",
        "Ở tầng một. Bạn nhìn này, phía dưới bản đồ có ký hiệu nhà vệ sinh."
      ],
      [
        "上面有几间教室？",
        "Shàngmiàn yǒu jǐ jiān jiàoshì?",
        "How many classrooms are upstairs?",
        "Phía trên có mấy phòng học?"
      ],
      [
        "上面有三间教室。",
        "Shàngmiàn yǒu sān jiān jiàoshì.",
        "There are three classrooms upstairs.",
        "Tầng trên có ba phòng học."
      ]
    ],
    "check": [
      1,
      "Which floor is the restroom on?",
      "First floor",
      "Second floor",
      "Third floor"
    ],
    "check_vi": [
      "Nhà vệ sinh nằm ở tầng mấy?",
      "Tầng một",
      "Tầng hai",
      "Tầng ba"
    ]
  },
  {
    "id": "come-go",
    "topic": "routine",
    "title": "进来还是出去 Come in or go out",
    "title_vi": "进来还是出去 Vào hay ra",
    "host": "kani",
    "icon": "door",
    "learner": "a",
    "words": [
      [
        "出来",
        "chūlái",
        "come out",
        "出来",
        null,
        "đi ra đây"
      ],
      [
        "出去",
        "chūqù",
        "go out",
        "出去",
        null,
        "đi ra kia"
      ],
      [
        "进来",
        "jìnlái",
        "come in",
        "进来",
        null,
        "đi vào đây"
      ],
      [
        "进去",
        "jìnqù",
        "go in",
        "进去",
        null,
        "đi vào kia"
      ],
      [
        "过来",
        "guòlái",
        "come over",
        "过来",
        null,
        "lại đây"
      ],
      [
        "过去",
        "guòqù",
        "go over",
        "过去",
        null,
        "sang kia"
      ]
    ],
    "grammar": [
      "来 and 去 directions",
      "Verb + 来/去",
      "来 points toward the speaker; 去 points away from the speaker."
    ],
    "grammar_vi": [
      "Hướng với 来 và 去",
      "Động từ + 来/去",
      "来 hướng về người nói, 去 hướng ra xa người nói."
    ],
    "build": [
      [
        "你",
        "进来",
        "坐",
        "吧"
      ],
      "Come in and sit down."
    ],
    "build_vi": "Bạn vào đây ngồi nhé.",
    "lines": [
      [
        "我在门口，你出来一下。",
        "Wǒ zài ménkǒu, nǐ chūlái yíxià.",
        "I am at the door; come out for a moment.",
        "Mình ở cửa, bạn ra đây một chút."
      ],
      [
        "好，我马上出来。",
        "Hǎo, wǒ mǎshàng chūlái.",
        "Okay, I am coming out now.",
        "Được, mình ra ngay."
      ],
      [
        "你要进去拿东西吗？",
        "Nǐ yào jìnqù ná dōngxi ma?",
        "Are you going in to get something?",
        "Bạn vào trong lấy đồ à?"
      ],
      [
        "不用，你过来吧，我们一起出去。",
        "Bú yòng, nǐ guòlái ba, wǒmen yìqǐ chūqù.",
        "No, come over; we will go out together.",
        "Không cần, bạn lại đây, mình cùng ra ngoài."
      ]
    ],
    "check": [
      3,
      "What will they do together?",
      "Go outside",
      "Go inside",
      "Stay at the door"
    ],
    "check_vi": [
      "Họ sẽ cùng làm gì?",
      "Ra ngoài",
      "Vào trong",
      "Ở cửa"
    ]
  },
  {
    "id": "stairs",
    "topic": "directions",
    "title": "上下楼 Go up and down",
    "title_vi": "上下楼 Lên xuống tầng",
    "host": "rakko",
    "icon": "arrow",
    "learner": "a",
    "words": [
      [
        "上来",
        "shànglái",
        "come up",
        "上来",
        null,
        "lên đây"
      ],
      [
        "上去",
        "shàngqù",
        "go up",
        "上去",
        null,
        "lên kia"
      ],
      [
        "下来",
        "xiàlái",
        "come down",
        "下来",
        null,
        "xuống đây"
      ],
      [
        "下去",
        "xiàqù",
        "go down",
        "下去",
        null,
        "xuống kia"
      ],
      [
        "出",
        "chū",
        "exit/leave",
        "出",
        null,
        "ra"
      ],
      [
        "进",
        "jìn",
        "enter",
        "进",
        null,
        "vào"
      ]
    ],
    "grammar": [
      "Direction after a verb",
      "Verb + direction complement",
      "Add 来 or 去 to show whether movement comes toward or away from the speaker."
    ],
    "grammar_vi": [
      "Bổ ngữ chỉ hướng",
      "Động từ + 来/去",
      "Thêm 来 hoặc 去 để chỉ chuyển động về phía người nói hay ra xa."
    ],
    "build": [
      [
        "请",
        "进",
        "来",
        "坐"
      ],
      "Please come in and sit."
    ],
    "build_vi": "Mời vào đây ngồi.",
    "lines": [
      [
        "你在楼下吗？上来喝茶吧。",
        "Nǐ zài lóuxià ma? Shànglái hē chá ba.",
        "Are you downstairs? Come up for tea.",
        "Bạn ở dưới tầng à? Lên đây uống trà nhé."
      ],
      [
        "好，我马上上去。",
        "Hǎo, wǒ mǎshàng shàngqù.",
        "Okay, I am coming up now.",
        "Được, mình lên ngay."
      ],
      [
        "外卖到了，我下去拿。",
        "Wàimài dào le, wǒ xiàqù ná.",
        "The delivery arrived; I will go down to get it.",
        "Đồ giao đến rồi, mình xuống lấy."
      ],
      [
        "门开着，你直接进来。",
        "Mén kāizhe, nǐ zhíjiē jìnlái.",
        "The door is open; come straight in.",
        "Cửa đang mở, bạn cứ vào đây."
      ]
    ],
    "check": [
      2,
      "Why will the speaker go downstairs?",
      "To get the delivery",
      "To drink tea",
      "To leave the building"
    ],
    "check_vi": [
      "Vì sao người nói xuống tầng?",
      "Để lấy đồ giao",
      "Để uống trà",
      "Để rời tòa nhà"
    ]
  },
  {
    "id": "travel",
    "topic": "travel",
    "title": "酒店和门票 Travel plans",
    "title_vi": "酒店和门票 Kế hoạch du lịch",
    "host": "momonga",
    "icon": "plane",
    "learner": "b",
    "words": [
      [
        "旅游",
        "lǚyóu",
        "travel",
        "旅游",
        null,
        "du lịch"
      ],
      [
        "酒店",
        "jiǔdiàn",
        "hotel",
        "酒店",
        null,
        "khách sạn"
      ],
      [
        "门票",
        "ménpiào",
        "entrance ticket",
        "门票",
        null,
        "vé vào cửa"
      ],
      [
        "回去",
        "huíqù",
        "go back",
        "回去",
        null,
        "quay về"
      ],
      [
        "出门",
        "chūmén",
        "go out",
        "出门",
        null,
        "ra khỏi nhà"
      ],
      [
        "万",
        "wàn",
        "ten thousand",
        "万",
        null,
        "vạn"
      ]
    ],
    "grammar": [
      "Plan with 要",
      "Subject + 要 + verb",
      "Use 要 for a planned or needed action."
    ],
    "grammar_vi": [
      "Nói dự định với 要",
      "Chủ ngữ + 要 + động từ",
      "Dùng 要 cho hành động dự định hoặc cần làm."
    ],
    "build": [
      [
        "我们",
        "要",
        "去",
        "旅游"
      ],
      "We are going to travel."
    ],
    "build_vi": "Chúng mình sẽ đi du lịch.",
    "lines": [
      [
        "你们什么时候出门旅游？",
        "Nǐmen shénme shíhou chūmén lǚyóu?",
        "When are you leaving to travel?",
        "Các bạn ra khỏi nhà đi du lịch khi nào?"
      ],
      [
        "星期六。酒店和门票都订好了。",
        "Xīngqīliù. Jiǔdiàn hé ménpiào dōu dìng hǎo le.",
        "Saturday. The hotel and tickets are booked.",
        "Thứ bảy. Khách sạn và vé đều đặt xong rồi."
      ],
      [
        "门票多少钱？",
        "Ménpiào duōshao qián?",
        "How much are the tickets?",
        "Vé vào cửa bao nhiêu tiền?"
      ],
      [
        "门票两百块，整个旅行不到一万块。我们晚上回去。",
        "Ménpiào liǎng bǎi kuài, zhěng ge lǚxíng bú dào yí wàn kuài. Wǒmen wǎnshang huíqù.",
        "The entrance ticket is 200 yuan; the whole trip is under ten thousand. We go back in the evening.",
        "Vé vào cửa 200 tệ, cả chuyến đi chưa đến một vạn. Tối chúng mình quay về."
      ]
    ],
    "check": [
      3,
      "When will they go back?",
      "In the evening",
      "On Saturday morning",
      "After one year"
    ],
    "check_vi": [
      "Họ quay về khi nào?",
      "Buổi tối",
      "Sáng thứ bảy",
      "Sau một năm"
    ]
  },
  {
    "id": "clothes",
    "topic": "shopping",
    "title": "买裤子 Buy trousers",
    "title_vi": "买裤子 Mua quần",
    "host": "yoroi",
    "icon": "bag",
    "learner": "b",
    "words": [
      [
        "白色",
        "báisè",
        "white",
        "白色",
        null,
        "màu trắng"
      ],
      [
        "绿色",
        "lǜsè",
        "green",
        "绿色",
        null,
        "màu xanh lá"
      ],
      [
        "裤子",
        "kùzi",
        "trousers",
        "裤子",
        null,
        "quần"
      ],
      [
        "条",
        "tiáo",
        "measure word for long items",
        "条",
        null,
        "lượng từ đồ dài"
      ],
      [
        "商场",
        "shāngchǎng",
        "shopping mall",
        "商场",
        null,
        "trung tâm mua sắm"
      ],
      [
        "花",
        "huā",
        "spend (money)",
        "花钱",
        "spend",
        "tiêu tiền"
      ]
    ],
    "grammar": [
      "Measure word 条",
      "一条 + long item",
      "Use 条 for trousers and other long, flexible objects."
    ],
    "grammar_vi": [
      "Lượng từ 条",
      "一条 + đồ dài",
      "Dùng 条 cho quần và vật dài, mềm."
    ],
    "build": [
      [
        "这",
        "条",
        "白色",
        "裤子",
        "多少钱"
      ],
      "How much are these white trousers?"
    ],
    "build_vi": "Chiếc quần trắng này bao nhiêu tiền?",
    "lines": [
      [
        "我们去商场买裤子吧。",
        "Wǒmen qù shāngchǎng mǎi kùzi ba.",
        "Let's go to the mall to buy trousers.",
        "Mình đi trung tâm mua sắm mua quần nhé."
      ],
      [
        "你喜欢白色还是绿色？",
        "Nǐ xǐhuan báisè háishi lǜsè?",
        "Do you like white or green?",
        "Bạn thích màu trắng hay xanh lá?"
      ],
      [
        "绿色好看，但是我不想花太多钱。",
        "Lǜsè hǎokàn, dànshì wǒ bù xiǎng huā tài duō qián.",
        "Green is nice, but I don't want to spend too much.",
        "Màu xanh đẹp, nhưng mình không muốn tiêu quá nhiều."
      ],
      [
        "这条白色裤子便宜，买它吧。",
        "Zhè tiáo báisè kùzi piányi, mǎi tā ba.",
        "These white trousers are cheap; let's buy them.",
        "Chiếc quần trắng này rẻ, mua nó nhé."
      ]
    ],
    "check": [
      3,
      "Which trousers are cheap?",
      "The white trousers",
      "The green trousers",
      "All the trousers"
    ],
    "check_vi": [
      "Quần nào rẻ?",
      "Quần trắng",
      "Quần xanh",
      "Tất cả quần"
    ]
  },
  {
    "id": "park-picnic",
    "topic": "food",
    "title": "公园野餐 Picnic in the park",
    "title_vi": "公园野餐 Dã ngoại ở công viên",
    "host": "kurimanju",
    "icon": "food",
    "learner": "a",
    "words": [
      [
        "花",
        "huā",
        "flower",
        "一朵花",
        "flower",
        "hoa"
      ],
      [
        "鸟",
        "niǎo",
        "bird",
        "鸟",
        null,
        "chim"
      ],
      [
        "鱼",
        "yú",
        "fish",
        "鱼",
        null,
        "cá"
      ],
      [
        "肉",
        "ròu",
        "meat",
        "肉",
        null,
        "thịt"
      ],
      [
        "绿茶",
        "lǜchá",
        "green tea",
        "绿茶",
        null,
        "trà xanh"
      ],
      [
        "包",
        "bāo",
        "bag",
        "包",
        null,
        "túi"
      ]
    ],
    "grammar": [
      "There is with 有",
      "Place + 有 + noun",
      "Use 有 after a place to say what it contains."
    ],
    "grammar_vi": [
      "Nói có với 有",
      "Địa điểm + 有 + danh từ",
      "Dùng 有 sau địa điểm để nói nơi đó có gì."
    ],
    "build": [
      [
        "公园",
        "里",
        "有",
        "很多",
        "鸟"
      ],
      "There are many birds in the park."
    ],
    "build_vi": "Trong công viên có nhiều chim.",
    "lines": [
      [
        "公园里有花和很多鸟。",
        "Gōngyuán lǐ yǒu huā hé hěn duō niǎo.",
        "There are flowers and many birds in the park.",
        "Trong công viên có hoa và nhiều chim."
      ],
      [
        "我带了鱼和肉，在包里。",
        "Wǒ dài le yú hé ròu, zài bāo lǐ.",
        "I brought fish and meat; they are in the bag.",
        "Mình mang cá và thịt, ở trong túi."
      ],
      [
        "你喝绿茶吗？",
        "Nǐ hē lǜchá ma?",
        "Do you drink green tea?",
        "Bạn uống trà xanh không?"
      ],
      [
        "喝，谢谢。我们找个地方坐吧。",
        "Hē, xièxie. Wǒmen zhǎo ge dìfang zuò ba.",
        "Yes, thanks. Let's find somewhere to sit.",
        "Có, cảm ơn. Mình tìm chỗ ngồi nhé."
      ]
    ],
    "check": [
      1,
      "What food is in the bag?",
      "Fish and meat",
      "Flowers and birds",
      "Green tea"
    ],
    "check_vi": [
      "Trong túi có đồ ăn gì?",
      "Cá và thịt",
      "Hoa và chim",
      "Trà xanh"
    ]
  },
  {
    "id": "school",
    "topic": "school",
    "title": "开学准备 Back to school",
    "title_vi": "开学准备 Chuẩn bị khai giảng",
    "host": "chiikawa",
    "icon": "pencil",
    "learner": "b",
    "words": [
      [
        "班",
        "bān",
        "class",
        "班",
        null,
        "lớp"
      ],
      [
        "高中",
        "gāozhōng",
        "high school",
        "高中",
        null,
        "trung học phổ thông"
      ],
      [
        "开学",
        "kāixué",
        "school starts",
        "开学",
        null,
        "khai giảng"
      ],
      [
        "考",
        "kǎo",
        "take an exam",
        "考",
        null,
        "thi"
      ],
      [
        "笔",
        "bǐ",
        "pen",
        "笔",
        null,
        "bút"
      ],
      [
        "教",
        "jiāo",
        "teach",
        "教",
        null,
        "dạy"
      ]
    ],
    "grammar": [
      "快…了 for something imminent",
      "Subject + 快 + verb + 了",
      "Use 快…了 to say something will happen soon."
    ],
    "grammar_vi": [
      "Nói việc sắp xảy ra với 快…了",
      "Chủ ngữ + 快 + động từ + 了",
      "Dùng 快…了 để nói một việc sắp xảy ra."
    ],
    "build": [
      [
        "开学",
        "快",
        "到了",
        "，我",
        "要买",
        "一支笔"
      ],
      "School is about to start, so I need to buy a pen."
    ],
    "build_vi": "Sắp khai giảng rồi, nên mình cần mua một chiếc bút.",
    "lines": [
      [
        "你在哪个班上课？",
        "Nǐ zài nǎ ge bān shàngkè?",
        "Which class are you in?",
        "Bạn học lớp nào?"
      ],
      [
        "我在高中二班，快开学了。",
        "Wǒ zài gāozhōng èr bān, kuài kāixué le.",
        "I am in high school class two; school starts soon.",
        "Mình ở lớp 2 trung học, sắp khai giảng rồi."
      ],
      [
        "老师教什么？",
        "Lǎoshī jiāo shénme?",
        "What does the teacher teach?",
        "Thầy cô dạy gì?"
      ],
      [
        "我们先学中文，下周考一次。",
        "Wǒmen xiān xué Zhōngwén, xià zhōu kǎo yí cì.",
        "We learn Chinese first and take a test next week.",
        "Bọn mình học tiếng Trung trước, tuần sau thi một lần."
      ]
    ],
    "check": [
      3,
      "When is the test?",
      "Next week",
      "Today",
      "When school starts"
    ],
    "check_vi": [
      "Khi nào thi?",
      "Tuần sau",
      "Hôm nay",
      "Khi khai giảng"
    ]
  },
  {
    "id": "introductions",
    "topic": "social",
    "title": "认识新朋友 Meet someone",
    "title_vi": "认识新朋友 Làm quen bạn mới",
    "host": "usagi",
    "icon": "talk",
    "learner": "a",
    "words": [
      [
        "姓",
        "xìng",
        "surname/be surnamed",
        "姓",
        null,
        "họ"
      ],
      [
        "姓名",
        "xìngmíng",
        "full name",
        "姓名",
        null,
        "họ tên"
      ],
      [
        "名",
        "míng",
        "name/famous",
        "名",
        null,
        "tên"
      ],
      [
        "介绍",
        "jièshào",
        "introduce",
        "介绍",
        null,
        "giới thiệu"
      ],
      [
        "个子",
        "gèzi",
        "height/build",
        "个子",
        null,
        "vóc người"
      ],
      [
        "高",
        "gāo",
        "tall/high",
        "高",
        null,
        "cao"
      ]
    ],
    "grammar": [
      "Questions with 什么",
      "你姓什么？/你叫什么名字？",
      "Use 姓 for surname and 名字 for a person's name."
    ],
    "grammar_vi": [
      "Hỏi tên với 什么",
      "你姓什么？/你叫什么名字？",
      "Dùng 姓 hỏi họ và 名字 hỏi tên của một người."
    ],
    "build": [
      [
        "你",
        "姓",
        "什么"
      ],
      "What is your surname?"
    ],
    "build_vi": "Bạn họ gì?",
    "lines": [
      [
        "你好，我姓阮，你叫什么名字？",
        "Nǐ hǎo, wǒ xìng Ruǎn, nǐ jiào shénme míngzi?",
        "Hi, my surname is Nguyễn. What is your name?",
        "Chào bạn, mình họ Nguyễn, bạn tên gì?"
      ],
      [
        "我叫林。我的姓名是林美。",
        "Wǒ jiào Lín. Wǒ de xìngmíng shì Lín Měi.",
        "I am Lin. My full name is Lin Mei.",
        "Mình tên Lâm. Họ tên mình là Lâm Mỹ."
      ],
      [
        "我来介绍一下，这是我的同学。",
        "Wǒ lái jièshào yíxià, zhè shì wǒ de tóngxué.",
        "Let me introduce my classmate.",
        "Để mình giới thiệu, đây là bạn cùng lớp."
      ],
      [
        "她个子很高，也很友好。",
        "Tā gèzi hěn gāo, yě hěn yǒuhǎo.",
        "She is tall and very friendly.",
        "Bạn ấy cao và rất thân thiện."
      ]
    ],
    "check": [
      3,
      "What is the classmate like?",
      "Tall and friendly",
      "Short and quiet",
      "A teacher"
    ],
    "check_vi": [
      "Bạn cùng lớp thế nào?",
      "Cao và thân thiện",
      "Thấp và ít nói",
      "Là giáo viên"
    ]
  },
  {
    "id": "family",
    "topic": "family",
    "title": "我的家人 My family",
    "title_vi": "Gia đình của tôi",
    "host": "hachiware",
    "icon": "talk",
    "learner": "b",
    "words": [
      [
        "奶奶",
        "nǎinai",
        "grandmother",
        null,
        null,
        "bà"
      ],
      [
        "男孩儿",
        "nánháir",
        "boy",
        null,
        null,
        "bé trai"
      ],
      [
        "女孩儿",
        "nǚháir",
        "girl",
        null,
        null,
        "bé gái"
      ],
      [
        "小孩儿",
        "xiǎoháir",
        "child",
        null,
        null,
        "trẻ em"
      ],
      [
        "妻子",
        "qīzi",
        "wife",
        null,
        null,
        "vợ"
      ],
      [
        "丈夫",
        "zhàngfu",
        "husband",
        null,
        null,
        "chồng"
      ]
    ],
    "grammar": [
      "Describe family relationships",
      "这是 + person + 的 + relation",
      "Use 的 to show who a person is in relation to you."
    ],
    "grammar_vi": [
      "Giới thiệu quan hệ gia đình",
      "这是 + người + 的 + quan hệ",
      "Dùng 的 để nói quan hệ của một người với bạn."
    ],
    "build": [
      [
        "她",
        "是",
        "我",
        "的",
        "妻子"
      ],
      "She is my wife."
    ],
    "build_vi": "Cô ấy là vợ tôi.",
    "lines": [
      [
        "这是我奶奶。",
        "Zhè shì wǒ nǎinai.",
        "This is my grandmother.",
        "Đây là bà tôi."
      ],
      [
        "那个男孩儿和女孩儿是她的孙子和孙女。",
        "Nàge nánháir hé nǚháir shì tā de sūnzi hé sūnnǚ.",
        "That boy and girl are her grandson and granddaughter.",
        "Cậu bé và cô bé kia là cháu trai và cháu gái của bà."
      ],
      [
        "这是我丈夫，旁边的小孩儿是我们的儿子。",
        "Zhè shì wǒ zhàngfu, pángbiān de xiǎoháir shì wǒmen de érzi.",
        "This is my husband, and the child beside him is our son.",
        "Đây là chồng mình, đứa trẻ bên cạnh là con trai chúng mình."
      ],
      [
        "我们一家人今天一起吃饭。",
        "Wǒmen yì jiā rén jīntiān yìqǐ chīfàn.",
        "Our family is eating together today.",
        "Hôm nay cả gia đình chúng tôi ăn cùng nhau."
      ]
    ],
    "check": [
      1,
      "Who are the two children?",
      "Her grandson and granddaughter",
      "Her parents",
      "Her friends"
    ],
    "check_vi": [
      1,
      "Hai đứa trẻ là ai?",
      "Cháu trai và cháu gái của bà",
      "Bố mẹ của bà",
      "Bạn của bà"
    ]
  },
  {
    "id": "pharmacy",
    "topic": "health",
    "title": "去药店 At the pharmacy",
    "title_vi": "Ở hiệu thuốc",
    "host": "chiikawa",
    "icon": "heart",
    "learner": "a",
    "words": [
      [
        "身体",
        "shēntǐ",
        "body; health",
        null,
        null,
        "cơ thể; sức khỏe"
      ],
      [
        "头",
        "tóu",
        "head",
        null,
        null,
        "đầu"
      ],
      [
        "眼睛",
        "yǎnjing",
        "eyes",
        null,
        null,
        "mắt"
      ],
      [
        "疼",
        "téng",
        "to hurt",
        null,
        null,
        "đau"
      ],
      [
        "药店",
        "yàodiàn",
        "pharmacy",
        null,
        null,
        "hiệu thuốc"
      ],
      [
        "坏",
        "huài",
        "bad; broken",
        null,
        null,
        "xấu; hỏng"
      ]
    ],
    "grammar": [
      "Say what hurts",
      "身体部位 + 疼",
      "Put 疼 after a body part to say it hurts."
    ],
    "grammar_vi": [
      "Nói chỗ bị đau",
      "Bộ phận cơ thể + 疼",
      "Đặt 疼 sau bộ phận cơ thể để nói chỗ đó đau."
    ],
    "build": [
      [
        "我",
        "的",
        "头",
        "很",
        "疼"
      ],
      "My head hurts a lot."
    ],
    "build_vi": "Đầu tôi rất đau.",
    "lines": [
      [
        "你的身体怎么样？",
        "Nǐ de shēntǐ zěnmeyàng?",
        "How are you feeling?",
        "Sức khỏe của bạn thế nào?"
      ],
      [
        "我的头和眼睛都疼。",
        "Wǒ de tóu hé yǎnjing dōu téng.",
        "My head and eyes both hurt.",
        "Đầu và mắt tôi đều đau."
      ],
      [
        "你的眼镜也坏了。我们先去药店吧。",
        "Nǐ de yǎnjìng yě huài le. Wǒmen xiān qù yàodiàn ba.",
        "Your glasses are broken too. Let’s go to the pharmacy first.",
        "Kính của bạn cũng hỏng rồi. Mình đi hiệu thuốc trước nhé."
      ],
      [
        "好，我今天想早点儿回家休息。",
        "Hǎo, wǒ jīntiān xiǎng zǎo diǎnr huí jiā xiūxi.",
        "Okay, I want to go home early to rest today.",
        "Ừ, hôm nay mình muốn về nhà sớm nghỉ ngơi."
      ]
    ],
    "check": [
      1,
      "What hurts?",
      "The head and eyes",
      "The hands and feet",
      "The stomach and ears"
    ],
    "check_vi": [
      1,
      "Chỗ nào đau?",
      "Đầu và mắt",
      "Tay và chân",
      "Bụng và tai"
    ]
  },
  {
    "id": "morning",
    "topic": "routine",
    "title": "早上的习惯 Morning routine",
    "title_vi": "Thói quen buổi sáng",
    "host": "usagi",
    "icon": "clock",
    "learner": "b",
    "words": [
      [
        "床",
        "chuáng",
        "bed",
        null,
        null,
        "giường"
      ],
      [
        "起来",
        "qǐlái",
        "to get up",
        null,
        null,
        "thức dậy"
      ],
      [
        "洗",
        "xǐ",
        "to wash",
        null,
        null,
        "rửa"
      ],
      [
        "每",
        "měi",
        "every",
        null,
        null,
        "mỗi"
      ],
      [
        "周",
        "zhōu",
        "week",
        null,
        null,
        "tuần"
      ],
      [
        "有时",
        "yǒushí",
        "sometimes",
        null,
        null,
        "đôi khi"
      ]
    ],
    "grammar": [
      "Talk about habits",
      "每 + time + 都 + action",
      "Use 每 with a time period for repeated habits."
    ],
    "grammar_vi": [
      "Nói thói quen",
      "每 + thời gian + 都 + hành động",
      "Dùng 每 với khoảng thời gian để nói việc lặp lại."
    ],
    "build": [
      [
        "我",
        "每",
        "周",
        "都",
        "洗",
        "床单"
      ],
      "I wash the sheets every week."
    ],
    "build_vi": "Mỗi tuần tôi đều giặt ga giường.",
    "lines": [
      [
        "你每天几点起来？",
        "Nǐ měitiān jǐ diǎn qǐlái?",
        "What time do you get up every day?",
        "Mỗi ngày bạn thức dậy lúc mấy giờ?"
      ],
      [
        "我从床上起来以后先洗脸。",
        "Wǒ cóng chuáng shàng qǐlái yǐhòu xiān xǐ liǎn.",
        "After getting out of bed I wash my face first.",
        "Sau khi rời giường tôi rửa mặt trước."
      ],
      [
        "我每周洗一次床单。",
        "Wǒ měi zhōu xǐ yí cì chuángdān.",
        "I wash the sheets once a week.",
        "Mỗi tuần tôi giặt ga giường một lần."
      ],
      [
        "我有时周末起来得很晚。",
        "Wǒ yǒushí zhōumò qǐlái de hěn wǎn.",
        "Sometimes I get up very late on weekends.",
        "Đôi khi cuối tuần tôi dậy rất muộn."
      ]
    ],
    "check": [
      2,
      "How often are the sheets washed?",
      "Once a week",
      "Every day",
      "Once a month"
    ],
    "check_vi": [
      2,
      "Ga giường được giặt bao lâu một lần?",
      "Mỗi tuần một lần",
      "Mỗi ngày",
      "Mỗi tháng một lần"
    ]
  },
  {
    "id": "exercise",
    "topic": "hobbies",
    "title": "一起运动 Exercise together",
    "title_vi": "Cùng nhau tập thể dục",
    "host": "rakko",
    "icon": "run",
    "learner": "a",
    "words": [
      [
        "跑",
        "pǎo",
        "to run",
        null,
        null,
        "chạy"
      ],
      [
        "跑步",
        "pǎobù",
        "to jog",
        null,
        null,
        "chạy bộ"
      ],
      [
        "游",
        "yóu",
        "to swim; travel in water",
        null,
        null,
        "bơi"
      ],
      [
        "游泳",
        "yóuyǒng",
        "to swim",
        null,
        null,
        "bơi lội"
      ],
      [
        "快",
        "kuài",
        "fast; soon",
        null,
        null,
        "nhanh; sắp"
      ],
      [
        "动",
        "dòng",
        "to move; activity",
        null,
        null,
        "vận động"
      ]
    ],
    "grammar": [
      "Describe how fast",
      "跑得 + adjective",
      "Use 得 after a verb to describe how the action is done."
    ],
    "grammar_vi": [
      "Mô tả tốc độ",
      "跑得 + tính từ",
      "Dùng 得 sau động từ để mô tả cách làm."
    ],
    "build": [
      [
        "我",
        "跑",
        "得",
        "很",
        "快"
      ],
      "I run very fast."
    ],
    "build_vi": "Tôi chạy bộ rất nhanh.",
    "lines": [
      [
        "你想跑步还是游泳？",
        "Nǐ xiǎng pǎobù háishi yóuyǒng?",
        "Do you want to jog or swim?",
        "Bạn muốn chạy bộ hay bơi?"
      ],
      [
        "我想游泳，今天太热了。",
        "Wǒ xiǎng yóuyǒng, jīntiān tài rè le.",
        "I want to swim; it is too hot today.",
        "Tôi muốn bơi, hôm nay nóng quá."
      ],
      [
        "你跑得很快，我跟不上。",
        "Nǐ pǎo de hěn kuài, wǒ gēn bu shàng.",
        "You run very fast; I can't keep up.",
        "Bạn chạy nhanh quá, tôi không theo kịp."
      ],
      [
        "多运动对身体好。",
        "Duō yùndòng duì shēntǐ hǎo.",
        "More exercise is good for your health.",
        "Vận động nhiều tốt cho sức khỏe."
      ]
    ],
    "check": [
      1,
      "Why does the speaker want to swim?",
      "It is hot",
      "It is raining",
      "They are tired"
    ],
    "check_vi": [
      1,
      "Vì sao người nói muốn bơi?",
      "Vì trời nóng",
      "Vì trời mưa",
      "Vì họ mệt"
    ]
  },
  {
    "id": "online",
    "topic": "technology",
    "title": "网上找资料 Online research",
    "title_vi": "Tìm thông tin trên mạng",
    "host": "kani",
    "icon": "talk",
    "learner": "b",
    "words": [
      [
        "上网",
        "shàngwǎng",
        "to go online",
        null,
        null,
        "lên mạng"
      ],
      [
        "网上",
        "wǎngshang",
        "online; on the internet",
        null,
        null,
        "trên mạng"
      ],
      [
        "告诉",
        "gàosu",
        "to tell",
        null,
        null,
        "nói cho biết"
      ],
      [
        "让",
        "ràng",
        "to let; make",
        null,
        null,
        "để; khiến"
      ],
      [
        "自己",
        "zìjǐ",
        "oneself",
        null,
        null,
        "bản thân"
      ],
      [
        "正",
        "zhèng",
        "just; right now",
        null,
        null,
        "đang"
      ]
    ],
    "grammar": [
      "Say what is happening now",
      "正在 + verb",
      "正在 marks an action that is happening right now."
    ],
    "grammar_vi": [
      "Nói việc đang diễn ra",
      "正在 + động từ",
      "正在 đánh dấu hành động đang xảy ra ngay lúc nói."
    ],
    "build": [
      [
        "我",
        "正",
        "在",
        "网上",
        "找",
        "资料"
      ],
      "I am looking for information online right now."
    ],
    "build_vi": "Bây giờ tôi đang tìm thông tin trên mạng.",
    "lines": [
      [
        "你在做什么？",
        "Nǐ zài zuò shénme?",
        "What are you doing?",
        "Bạn đang làm gì?"
      ],
      [
        "我正上网找旅行资料。",
        "Wǒ zhèng shàngwǎng zhǎo lǚxíng zīliào.",
        "I am online looking for travel information.",
        "Tôi đang lên mạng tìm thông tin du lịch."
      ],
      [
        "网上的信息很多，告诉我哪个可靠。",
        "Wǎngshang de xìnxī hěn duō, gàosu wǒ nǎge kěkào.",
        "There is lots of information online; tell me which is reliable.",
        "Thông tin trên mạng rất nhiều, nói tôi biết cái nào đáng tin."
      ],
      [
        "先让自己看清楚，再决定。",
        "Xiān ràng zìjǐ kàn qīngchu, zài juédìng.",
        "Let yourself look carefully first, then decide.",
        "Hãy tự xem kỹ trước rồi quyết định."
      ]
    ],
    "check": [
      1,
      "What is being searched for?",
      "Travel information",
      "A job",
      "A restaurant"
    ],
    "check_vi": [
      1,
      "Đang tìm gì?",
      "Thông tin du lịch",
      "Việc làm",
      "Nhà hàng"
    ]
  },
  {
    "id": "friends",
    "topic": "social",
    "title": "和朋友聊天 Chat with friends",
    "title_vi": "Trò chuyện với bạn",
    "host": "momonga",
    "icon": "talk",
    "learner": "a",
    "words": [
      [
        "啊",
        "a",
        "sentence-final particle",
        null,
        null,
        "à; nhỉ"
      ],
      [
        "笑",
        "xiào",
        "to laugh; smile",
        null,
        null,
        "cười"
      ],
      [
        "快乐",
        "kuàilè",
        "happy",
        null,
        null,
        "vui vẻ"
      ],
      [
        "希望",
        "xīwàng",
        "to hope",
        null,
        null,
        "hy vọng"
      ],
      [
        "有意思",
        "yǒu yìsi",
        "interesting",
        null,
        null,
        "thú vị"
      ],
      [
        "没意思",
        "méi yìsi",
        "not interesting",
        null,
        null,
        "không thú vị"
      ]
    ],
    "grammar": [
      "React naturally",
      "是吗？/啊！",
      "Short reactions with 吗 and 啊 make friendly conversation natural."
    ],
    "grammar_vi": [
      "Phản hồi tự nhiên",
      "是吗？/啊！",
      "Câu phản hồi ngắn với 吗 và 啊 làm cuộc trò chuyện thân thiện hơn."
    ],
    "build": [
      [
        "希望",
        "你",
        "每天",
        "都",
        "快乐"
      ],
      "I hope you are happy every day."
    ],
    "build_vi": "Mong bạn mỗi ngày đều vui vẻ.",
    "lines": [
      [
        "这个故事真有意思啊！",
        "Zhège gùshi zhēn yǒu yìsi a!",
        "This story is really interesting!",
        "Câu chuyện này thú vị thật đấy!"
      ],
      [
        "是吗？我听了就笑。",
        "Shì ma? Wǒ tīng le jiù xiào.",
        "Really? I laughed as soon as I heard it.",
        "Thật à? Nghe xong tôi đã cười."
      ],
      [
        "今天过得很快乐，希望明天也一样。",
        "Jīntiān guò de hěn kuàilè, xīwàng míngtiān yě yíyàng.",
        "Today was happy; I hope tomorrow is the same.",
        "Hôm nay rất vui, hy vọng ngày mai cũng vậy."
      ],
      [
        "这部电影没意思，我们换一部吧。",
        "Zhè bù diànyǐng méi yìsi, wǒmen huàn yí bù ba.",
        "This film is boring. Let’s switch to another one.",
        "Bộ phim này chán quá. Mình đổi sang phim khác nhé."
      ]
    ],
    "check": [
      0,
      "How does the speaker describe the story?",
      "Interesting",
      "Difficult",
      "Long"
    ],
    "check_vi": [
      0,
      "Người nói mô tả câu chuyện thế nào?",
      "Thú vị",
      "Khó",
      "Dài"
    ]
  },
  {
    "id": "opinions",
    "topic": "social",
    "title": "为什么这样说 Why say it this way",
    "title_vi": "Vì sao nói như vậy",
    "host": "yoroi",
    "icon": "talk",
    "learner": "b",
    "words": [
      [
        "意思",
        "yìsi",
        "meaning; idea",
        null,
        null,
        "ý nghĩa; ý"
      ],
      [
        "为什么",
        "wèi shénme",
        "why",
        null,
        null,
        "tại sao"
      ],
      [
        "那么",
        "nàme",
        "so; that",
        null,
        null,
        "vậy; như thế"
      ],
      [
        "那样",
        "nàyàng",
        "that way",
        null,
        null,
        "như thế kia"
      ],
      [
        "这么",
        "zhème",
        "so; this way",
        null,
        null,
        "thế này"
      ],
      [
        "这样",
        "zhèyàng",
        "this way; like this",
        null,
        null,
        "như thế này"
      ]
    ],
    "grammar": [
      "Ask why and explain how",
      "为什么 + question; 这样/那样 + verb",
      "Use 为什么 to ask a reason and 这样 or 那样 to point to a way of doing something."
    ],
    "grammar_vi": [
      "Hỏi lý do và cách làm",
      "为什么 + câu hỏi; 这样/那样 + động từ",
      "Dùng 为什么 để hỏi lý do và 这样 hoặc 那样 để chỉ cách làm."
    ],
    "build": [
      [
        "你",
        "为什么",
        "这么",
        "说"
      ],
      "Why do you say it this way?"
    ],
    "build_vi": "Tại sao bạn nói như thế này?",
    "lines": [
      [
        "你为什么这样做？",
        "Nǐ wèishénme zhèyàng zuò?",
        "Why do you do it this way?",
        "Tại sao bạn làm như thế này?"
      ],
      [
        "因为这样说，意思更清楚。",
        "Yīnwèi zhèyàng shuō, yìsi gèng qīngchu.",
        "Because saying it this way makes the meaning clearer.",
        "Vì nói thế này thì ý nghĩa rõ ràng hơn."
      ],
      [
        "那么那样做也可以吗？",
        "Nàme nàyàng zuò yě kěyǐ ma?",
        "Then can we do it that way too?",
        "Vậy làm như thế kia cũng được à?"
      ],
      [
        "可以，这样更简单。",
        "Kěyǐ, zhèyàng gèng jiǎndān.",
        "Yes, this way is simpler.",
        "Được, làm thế này đơn giản hơn."
      ]
    ],
    "check": [
      1,
      "Why does the speaker choose this way?",
      "The meaning is clear",
      "It is expensive",
      "It is faster"
    ],
    "check_vi": [
      1,
      "Vì sao người nói chọn cách này?",
      "Vì ý nghĩa rõ",
      "Vì đắt",
      "Vì nhanh hơn"
    ]
  },
  {
    "id": "schedule",
    "topic": "routine",
    "title": "约个时间 Set a time",
    "title_vi": "Hẹn thời gian",
    "host": "usagi",
    "icon": "clock",
    "learner": "a",
    "words": [
      [
        "次",
        "cì",
        "time; occurrence",
        null,
        null,
        "lần"
      ],
      [
        "时",
        "shí",
        "time; hour",
        null,
        null,
        "thời gian; giờ"
      ],
      [
        "一会儿",
        "yíhuìr",
        "a little while",
        null,
        null,
        "một lát"
      ],
      [
        "等",
        "děng",
        "to wait",
        null,
        null,
        "đợi"
      ],
      [
        "点",
        "diǎn",
        "to order; point",
        null,
        "order/point",
        "gọi món; điểm"
      ],
      [
        "就",
        "jiù",
        "then; right away",
        null,
        null,
        "thì; ngay"
      ],
      [
        "手表",
        "shǒubiǎo",
        "wristwatch",
        null,
        null,
        "đồng hồ đeo tay"
      ]
    ],
    "grammar": [
      "Link a condition and result",
      "……以后，就……",
      "Use 以后 followed by 就 to say what happens next."
    ],
    "grammar_vi": [
      "Nối điều kiện và kết quả",
      "……以后，就……",
      "Dùng 以后 rồi 就 để nói việc xảy ra sau đó."
    ],
    "build": [
      [
        "你",
        "到了",
        "以后",
        "就",
        "告诉",
        "我"
      ],
      "Tell me as soon as you arrive."
    ],
    "build_vi": "Bạn đến nơi thì báo tôi ngay.",
    "lines": [
      [
        "你看一下手表，现在几点了？",
        "Nǐ kàn yíxià shǒubiǎo, xiànzài jǐ diǎn le?",
        "Look at your watch. What time is it now?",
        "Bạn xem đồng hồ một chút, bây giờ mấy giờ rồi?"
      ],
      [
        "六点。等我一会儿，我马上来。",
        "Liù diǎn. Děng wǒ yíhuìr, wǒ mǎshàng lái.",
        "Six o'clock. Wait a moment; I am coming now.",
        "Sáu giờ. Đợi tôi một lát, tôi đến ngay."
      ],
      [
        "好，等你来时，我再点菜。",
        "Hǎo, děng nǐ lái shí, wǒ zài diǎn cài.",
        "Okay, I’ll order food when you arrive.",
        "Ừ, khi bạn đến mình mới gọi món."
      ],
      [
        "我第一次来这家饭馆，吃完就去看电影吧。",
        "Wǒ dì yī cì lái zhè jiā fànguǎn, chī wán jiù qù kàn diànyǐng ba.",
        "It’s my first time at this restaurant. Let’s go see a film right after we eat.",
        "Đây là lần đầu mình đến quán này. Ăn xong mình đi xem phim nhé."
      ]
    ],
    "check": [
      1,
      "What should the listener do?",
      "Wait a moment",
      "Order tea",
      "Leave now"
    ],
    "check_vi": [
      1,
      "Người nghe nên làm gì?",
      "Đợi một lát",
      "Gọi trà",
      "Đi ngay"
    ]
  },
  {
    "id": "help",
    "topic": "social",
    "title": "帮我一下 Help me",
    "title_vi": "Giúp tôi một chút",
    "host": "kurimanju",
    "icon": "heart",
    "learner": "b",
    "words": [
      [
        "帮",
        "bāng",
        "to help",
        null,
        null,
        "giúp"
      ],
      [
        "比",
        "bǐ",
        "than; compare",
        null,
        null,
        "so với; hơn"
      ],
      [
        "跟",
        "gēn",
        "with; follow",
        null,
        null,
        "với; theo"
      ],
      [
        "从",
        "cóng",
        "from",
        null,
        null,
        "từ"
      ],
      [
        "但",
        "dàn",
        "but",
        null,
        null,
        "nhưng"
      ],
      [
        "别",
        "bié",
        "don't",
        null,
        null,
        "đừng"
      ]
    ],
    "grammar": [
      "Make a gentle request",
      "请 + person + verb; 别 + verb",
      "Use 请 for a polite request and 别 to tell someone not to do something."
    ],
    "grammar_vi": [
      "Đề nghị lịch sự",
      "请 + người + động từ; 别 + động từ",
      "Dùng 请 để nhờ lịch sự và 别 để bảo ai đừng làm gì."
    ],
    "build": [
      [
        "请",
        "帮",
        "我",
        "从",
        "这里",
        "开始"
      ],
      "Please help me start from here."
    ],
    "build_vi": "Làm ơn giúp tôi bắt đầu từ đây.",
    "lines": [
      [
        "请帮我看看这两个句子。",
        "Qǐng bāng wǒ kànkan zhè liǎng ge jùzi.",
        "Please help me look at these two sentences.",
        "Làm ơn giúp tôi xem hai câu này."
      ],
      [
        "这个比那个简单，但意思不一样。",
        "Zhège bǐ nàge jiǎndān, dàn yìsi bù yíyàng.",
        "This one is simpler than that one, but the meanings differ.",
        "Câu này đơn giản hơn câu kia, nhưng ý nghĩa khác nhau."
      ],
      [
        "你可以跟我一起读，从第一句开始。",
        "Nǐ kěyǐ gēn wǒ yìqǐ dú, cóng dì yī jù kāishǐ.",
        "You can read with me, starting from the first sentence.",
        "Bạn có thể đọc cùng tôi, bắt đầu từ câu đầu."
      ],
      [
        "别急，我们慢慢来。",
        "Bié jí, wǒmen mànmàn lái.",
        "Don't hurry; we'll go slowly.",
        "Đừng vội, mình từ từ nhé."
      ]
    ],
    "check": [
      1,
      "Which sentence is simpler?",
      "This one",
      "That one",
      "Both are the same"
    ],
    "check_vi": [
      1,
      "Câu nào đơn giản hơn?",
      "Câu này",
      "Câu kia",
      "Hai câu như nhau"
    ]
  },
  {
    "id": "mistakes",
    "topic": "school",
    "title": "改正小错误 Fix a small mistake",
    "title_vi": "Sửa lỗi nhỏ",
    "host": "chiikawa",
    "icon": "pencil",
    "learner": "a",
    "words": [
      [
        "错",
        "cuò",
        "wrong; mistake",
        null,
        null,
        "sai; lỗi"
      ],
      [
        "打",
        "dǎ",
        "to hit; make a call",
        null,
        "make a call",
        "đánh; gọi"
      ],
      [
        "打开",
        "dǎkāi",
        "to open",
        null,
        null,
        "mở"
      ],
      [
        "地",
        "de",
        "adverbial particle",
        null,
        null,
        "trợ từ trạng ngữ"
      ],
      [
        "经常",
        "jīngcháng",
        "often",
        null,
        null,
        "thường xuyên"
      ],
      [
        "过年",
        "guònián",
        "celebrate New Year",
        null,
        null,
        "đón Tết"
      ]
    ],
    "grammar": [
      "Describe how an action happens",
      "Adjective + 地 + verb",
      "Add 地 after an adjective to describe the manner of an action."
    ],
    "grammar_vi": [
      "Mô tả cách làm",
      "Tính từ + 地 + động từ",
      "Thêm 地 sau tính từ để mô tả cách thực hiện hành động."
    ],
    "build": [
      [
        "请",
        "慢慢",
        "地",
        "打开",
        "书"
      ],
      "Please open the book slowly."
    ],
    "build_vi": "Làm ơn mở sách từ từ.",
    "lines": [
      [
        "我经常读错这个字。",
        "Wǒ jīngcháng dú cuò zhège zì.",
        "I often read this character incorrectly.",
        "Tôi thường đọc sai chữ này."
      ],
      [
        "请慢慢地打开书，再看一遍。",
        "Qǐng mànmàn de dǎkāi shū, zài kàn yí biàn.",
        "Please slowly open the book and look again.",
        "Hãy từ từ mở sách rồi xem lại."
      ],
      [
        "你可以打电话问老师。",
        "Nǐ kěyǐ dǎ diànhuà wèn lǎoshī.",
        "You can call the teacher and ask.",
        "Bạn có thể gọi điện hỏi giáo viên."
      ],
      [
        "过年以后我们再练这个字。",
        "Guònián yǐhòu wǒmen zài liàn zhège zì.",
        "We will practice this character again after New Year.",
        "Sau Tết chúng ta sẽ luyện lại chữ này."
      ]
    ],
    "check": [
      0,
      "What does the speaker often do wrong?",
      "Read this character",
      "Open the book",
      "Call the teacher"
    ],
    "check_vi": [
      0,
      "Người nói thường làm sai gì?",
      "Đọc chữ này",
      "Mở sách",
      "Gọi giáo viên"
    ]
  }
];
  const previousVietnamese = {
  "hobbies": {
    "topic": "hobbies",
    "title_vi": "聊爱好 · Nói về sở thích",
    "words_vi": [
      "sở thích",
      "từ nhỏ",
      "vẽ",
      "nhảy múa",
      "trợ từ chỉ trải nghiệm trong quá khứ",
      "vận động; thể thao"
    ],
    "grammar_vi": [
      "Nói về trải nghiệm với 过",
      "Verb + 过 · 没 + verb + 过",
      "Đặt 过 sau động từ để nói đã từng làm. Muốn nói chưa từng làm, đặt 没 trước động từ và vẫn giữ 过."
    ],
    "build_vi": "Tôi chưa từng học nhảy.",
    "lines_vi": [
      "Bình thường bạn thích làm gì?",
      "Tôi thích vẽ từ nhỏ. Còn bạn?",
      "Tôi thích vận động, cũng từng học nhảy. Bạn từng học chưa?",
      "Tôi chưa từng học, nhưng muốn thử."
    ],
    "check_vi": [
      "Người nói đã học gì trước đây?",
      "Nhảy múa",
      "Vẽ",
      "Bơi"
    ]
  },
  "shopping": {
    "topic": "shopping",
    "title_vi": "选书包 · So sánh hai chiếc cặp",
    "words_vi": [
      "cặp sách",
      "màu sắc",
      "màu đỏ",
      "màu đen",
      "dài",
      "nhất; hơn cả"
    ],
    "grammar_vi": [
      "So sánh với 比",
      "A + 比 + B + tính từ (+ 一点儿)",
      "Nói A 比 B 大 khi A lớn hơn B. Thêm 一点儿 sau tính từ để nói chênh lệch nhỏ. Dùng 最 để chỉ thứ nhất trong nhóm."
    ],
    "build_vi": "Cái màu đỏ lớn hơn cái màu đen một chút.",
    "lines_vi": [
      "Xin chào, tôi muốn xem hai chiếc cặp này.",
      "Cái màu đỏ lớn hơn cái màu đen một chút.",
      "Chiếc cặp nào rẻ nhất?",
      "Cái màu đen rẻ nhất, chỉ sáu mươi tệ."
    ],
    "check_vi": [
      "Chiếc cặp nào rẻ hơn?",
      "Cặp màu đen",
      "Cặp màu đỏ",
      "Giá hai cặp bằng nhau"
    ]
  },
  "class": {
    "topic": "school",
    "title_vi": "考完试 · Sau bài kiểm tra",
    "words_vi": [
      "bài kiểm tra; thi",
      "câu hỏi; bài tập",
      "từ",
      "hiểu",
      "xong; hoàn thành",
      "phòng học"
    ],
    "grammar_vi": [
      "Kết quả sau động từ",
      "Verb + 完 / 懂 · 没 + verb + kết quả",
      "看懂 nghĩa là đọc và hiểu. 做完 nghĩa là làm xong. 没看懂 nói rằng việc hiểu đã không xảy ra."
    ],
    "build_vi": "Tôi không hiểu câu hỏi cuối.",
    "lines_vi": [
      "Bạn làm xong chưa? Tôi vẫn ở trong phòng học.",
      "Làm xong rồi, nhưng tôi không hiểu câu hỏi cuối.",
      "Có phải có một từ bạn không biết không?",
      "Đúng. Lát nữa chúng ta cùng xem nhé."
    ],
    "check_vi": [
      "Người học gặp khó ở đâu?",
      "Câu hỏi cuối",
      "Làm xong bài thi",
      "Tìm phòng học"
    ]
  },
  "work": {
    "topic": "work",
    "title_vi": "聊工作 · Nói về công việc",
    "words_vi": [
      "đã; rồi",
      "bắt đầu",
      "chuẩn bị; dự định",
      "việc; chuyện cần làm",
      "quên",
      "nhớ"
    ],
    "grammar_vi": [
      "Nhấn mạnh chi tiết trong quá khứ với 是…的",
      "Chủ ngữ + 是 + chi tiết quá khứ + động từ + 的",
      "Dùng 是…的 để hỏi hoặc giải thích thời điểm, nơi chốn hay cách một việc đã biết xảy ra. Trong 是去年开始的, 去年 là chi tiết được nhấn mạnh."
    ],
    "build_vi": "Tôi bắt đầu làm việc ở đây vào năm ngoái.",
    "lines_vi": [
      "Bạn bắt đầu làm việc ở đây từ khi nào?",
      "Tôi bắt đầu năm ngoái, đã gần một năm rồi.",
      "Mọi việc hôm nay đã chuẩn bị xong chưa?",
      "Xong rồi. May mà tôi không quên mang máy tính."
    ],
    "check_vi": [
      "Người nói bắt đầu công việc khi nào?",
      "Năm ngoái",
      "Tháng trước",
      "Sáng nay"
    ]
  },
  "lunch": {
    "topic": "food",
    "title_vi": "午饭吃什么 · Ăn trưa gì đây",
    "words_vi": [
      "nhà hàng",
      "trà đen",
      "trà sữa",
      "cà phê",
      "hay; hoặc trong câu hỏi lựa chọn",
      "khá tốt; không tệ"
    ],
    "grammar_vi": [
      "Câu hỏi lựa chọn với 还是",
      "Lựa chọn A + 还是 + lựa chọn B？",
      "Dùng 还是 khi hỏi người khác chọn giữa các phương án. Trả lời bằng phương án bạn muốn. Không thêm 吗 vào câu hỏi lựa chọn như 喝茶还是喝咖啡？"
    ],
    "build_vi": "Bạn muốn uống trà đen hay cà phê?",
    "lines_vi": [
      "Trưa nay đi ăn ở nhà hàng hay ăn ở nhà?",
      "Đi nhà hàng nhé. Quán dưới lầu khá ngon.",
      "Được. Bạn uống trà đen hay trà sữa?",
      "Trà đen nhé, buổi trưa tôi không uống trà sữa."
    ],
    "check_vi": [
      "Người bạn chọn uống gì?",
      "Trà đen",
      "Trà sữa",
      "Cà phê"
    ]
  },
  "room": {
    "topic": "directions",
    "title_vi": "东西在哪儿 · Đồ vật ở đâu",
    "words_vi": [
      "cửa",
      "cửa ra vào; lối vào",
      "bên trong",
      "bên trái",
      "bên cạnh",
      "trợ từ chỉ trạng thái đang tiếp diễn"
    ],
    "grammar_vi": [
      "Nói có gì ở đâu với 着",
      "Nơi chốn + động từ + 着 + danh từ",
      "着 cho biết trạng thái đang được duy trì, chẳng hạn có người đang đứng ở cửa."
    ],
    "build_vi": "Có người đang đứng ở lối vào.",
    "lines_vi": [
      "Chào bạn, cô Lý ở phòng học nào?",
      "Ngay kia, bên trái. Có người đang đứng ở cửa.",
      "Kia có phải cô Lý không?",
      "Không, cô Lý ở bên trong, đang ngồi cạnh cửa sổ."
    ],
    "check_vi": [
      "Cô Lý ở đâu?",
      "Bên trong, cạnh cửa sổ",
      "Đứng ở cửa",
      "Trong hành lang bên phải"
    ]
  },
  "weather": {
    "topic": "routine",
    "title_vi": "天气怎么样 · Thời tiết thế nào",
    "words_vi": [
      "trời quang; nắng",
      "âm u; nhiều mây",
      "có lẽ; có thể",
      "bên ngoài",
      "mặc dù",
      "nhưng"
    ],
    "grammar_vi": [
      "Nêu tương phản với 虽然…但是…",
      "虽然 + tình huống，nhưng + kết quả đối lập",
      "Đặt tình huống sau 虽然 và kết quả đối lập sau 但是."
    ],
    "build_vi": "Mặc dù hôm nay trời âm u, tôi vẫn muốn ra ngoài.",
    "lines_vi": [
      "Bên ngoài trời âm u. Chiều nay có lẽ sẽ mưa.",
      "Vậy chúng ta vẫn đi công viên chứ?",
      "Có thể mưa, nhưng tôi vẫn muốn đi.",
      "Được, vậy chúng ta đi vào buổi sáng nhé."
    ],
    "check_vi": [
      "Họ sẽ đi công viên khi nào?",
      "Buổi sáng",
      "Buổi chiều",
      "Ngày mai"
    ]
  },
  "health": {
    "topic": "health",
    "title_vi": "身体不舒服 · Cảm thấy không khỏe",
    "words_vi": [
      "thoải mái; cảm thấy khỏe",
      "mệt",
      "bàn tay",
      "thuốc",
      "bởi vì",
      "vì vậy; cho nên"
    ],
    "grammar_vi": [
      "Nêu lý do với 因为…所以…",
      "因为 + lý do，所以 + kết quả",
      "Đặt lý do sau 因为 và kết quả sau 所以. Trong câu ngắn, có thể chỉ nói lý do, chẳng hạn 因为我没睡好."
    ],
    "build_vi": "Hôm nay tôi mệt vì tối qua ngủ không ngon.",
    "lines_vi": [
      "Sao hôm nay trông bạn mệt vậy?",
      "Vì tối qua tôi ngủ không ngon nên hôm nay rất mệt.",
      "Bây giờ bạn thấy đỡ hơn một chút chưa?",
      "Đỡ hơn một chút rồi, cảm ơn bạn."
    ],
    "check_vi": [
      "Vì sao người nói mệt?",
      "Vì họ ngủ không ngon",
      "Vì họ đi bộ xa",
      "Vì họ làm việc muộn"
    ]
  },
  "commute": {
    "topic": "directions",
    "title_vi": "赶公交 · Tìm trạm xe buýt",
    "words_vi": [
      "trạm; nhà ga",
      "xe buýt thành phố",
      "đi taxi",
      "hướng về",
      "phía trước",
      "đường; cách đi"
    ],
    "grammar_vi": [
      "Chỉ đường với 往",
      "往 + hướng + động từ di chuyển",
      "Đặt 往 và hướng trước động từ di chuyển. 往前走 là đi thẳng. 往右走 là đi sang phải."
    ],
    "build_vi": "Từ đây đi thẳng về phía trước.",
    "lines_vi": [
      "Xin hỏi, trạm xe buýt có xa đây không?",
      "Không xa. Từ đây đi thẳng, rồi đi sang phải.",
      "Đi bộ năm phút có đến được không?",
      "Được, nó ở cạnh nhà hàng phía trước."
    ],
    "check_vi": [
      "Sau khi đi thẳng thì đi hướng nào?",
      "Bên phải",
      "Bên trái",
      "Quay lại đường cũ"
    ]
  },
  "family-time": {
    "topic": "family",
    "title_vi": "回家过生日 · Về nhà mừng sinh nhật",
    "words_vi": [
      "quay lại; trở về",
      "hồi nhỏ",
      "ông nội",
      "cùng nhau",
      "sinh nhật",
      "tặng; giao"
    ],
    "grammar_vi": [
      "Làm một việc ngay sau việc khác với 一…就…",
      "一 + hành động thứ nhất + 就 + hành động tiếp theo",
      "Dùng 一…就 để nói hành động thứ hai xảy ra ngay sau hành động thứ nhất. 你一回来我们就吃饭 nghĩa là vừa bạn về là chúng ta ăn."
    ],
    "build_vi": "Bạn vừa về là chúng ta sẽ ăn cơm.",
    "lines_vi": [
      "Hôm nay là sinh nhật ông, tôi sẽ về lúc sáu giờ.",
      "Bạn vừa về là chúng ta sẽ cùng ăn cơm.",
      "Tôi muốn tặng ông một quyển sách. Còn bạn?",
      "Tôi làm mì cho ông. Hồi nhỏ ông đã thích ăn mì rồi."
    ],
    "check_vi": [
      "Người nói muốn tặng ông gì?",
      "Một quyển sách",
      "Một chiếc đồng hồ",
      "Một cái túi"
    ]
  },
  "sports": {
    "topic": "hobbies",
    "title_vi": "周末打球 · Nói về thể thao",
    "words_vi": [
      "bóng rổ",
      "bóng đá",
      "đá; sút",
      "nối động từ với cách thức thực hiện",
      "chậm",
      "quả bóng"
    ],
    "grammar_vi": [
      "Nói hành động diễn ra thế nào với 得",
      "Động từ + 得 + mô tả",
      "Đặt 得 sau động từ để mô tả cách thực hiện. Trong 他跑得很快, 快 mô tả tốc độ chạy."
    ],
    "build_vi": "Anh ấy chạy rất nhanh.",
    "lines_vi": [
      "Cuối tuần bạn muốn đá bóng hay chơi bóng rổ?",
      "Chơi bóng rổ nhé. Tôi chạy hơi chậm.",
      "Không sao, bạn ném bóng rất chuẩn!",
      "Vậy chiều thứ bảy cùng chơi nhé."
    ],
    "check_vi": [
      "Họ chọn môn thể thao nào?",
      "Bóng rổ",
      "Bóng đá",
      "Bơi"
    ]
  },
  "event": {
    "topic": "social",
    "title_vi": "活动快要开始了 · Sự kiện sắp bắt đầu",
    "words_vi": [
      "sắp; sắp sửa",
      "lượng từ lịch sự cho người",
      "quyển sổ",
      "cầm; lấy",
      "xin lỗi; ngại quá",
      "giúp đỡ"
    ],
    "grammar_vi": [
      "Nói việc sắp xảy ra",
      "Chủ ngữ + 快要 + hành động + 了",
      "Dùng 快要…了 khi một việc sắp xảy ra. 快要开始了 báo hiệu sự kiện sắp bắt đầu; 了 cuối câu cho biết trạng thái đang thay đổi."
    ],
    "build_vi": "Sự kiện sắp bắt đầu rồi.",
    "lines_vi": [
      "Xin lỗi, cho hỏi sự kiện bắt đầu lúc mấy giờ?",
      "Ba giờ. Sắp bắt đầu rồi, mời ngồi bên này.",
      "Bạn tôi lát nữa sẽ đến. Hai chúng tôi ngồi đây được không?",
      "Được. Bạn có thể giúp lấy hai quyển sổ không?"
    ],
    "check_vi": [
      "Người chủ nhờ khách lấy gì?",
      "Hai quyển sổ",
      "Hai quyển sách",
      "Hai cốc trà"
    ]
  }
};
  const vietnamese = typeof window !== "undefined" && typeof window.QQ_VIETNAMESE !== "undefined"
    ? window.QQ_VIETNAMESE === true
    : typeof document !== "undefined" && Boolean(document.documentElement.dataset.usagiUser);
  const vocabulary = new Map();
  globalThis.YAHA_MAINLAND = course.concat(expanded).map(unit => {
    const translation = previousVietnamese[unit.id] || unit;
    const title = vietnamese ? translation.title_vi || unit.title : unit.title;
    const words = unit.words.map((entry, index) => {
      const word = makeLine(entry);
      word.id = "cn-hsk2-word-" + word.hanzi + (entry[4] ? "-" + entry[4] : "");
      word.cat = title;
      if (entry[3] && entry[3] !== word.hanzi) word.audioText = entry[3];
      if (vietnamese) word.en = entry[5] || translation.words_vi?.[index] || word.en;
      vocabulary.set(word.id, word);
      return word;
    });
    const turns = unit.lines.map((line, index) => ({ ...makeLine(line),
      en: vietnamese ? line[3] || translation.lines_vi?.[index] || line[2] : line[2],
      who: index % 2 ? "b" : "a" }));
    const [grammarTitle, pattern, explain] = vietnamese ? translation.grammar_vi || unit.grammar : unit.grammar;
    const [tiles, en] = unit.build;
    const [turn, prompt, answer, ...distractors] = unit.check;
    const [checkPrompt, checkAnswer, ...checkDistractors] = vietnamese && translation.check_vi ? translation.check_vi : [prompt, answer, ...distractors];
    return {
      id: "cn-hsk2-" + unit.id, title, topic: translation.topic || unit.topic || "routine", host: unit.host, icon: unit.icon, words,
      grammar: { title: grammarTitle, pattern, explain, examples: turns.slice(0, 3), exercises: [{ words: tiles, answer: tiles.join(""), en: vietnamese ? translation.build_vi || en : en, playTiles: false }] },
      dialogue: { title, turns, learner: unit.learner || "a" },
      check: { line: turns[turn], prompt: checkPrompt, answer: checkAnswer, distractors: checkDistractors },
    };
  });
  globalThis.YAHA_MAINLAND_VOCAB = [...vocabulary.values()];
  globalThis.YAHA_MAINLAND_PINYIN = [
    [vietnamese ? "Thanh mẫu · 声母" : "Initials · 声母", vietnamese ? "Nghe luồng hơi bật ra ở p, t, q, ch; đối chiếu với b, d, j, zh trong tiếng Trung." : "The initial starts the syllable. Listen for the extra puff of air on p, t, q and ch.",
      [["八", "bā"], ["趴", "pā"], ["搭", "dā"], ["他", "tā"], ["鸡", "jī"], ["七", "qī"], ["知", "zhī"], ["吃", "chī"]]],
    [vietnamese ? "Vận mẫu · 韵母" : "Finals · 韵母", vietnamese ? "So sánh a, ai, an và ang. Trong xué, chữ u biểu thị âm ü." : "The final is the part after the initial. Compare a, ai, an and ang. In xué, the u stands for ü.",
      [["妈", "mā"], ["买", "mǎi"], ["慢", "màn"], ["忙", "máng"], ["女", "nǚ"], ["学", "xué"]]],
  ];
  globalThis.YAHA_MAINLAND_AUDIO = [...new Set([
    ...YAHA_MAINLAND.flatMap(u => [
      ...u.words.map(w => w.audioText || w.hanzi), ...u.dialogue.turns.map(l => l.hanzi),
      ...u.grammar.exercises.flatMap(x => [x.answer]),
    ]),
    ...YAHA_MAINLAND_PINYIN.flatMap(([, , samples]) => samples.map(([hanzi]) => hanzi)),
    "妈", "麻", "马", "骂",
  ])];
})();
