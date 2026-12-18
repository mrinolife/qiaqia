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
        ["回来", "huílai", "to come back"], ["小时候", "xiǎoshíhou", "when one was little"], ["爷爷", "yéye", "grandfather on your father's side"],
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

  const vocabulary = new Map();
  globalThis.YAHA_MAINLAND = course.map(unit => {
    const words = unit.words.map(entry => {
      const word = makeLine(entry);
      word.id = "cn-hsk2-word-" + word.hanzi;
      word.cat = unit.title;
      if (entry[3]) word.audioText = entry[3];
      vocabulary.set(word.id, word);
      return word;
    });
    const turns = unit.lines.map((line, index) => ({ ...makeLine(line), who: index % 2 ? "b" : "a" }));
    const [title, pattern, explain] = unit.grammar;
    const [tiles, en] = unit.build;
    const [turn, prompt, answer, ...distractors] = unit.check;
    return {
      id: "cn-hsk2-" + unit.id, title: unit.title, host: unit.host, icon: unit.icon, words,
      grammar: { title, pattern, explain, examples: turns.slice(0, 3), exercises: [{ words: tiles, answer: tiles.join(""), en, playTiles: false }] },
      dialogue: { title: unit.title, turns, learner: unit.learner || "a" },
      check: { line: turns[turn], prompt, answer, distractors },
    };
  });
  globalThis.YAHA_MAINLAND_VOCAB = [...vocabulary.values()];
  globalThis.YAHA_MAINLAND_PINYIN = [
    ["Initials · 声母", "The initial starts the syllable. Listen for the extra puff of air on p, t, q and ch.",
      [["八", "bā"], ["趴", "pā"], ["搭", "dā"], ["他", "tā"], ["鸡", "jī"], ["七", "qī"], ["知", "zhī"], ["吃", "chī"]]],
    ["Finals · 韵母", "The final is the part after the initial. Compare a, ai, an and ang. In xué, the u stands for ü.",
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
