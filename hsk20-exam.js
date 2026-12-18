/* Legacy HSK 2.0 levels 1–3, 600 syllabus entries. Word list/readings and English source glosses derived from the CC BY 4.0 HSK Vocabulary Dataset (https://github.com/marpalo/hsk-vocabulary-dataset). Vietnamese glosses and topic grouping authored for QiaQia. */
(() => {
  const vietnamese = typeof window !== "undefined" && typeof window.QQ_VIETNAMESE !== "undefined"
    ? window.QQ_VIETNAMESE === true
    : typeof document !== "undefined" && Boolean(document.documentElement.dataset.usagiUser);
  const entries = [
  {
    "id": "cn-hsk20-word-988",
    "hanzi": "爱",
    "pinyin": "ài",
    "en": "to love",
    "vi": "yêu",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-989",
    "hanzi": "八",
    "pinyin": "bā",
    "en": "eight",
    "vi": "tám",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-990",
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "en": "father",
    "vi": "bố",
    "topic": "family",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-991",
    "hanzi": "杯子",
    "pinyin": "bēizi",
    "en": "cup; glass; mug",
    "vi": "tách; thủy tinh; cốc",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-992",
    "hanzi": "北京",
    "pinyin": "běijīng",
    "en": "Beijing",
    "vi": "Bắc Kinh",
    "topic": "travel",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-993",
    "hanzi": "本",
    "pinyin": "běn",
    "en": "root; [measure word for books]",
    "vi": "quyển (lượng từ cho sách)",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-994",
    "hanzi": "不客气",
    "pinyin": "bùkèqi",
    "en": "you're welcome",
    "vi": "không có gì",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-995",
    "hanzi": "不",
    "pinyin": "bù",
    "en": "not; no",
    "vi": "không; KHÔNG",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-996",
    "hanzi": "菜",
    "pinyin": "cài",
    "en": "vegetable",
    "vi": "rau quả",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-997",
    "hanzi": "茶",
    "pinyin": "chá",
    "en": "tea",
    "vi": "trà",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-998",
    "hanzi": "吃",
    "pinyin": "chī",
    "en": "to eat",
    "vi": "ăn",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-999",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "en": "taxi",
    "vi": "Taxi",
    "topic": "travel",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1000",
    "hanzi": "打电话",
    "pinyin": "dǎdiànhuà",
    "en": "to make a telephone call",
    "vi": "để gọi điện thoại",
    "topic": "technology",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1001",
    "hanzi": "大",
    "pinyin": "dà",
    "en": "big",
    "vi": "to lớn",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1002",
    "hanzi": "的",
    "pinyin": "de",
    "en": "of",
    "vi": "trợ từ kết cấu “của”",
    "topic": "social",
    "level": 1,
    "audioText": "我的书"
  },
  {
    "id": "cn-hsk20-word-1003",
    "hanzi": "点",
    "pinyin": "diǎn",
    "en": "o’clock; spot; dot",
    "vi": "giờ; điểm; chấm",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1004",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "en": "computer",
    "vi": "máy tính",
    "topic": "technology",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1005",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "en": "TV",
    "vi": "TV",
    "topic": "hobbies",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1006",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "en": "film; movie",
    "vi": "phim ảnh; bộ phim",
    "topic": "hobbies",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1007",
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "en": "thing",
    "vi": "đồ vật; thứ",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1008",
    "hanzi": "都",
    "pinyin": "dōu",
    "en": "both; all",
    "vi": "đều; tất cả",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1009",
    "hanzi": "读",
    "pinyin": "dú",
    "en": "read aloud",
    "vi": "đọc thành tiếng",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1010",
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "en": "sorry",
    "vi": "Xin lỗi",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1011",
    "hanzi": "多",
    "pinyin": "duō",
    "en": "much/many; how [+adjective]",
    "vi": "nhiều; bao nhiêu (trước tính từ)",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1012",
    "hanzi": "多少",
    "pinyin": "duōshǎo",
    "en": "how much/many?",
    "vi": "bao nhiêu",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1013",
    "hanzi": "儿子",
    "pinyin": "érzi",
    "en": "son",
    "vi": "con trai",
    "topic": "family",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1014",
    "hanzi": "二",
    "pinyin": "èr",
    "en": "two",
    "vi": "hai",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-5657",
    "hanzi": "饭店",
    "pinyin": "fàndiàn",
    "en": "restaurant",
    "vi": "nhà hàng",
    "topic": "travel",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1016",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "en": "plane",
    "vi": "máy bay",
    "topic": "travel",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1017",
    "hanzi": "分钟",
    "pinyin": "fēnzhōng",
    "en": "minute",
    "vi": "phút",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1018",
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "en": "pleased; happy",
    "vi": "vừa lòng; vui mừng",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1019",
    "hanzi": "个",
    "pinyin": "gè",
    "en": "individual; [general measure word]",
    "vi": "cá nhân; [từ đo lường chung]",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1020",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "en": "job; work",
    "vi": "công việc; công việc",
    "topic": "work",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1021",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "en": "dog",
    "vi": "chó",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1022",
    "hanzi": "汉语",
    "pinyin": "hànyǔ",
    "en": "Standard Chinese language",
    "vi": "Tiếng Trung chuẩn",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1023",
    "hanzi": "好",
    "pinyin": "hǎo",
    "en": "good",
    "vi": "Tốt",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1175",
    "hanzi": "号",
    "pinyin": "hào",
    "en": "number; day of a month",
    "vi": "số; ngày (trong tháng)",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1024",
    "hanzi": "喝",
    "pinyin": "hē",
    "en": "to drink",
    "vi": "uống",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1025",
    "hanzi": "和",
    "pinyin": "hé",
    "en": "and",
    "vi": "và; với",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1026",
    "hanzi": "很",
    "pinyin": "hěn",
    "en": "very",
    "vi": "rất",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-4277",
    "hanzi": "后面",
    "pinyin": "hòumiàn",
    "en": "at the back; behind; later",
    "vi": "ở phía sau; phía sau; sau đó",
    "topic": "directions",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1027",
    "hanzi": "回",
    "pinyin": "huí",
    "en": "to return",
    "vi": "trở về; lần (lượng từ)",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1028",
    "hanzi": "会",
    "pinyin": "huì",
    "en": "to know how to; can; meeting",
    "vi": "biết; có thể; cuộc họp",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1388",
    "hanzi": "几",
    "pinyin": "jǐ",
    "en": "how much/many? [expecting a small number]",
    "vi": "mấy (số nhỏ)",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1030",
    "hanzi": "家",
    "pinyin": "jiā",
    "en": "family; home",
    "vi": "gia đình; trang chủ",
    "topic": "family",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1031",
    "hanzi": "叫",
    "pinyin": "jiào",
    "en": "to call; to be named",
    "vi": "gọi; tên là",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1032",
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "en": "today",
    "vi": "Hôm nay",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1033",
    "hanzi": "九",
    "pinyin": "jiǔ",
    "en": "nine",
    "vi": "chín",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1034",
    "hanzi": "开",
    "pinyin": "kāi",
    "en": "to switch on; open",
    "vi": "bật; mở",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1416",
    "hanzi": "看",
    "pinyin": "kàn",
    "en": "to see; to read; to watch; to look at",
    "vi": "xem; đọc; nhìn",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1035",
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "en": "see",
    "vi": "nhìn thấy",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1036",
    "hanzi": "块",
    "pinyin": "kuài",
    "en": "lump; piece",
    "vi": "miếng; đồng (khẩu ngữ)",
    "topic": "shopping",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1037",
    "hanzi": "来",
    "pinyin": "lái",
    "en": "to come",
    "vi": "đến",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1038",
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "en": "teacher",
    "vi": "giáo viên",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1039",
    "hanzi": "了",
    "pinyin": "le",
    "en": "[makes an exclamation]",
    "vi": "trợ từ chỉ sự thay đổi/hoàn tất",
    "topic": "social",
    "level": 1,
    "audioText": "吃完了"
  },
  {
    "id": "cn-hsk20-word-1040",
    "hanzi": "冷",
    "pinyin": "lěng",
    "en": "cold",
    "vi": "lạnh lẽo",
    "topic": "health",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1041",
    "hanzi": "里",
    "pinyin": "lǐ",
    "en": "in",
    "vi": "TRONG",
    "topic": "directions",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1043",
    "hanzi": "六",
    "pinyin": "liù",
    "en": "six",
    "vi": "sáu",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1044",
    "hanzi": "妈妈",
    "pinyin": "māma",
    "en": "mother",
    "vi": "mẹ",
    "topic": "family",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1045",
    "hanzi": "吗",
    "pinyin": "ma",
    "en": "[makes a yes; no question]",
    "vi": "trợ từ đặt cuối câu hỏi có–không",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1046",
    "hanzi": "买",
    "pinyin": "mǎi",
    "en": "buy",
    "vi": "mua",
    "topic": "shopping",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1047",
    "hanzi": "猫",
    "pinyin": "māo",
    "en": "cat",
    "vi": "con mèo",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1049",
    "hanzi": "没关系",
    "pinyin": "méiguānxi",
    "en": "it doesn't matter",
    "vi": "nó không quan trọng",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-5658",
    "hanzi": "没有",
    "pinyin": "méiyǒu",
    "en": "don't have",
    "vi": "không có",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1050",
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "en": "rice [cooked; boiled]",
    "vi": "cơm [nấu chín; luộc]",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1051",
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "en": "tomorrow",
    "vi": "Ngày mai",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1052",
    "hanzi": "名字",
    "pinyin": "míngzi",
    "en": "given name",
    "vi": "tên riêng",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1053",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "en": "which?",
    "vi": "nào",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1054",
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "en": "where?",
    "vi": "ở đâu",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1055",
    "hanzi": "那",
    "pinyin": "nà",
    "en": "that",
    "vi": "cái đó",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1057",
    "hanzi": "呢",
    "pinyin": "ne",
    "en": "[returns; forwards a question]",
    "vi": "trợ từ hỏi/nhấn mạnh chủ đề",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1058",
    "hanzi": "能",
    "pinyin": "néng",
    "en": "to be able to; can",
    "vi": "có thể; có khả năng",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1059",
    "hanzi": "你",
    "pinyin": "nǐ",
    "en": "you",
    "vi": "Bạn",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1060",
    "hanzi": "年",
    "pinyin": "nián",
    "en": "year",
    "vi": "năm",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1061",
    "hanzi": "女儿",
    "pinyin": "nǚér",
    "en": "daughter",
    "vi": "con gái",
    "topic": "family",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1062",
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "en": "friend",
    "vi": "người bạn",
    "topic": "family",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1063",
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "en": "beautiful",
    "vi": "xinh đẹp",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1064",
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "en": "apple",
    "vi": "quả táo",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1065",
    "hanzi": "七",
    "pinyin": "qī",
    "en": "seven",
    "vi": "bảy",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1066",
    "hanzi": "钱",
    "pinyin": "qián",
    "en": "money",
    "vi": "tiền bạc",
    "topic": "shopping",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1067",
    "hanzi": "前面",
    "pinyin": "qiánmiàn",
    "en": "front",
    "vi": "đằng trước",
    "topic": "directions",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1068",
    "hanzi": "请",
    "pinyin": "qǐng",
    "en": "to invite; please",
    "vi": "mời; Xin vui lòng",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1069",
    "hanzi": "去",
    "pinyin": "qù",
    "en": "to go",
    "vi": "đi",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1070",
    "hanzi": "热",
    "pinyin": "rè",
    "en": "hot",
    "vi": "nóng",
    "topic": "health",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1071",
    "hanzi": "人",
    "pinyin": "rén",
    "en": "person; people",
    "vi": "người; mọi người",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1072",
    "hanzi": "认识",
    "pinyin": "rènshi",
    "en": "to know [be familiar with]",
    "vi": "biết; quen biết",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1074",
    "hanzi": "三",
    "pinyin": "sān",
    "en": "three",
    "vi": "ba",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1075",
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "en": "shop",
    "vi": "cửa hàng",
    "topic": "shopping",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-2996",
    "hanzi": "上",
    "pinyin": "shàng",
    "en": "up; above",
    "vi": "lên; ở trên",
    "topic": "directions",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1076",
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "en": "morning",
    "vi": "buổi sáng",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1077",
    "hanzi": "少",
    "pinyin": "shǎo",
    "en": "few",
    "vi": "ít; thiếu",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1078",
    "hanzi": "谁",
    "pinyin": "shéi",
    "en": "who?",
    "vi": "ai",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1079",
    "hanzi": "什么",
    "pinyin": "shénme",
    "en": "what?",
    "vi": "gì",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1080",
    "hanzi": "十",
    "pinyin": "shí",
    "en": "ten",
    "vi": "mười",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1081",
    "hanzi": "时候",
    "pinyin": "shíhou",
    "en": "[duration of] time",
    "vi": "[thời lượng] thời gian",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1082",
    "hanzi": "是",
    "pinyin": "shì",
    "en": "to be",
    "vi": "được",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1083",
    "hanzi": "书",
    "pinyin": "shū",
    "en": "book",
    "vi": "sách",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1084",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "en": "water",
    "vi": "Nước",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1229",
    "hanzi": "水果",
    "pinyin": "shuǐguǒ",
    "en": "fruit",
    "vi": "hoa quả",
    "topic": "food",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1085",
    "hanzi": "睡觉",
    "pinyin": "shuìjiào",
    "en": "to go to bed; to sleep",
    "vi": "đi ngủ; đi ngủ",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-5659",
    "hanzi": "说",
    "pinyin": "shuō",
    "en": "speak",
    "vi": "nói chuyện",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1087",
    "hanzi": "四",
    "pinyin": "sì",
    "en": "four",
    "vi": "bốn",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1088",
    "hanzi": "岁",
    "pinyin": "suì",
    "en": "year (of crop harvests)",
    "vi": "tuổi",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1089",
    "hanzi": "他",
    "pinyin": "tā",
    "en": "he; him",
    "vi": "Anh ta; anh ta",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1090",
    "hanzi": "她",
    "pinyin": "tā",
    "en": "she; her",
    "vi": "cô ấy; cô ấy",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1091",
    "hanzi": "太",
    "pinyin": "tài",
    "en": "very",
    "vi": "quá; rất",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1092",
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "en": "weather",
    "vi": "thời tiết",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1093",
    "hanzi": "听",
    "pinyin": "tīng",
    "en": "to listen; hear",
    "vi": "lắng nghe; nghe",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1094",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "en": "schoolmate; classmate",
    "vi": "bạn học; bạn cùng lớp",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-5660",
    "hanzi": "喂",
    "pinyin": "wèi",
    "en": "hello",
    "vi": "a-lô; này",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1096",
    "hanzi": "我",
    "pinyin": "wǒ",
    "en": "I; me",
    "vi": "TÔI; Tôi",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1097",
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "en": "we; us",
    "vi": "chúng tôi; chúng ta",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1098",
    "hanzi": "五",
    "pinyin": "wǔ",
    "en": "five",
    "vi": "năm",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1099",
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "en": "to like",
    "vi": "thích",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1100",
    "hanzi": "下",
    "pinyin": "xià",
    "en": "down; below",
    "vi": "xuống; ở dưới",
    "topic": "directions",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1101",
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "en": "afternoon",
    "vi": "buổi chiều",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1102",
    "hanzi": "下雨",
    "pinyin": "xiàyǔ",
    "en": "rain",
    "vi": "cơn mưa",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1103",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "en": "Mr; Sir",
    "vi": "Ông; Thưa ông",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1104",
    "hanzi": "现在",
    "pinyin": "xiànzài",
    "en": "now",
    "vi": "Hiện nay",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1105",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "en": "to want; to think",
    "vi": "muốn; nghĩ",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1106",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "en": "small",
    "vi": "bé nhỏ",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1107",
    "hanzi": "小姐",
    "pinyin": "xiǎojiě",
    "en": "Miss; young lady",
    "vi": "Cô; cô gái trẻ",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1108",
    "hanzi": "些",
    "pinyin": "xiē",
    "en": "some",
    "vi": "một số",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1109",
    "hanzi": "写",
    "pinyin": "xiě",
    "en": "to write",
    "vi": "viết",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1110",
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "en": "thank you",
    "vi": "Cảm ơn",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1111",
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "en": "week",
    "vi": "tuần",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1112",
    "hanzi": "学生",
    "pinyin": "xuésheng",
    "en": "student",
    "vi": "học sinh",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1113",
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "en": "to learn; to study",
    "vi": "để học hỏi; học",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1114",
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "en": "school",
    "vi": "trường học",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1115",
    "hanzi": "一",
    "pinyin": "yī",
    "en": "one; once; first; structural word between two of the same verb; as soon as; throughout",
    "vi": "một; một lần; vừa…thì…",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-5661",
    "hanzi": "一点儿",
    "pinyin": "yīdiǎnr",
    "en": "a bit",
    "vi": "một chút",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1116",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "en": "clothes",
    "vi": "quần áo",
    "topic": "shopping",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1117",
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "en": "doctor",
    "vi": "bác sĩ",
    "topic": "health",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1118",
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "en": "hospital",
    "vi": "bệnh viện",
    "topic": "health",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1119",
    "hanzi": "椅子",
    "pinyin": "yǐzi",
    "en": "chair",
    "vi": "cái ghế",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1120",
    "hanzi": "有",
    "pinyin": "yǒu",
    "en": "to have",
    "vi": "có",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1121",
    "hanzi": "月",
    "pinyin": "yuè",
    "en": "month; moon",
    "vi": "tháng; mặt trăng",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1122",
    "hanzi": "在",
    "pinyin": "zài",
    "en": "in; at; on",
    "vi": "TRONG; Tại; TRÊN",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1123",
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "en": "goodbye",
    "vi": "tạm biệt",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1124",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "en": "how?",
    "vi": "thế nào; sao",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1125",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "en": "how about it",
    "vi": "thế nào; ra sao",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1126",
    "hanzi": "这",
    "pinyin": "zhè",
    "en": "this",
    "vi": "cái này",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1128",
    "hanzi": "中国",
    "pinyin": "zhōngguó",
    "en": "China",
    "vi": "Trung Quốc",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1129",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "en": "midday",
    "vi": "giữa trưa",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1130",
    "hanzi": "住",
    "pinyin": "zhù",
    "en": "to live; stay (a number of nights)",
    "vi": "sống; ở lại (một số đêm)",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1131",
    "hanzi": "桌子",
    "pinyin": "zhuōzi",
    "en": "table",
    "vi": "bàn",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1132",
    "hanzi": "字",
    "pinyin": "zì",
    "en": "(Chinese) character",
    "vi": "(tiếng Trung) ký tự",
    "topic": "school",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1133",
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "en": "yesterday",
    "vi": "Hôm qua",
    "topic": "routine",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1134",
    "hanzi": "坐",
    "pinyin": "zuò",
    "en": "to sit",
    "vi": "ngồi",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1135",
    "hanzi": "做",
    "pinyin": "zuò",
    "en": "to do; to be; become (an occupation)",
    "vi": "làm; làm nghề",
    "topic": "social",
    "level": 1
  },
  {
    "id": "cn-hsk20-word-1136",
    "hanzi": "吧",
    "pinyin": "ba",
    "en": "[makes a suggestion, eg. \"Let's …\")]",
    "vi": "trợ từ đề nghị hoặc phỏng đoán",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1137",
    "hanzi": "白",
    "pinyin": "bái",
    "en": "white",
    "vi": "trắng",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1138",
    "hanzi": "百",
    "pinyin": "bǎi",
    "en": "hundred",
    "vi": "trăm",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1139",
    "hanzi": "帮助",
    "pinyin": "bāngzhù",
    "en": "to help",
    "vi": "để giúp đỡ",
    "topic": "work",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1140",
    "hanzi": "报纸",
    "pinyin": "bàozhǐ",
    "en": "newspaper",
    "vi": "báo",
    "topic": "technology",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1141",
    "hanzi": "比",
    "pinyin": "bǐ",
    "en": "to compare",
    "vi": "so sánh với",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1142",
    "hanzi": "别",
    "pinyin": "bié",
    "en": "separate",
    "vi": "đừng; khác",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1305",
    "hanzi": "宾馆",
    "pinyin": "bīnguǎn",
    "en": "guesthouse",
    "vi": "nhà khách",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5662",
    "hanzi": "长",
    "pinyin": "cháng",
    "en": "long",
    "vi": "dài",
    "topic": "social",
    "level": 2,
    "audioText": "很长"
  },
  {
    "id": "cn-hsk20-word-1144",
    "hanzi": "唱歌",
    "pinyin": "chànggē",
    "en": "to sing; singing",
    "vi": "hát; ca hát",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1145",
    "hanzi": "出",
    "pinyin": "chū",
    "en": "to go out",
    "vi": "đi ra ngoài",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1146",
    "hanzi": "穿",
    "pinyin": "chuān",
    "en": "to wear; to put on",
    "vi": "để mặc; mặc vào",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1148",
    "hanzi": "次",
    "pinyin": "cì",
    "en": "time",
    "vi": "thời gian",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-2325",
    "hanzi": "从",
    "pinyin": "cóng",
    "en": "from; follow; comply with",
    "vi": "từ; theo; tuân thủ",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1149",
    "hanzi": "错",
    "pinyin": "cuò",
    "en": "wrong",
    "vi": "sai",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1150",
    "hanzi": "打篮球",
    "pinyin": "dǎ lánqiú",
    "en": "play basketball",
    "vi": "chơi bóng rổ",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1151",
    "hanzi": "大家",
    "pinyin": "dàjiā",
    "en": "everybody",
    "vi": "mọi người",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1153",
    "hanzi": "到",
    "pinyin": "dào",
    "en": "to arrive; to get to",
    "vi": "đến ; để đến được",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5663",
    "hanzi": "得",
    "pinyin": "de",
    "en": "[particle to connect verb to adverb]",
    "vi": "trợ từ nối động từ với bổ ngữ trạng thái",
    "topic": "social",
    "level": 2,
    "audioText": "跑得快"
  },
  {
    "id": "cn-hsk20-word-5664",
    "hanzi": "等",
    "pinyin": "děng",
    "en": "wait",
    "vi": "Chờ đợi",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1156",
    "hanzi": "弟弟",
    "pinyin": "dìdi",
    "en": "younger brother",
    "vi": "em trai",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1157",
    "hanzi": "第一",
    "pinyin": "dìyī",
    "en": "firstly",
    "vi": "thứ nhất",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1158",
    "hanzi": "懂",
    "pinyin": "dǒng",
    "en": "to understand",
    "vi": "để hiểu",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1159",
    "hanzi": "对",
    "pinyin": "duì",
    "en": "correct; right",
    "vi": "Chính xác; Phải",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1160",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "en": "room",
    "vi": "phòng",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1161",
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "en": "extremely",
    "vi": "vô cùng",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1162",
    "hanzi": "服务员",
    "pinyin": "fúwùyuán",
    "en": "waiter/waitress; attendant",
    "vi": "bồi bàn/phục vụ bàn; tiếp viên",
    "topic": "work",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1163",
    "hanzi": "高",
    "pinyin": "gāo",
    "en": "high; tall",
    "vi": "cao; cao",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1164",
    "hanzi": "告诉",
    "pinyin": "gàosu",
    "en": "to tell",
    "vi": "kể",
    "topic": "work",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1165",
    "hanzi": "哥哥",
    "pinyin": "gēge",
    "en": "elder brother",
    "vi": "anh trai",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1166",
    "hanzi": "给",
    "pinyin": "gěi",
    "en": "to give",
    "vi": "cho; đưa cho",
    "topic": "work",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1167",
    "hanzi": "公共汽车",
    "pinyin": "gōnggòngqìchē",
    "en": "bus",
    "vi": "xe buýt",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1169",
    "hanzi": "公司",
    "pinyin": "gōngsī",
    "en": "company; office",
    "vi": "công ty; văn phòng",
    "topic": "work",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1170",
    "hanzi": "贵",
    "pinyin": "guì",
    "en": "expensive",
    "vi": "đắt",
    "topic": "shopping",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5665",
    "hanzi": "过",
    "pinyin": "guo",
    "en": "[marker after a verb to indicate experience]",
    "vi": "trợ từ chỉ trải nghiệm đã từng",
    "topic": "social",
    "level": 2,
    "audioText": "去过"
  },
  {
    "id": "cn-hsk20-word-5666",
    "hanzi": "还",
    "pinyin": "hái",
    "en": "even",
    "vi": "vẫn; còn; thậm chí",
    "topic": "social",
    "level": 2,
    "audioText": "还没"
  },
  {
    "id": "cn-hsk20-word-1173",
    "hanzi": "孩子",
    "pinyin": "háizi",
    "en": "child; children",
    "vi": "đứa trẻ; những đứa trẻ",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1174",
    "hanzi": "好吃",
    "pinyin": "hǎochī",
    "en": "delicious",
    "vi": "thơm ngon",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1176",
    "hanzi": "黑",
    "pinyin": "hēi",
    "en": "black",
    "vi": "đen",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1177",
    "hanzi": "红",
    "pinyin": "hóng",
    "en": "red",
    "vi": "màu đỏ",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1029",
    "hanzi": "火车站",
    "pinyin": "huǒchēzhàn",
    "en": "railway station",
    "vi": "ga xe lửa",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1180",
    "hanzi": "机场",
    "pinyin": "jīchǎng",
    "en": "airport",
    "vi": "sân bay",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1181",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "en": "(chicken) egg",
    "vi": "(gà) trứng",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1182",
    "hanzi": "件",
    "pinyin": "jiàn",
    "en": "item; [measure word for items of clothing]",
    "vi": "mục; [đo từ cho các mặt hàng quần áo]",
    "topic": "shopping",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1183",
    "hanzi": "教室",
    "pinyin": "jiàoshì",
    "en": "classroom",
    "vi": "lớp học",
    "topic": "school",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1184",
    "hanzi": "姐姐",
    "pinyin": "jiějie",
    "en": "elder sister",
    "vi": "chị gái",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1185",
    "hanzi": "介绍",
    "pinyin": "jièshào",
    "en": "introduce",
    "vi": "giới thiệu",
    "topic": "work",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1407",
    "hanzi": "近",
    "pinyin": "jìn",
    "en": "near; close by",
    "vi": "gần; gần đây",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1186",
    "hanzi": "进",
    "pinyin": "jìn",
    "en": "to enter",
    "vi": "để vào",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1187",
    "hanzi": "就",
    "pinyin": "jiù",
    "en": "simply",
    "vi": "liền; chỉ; thì",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1188",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "en": "to think; feel",
    "vi": "suy nghĩ ; cảm thấy",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1189",
    "hanzi": "咖啡",
    "pinyin": "kāfēi",
    "en": "coffee",
    "vi": "cà phê",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1190",
    "hanzi": "开始",
    "pinyin": "kāishǐ",
    "en": "to begin",
    "vi": "bắt đầu",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1191",
    "hanzi": "考试",
    "pinyin": "kǎoshì",
    "en": "examination",
    "vi": "bài kiểm tra",
    "topic": "school",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1192",
    "hanzi": "可能",
    "pinyin": "kěnéng",
    "en": "perhaps; possibly",
    "vi": "có lẽ; có thể",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1193",
    "hanzi": "可以",
    "pinyin": "kěyǐ",
    "en": "can; may",
    "vi": "có thể; được phép",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1194",
    "hanzi": "课",
    "pinyin": "kè",
    "en": "lesson",
    "vi": "bài học",
    "topic": "school",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1195",
    "hanzi": "快",
    "pinyin": "kuài",
    "en": "fast; quick",
    "vi": "nhanh; sắp",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1196",
    "hanzi": "快乐",
    "pinyin": "kuàilè",
    "en": "happy",
    "vi": "vui mừng",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-2761",
    "hanzi": "累",
    "pinyin": "lèi",
    "en": "tired",
    "vi": "mệt",
    "topic": "health",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1197",
    "hanzi": "离",
    "pinyin": "lí",
    "en": "to be distant from; to leave",
    "vi": "cách; rời khỏi",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1198",
    "hanzi": "两",
    "pinyin": "liǎng",
    "en": "two (of something)",
    "vi": "hai (của cái gì đó)",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1042",
    "hanzi": "零",
    "pinyin": "líng",
    "en": "zero",
    "vi": "không",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1199",
    "hanzi": "路",
    "pinyin": "lù",
    "en": "road; route; bus number",
    "vi": "đường; tuyến đường; số xe buýt",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1200",
    "hanzi": "旅游",
    "pinyin": "lǚyóu",
    "en": "tourism",
    "vi": "du lịch",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1202",
    "hanzi": "卖",
    "pinyin": "mài",
    "en": "to sell",
    "vi": "bán",
    "topic": "shopping",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1203",
    "hanzi": "慢",
    "pinyin": "màn",
    "en": "slow",
    "vi": "chậm",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1204",
    "hanzi": "忙",
    "pinyin": "máng",
    "en": "busy",
    "vi": "bận",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1205",
    "hanzi": "每",
    "pinyin": "měi",
    "en": "every; each",
    "vi": "mọi; mỗi",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1206",
    "hanzi": "妹妹",
    "pinyin": "mèimei",
    "en": "younger sister",
    "vi": "em gái",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1207",
    "hanzi": "门",
    "pinyin": "mén",
    "en": "door",
    "vi": "cửa",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1443",
    "hanzi": "面条",
    "pinyin": "miàntiáo",
    "en": "noodles",
    "vi": "mì",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5667",
    "hanzi": "男",
    "pinyin": "nán",
    "en": "male",
    "vi": "nam giới",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1209",
    "hanzi": "您",
    "pinyin": "nín",
    "en": "you [polite form]",
    "vi": "bạn [hình thức lịch sự]",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1210",
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "en": "milk",
    "vi": "sữa",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5668",
    "hanzi": "女",
    "pinyin": "nǚ",
    "en": "female",
    "vi": "nữ giới",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1212",
    "hanzi": "旁边",
    "pinyin": "pángbiān",
    "en": "next to",
    "vi": "ở cạnh",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1213",
    "hanzi": "跑步",
    "pinyin": "pǎobù",
    "en": "running; jogging",
    "vi": "đang chạy; chạy bộ",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1214",
    "hanzi": "便宜",
    "pinyin": "piányi",
    "en": "cheap",
    "vi": "rẻ",
    "topic": "shopping",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1215",
    "hanzi": "票",
    "pinyin": "piào",
    "en": "ticket",
    "vi": "vé",
    "topic": "travel",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1216",
    "hanzi": "妻子",
    "pinyin": "qīzi",
    "en": "wife",
    "vi": "vợ",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1217",
    "hanzi": "起床",
    "pinyin": "qǐchuáng",
    "en": "get up (out of bed)",
    "vi": "đứng dậy (ra khỏi giường)",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1218",
    "hanzi": "千",
    "pinyin": "qiān",
    "en": "thousand",
    "vi": "nghìn",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1464",
    "hanzi": "铅笔",
    "pinyin": "qiānbǐ",
    "en": "pencil",
    "vi": "bút chì",
    "topic": "school",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1219",
    "hanzi": "晴",
    "pinyin": "qíng",
    "en": "fine; sunny",
    "vi": "khỏe; nhiều nắng",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1220",
    "hanzi": "去年",
    "pinyin": "qùnián",
    "en": "last year",
    "vi": "năm ngoái",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1221",
    "hanzi": "让",
    "pinyin": "ràng",
    "en": "to let; allow",
    "vi": "cho phép; để",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1073",
    "hanzi": "日",
    "pinyin": "rì",
    "en": "day [date]; sun",
    "vi": "ngày (trong ngày tháng); mặt trời",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1222",
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "en": "start work",
    "vi": "bắt đầu công việc",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1223",
    "hanzi": "身体",
    "pinyin": "shēntǐ",
    "en": "body; health",
    "vi": "thân hình; sức khỏe",
    "topic": "health",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1224",
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "en": "ill; sick; unwell",
    "vi": "ốm; đau ốm; không khỏe",
    "topic": "health",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1225",
    "hanzi": "生日",
    "pinyin": "shēngrì",
    "en": "birthday",
    "vi": "sinh nhật",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1226",
    "hanzi": "时间",
    "pinyin": "shíjiān",
    "en": "time",
    "vi": "thời gian",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-3045",
    "hanzi": "事情",
    "pinyin": "shìqing",
    "en": "matter; affair; thing",
    "vi": "việc; chuyện",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1227",
    "hanzi": "手表",
    "pinyin": "shǒubiǎo",
    "en": "watch",
    "vi": "đồng hồ ",
    "topic": "technology",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1228",
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "en": "mobile phone",
    "vi": "điện thoại di động",
    "topic": "technology",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1086",
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "en": "speak",
    "vi": "nói chuyện",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1230",
    "hanzi": "送",
    "pinyin": "sòng",
    "en": "to give (present); deliver; see someone off",
    "vi": "tặng; tiễn; giao",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5669",
    "hanzi": "虽然……但是……",
    "pinyin": "suī rán dàn shì",
    "en": "although",
    "vi": "mặc dù… nhưng…",
    "topic": "social",
    "level": 2,
    "audioText": "虽然很累，但是我还想学习。"
  },
  {
    "id": "cn-hsk20-word-1232",
    "hanzi": "它",
    "pinyin": "tā",
    "en": "it",
    "vi": "Nó",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1233",
    "hanzi": "踢足球",
    "pinyin": "tī zúqiú",
    "en": "play soccer",
    "vi": "đá bóng",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1234",
    "hanzi": "题",
    "pinyin": "tí",
    "en": "question",
    "vi": "câu hỏi",
    "topic": "school",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1235",
    "hanzi": "跳舞",
    "pinyin": "tiàowǔ",
    "en": "to dance",
    "vi": "nhảy",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1236",
    "hanzi": "外",
    "pinyin": "wài",
    "en": "outside",
    "vi": "ngoài",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1237",
    "hanzi": "完",
    "pinyin": "wán",
    "en": "to finish; [+ verb indicates completion]",
    "vi": "để kết thúc; (+ động từ biểu thị sự hoàn thành]",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1238",
    "hanzi": "玩",
    "pinyin": "wán",
    "en": "to play",
    "vi": "chơi",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1239",
    "hanzi": "晚上",
    "pinyin": "wǎnshang",
    "en": "evening",
    "vi": "buổi tối",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-2009",
    "hanzi": "往",
    "pinyin": "wǎng",
    "en": "towards",
    "vi": "đối với",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1240",
    "hanzi": "为什么",
    "pinyin": "wèishénme",
    "en": "why?",
    "vi": "tại sao",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1241",
    "hanzi": "问",
    "pinyin": "wèn",
    "en": "to ask",
    "vi": "hỏi",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1242",
    "hanzi": "问题",
    "pinyin": "wèntí",
    "en": "problem",
    "vi": "vấn đề; câu hỏi",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1243",
    "hanzi": "西瓜",
    "pinyin": "xīguā",
    "en": "watermelon",
    "vi": "dưa hấu",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1244",
    "hanzi": "希望",
    "pinyin": "xīwàng",
    "en": "hope; wish",
    "vi": "mong; ước",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1245",
    "hanzi": "洗",
    "pinyin": "xǐ",
    "en": "to wash",
    "vi": "rửa",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1246",
    "hanzi": "小时",
    "pinyin": "xiǎoshí",
    "en": "hour",
    "vi": "giờ",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1247",
    "hanzi": "笑",
    "pinyin": "xiào",
    "en": "to laugh; smile",
    "vi": "cười ; nụ cười",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1248",
    "hanzi": "新",
    "pinyin": "xīn",
    "en": "new",
    "vi": "mới",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1249",
    "hanzi": "姓",
    "pinyin": "xìng",
    "en": "surname",
    "vi": "mang họ",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1250",
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "en": "to rest",
    "vi": "nghỉ ngơi",
    "topic": "health",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1251",
    "hanzi": "雪",
    "pinyin": "xuě",
    "en": "snow",
    "vi": "tuyết",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1252",
    "hanzi": "颜色",
    "pinyin": "yánsè",
    "en": "colour",
    "vi": "màu sắc",
    "topic": "shopping",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1253",
    "hanzi": "眼睛",
    "pinyin": "yǎnjing",
    "en": "eye",
    "vi": "mắt ",
    "topic": "health",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1254",
    "hanzi": "羊肉",
    "pinyin": "yángròu",
    "en": "mutton",
    "vi": "thịt cừu",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1255",
    "hanzi": "要",
    "pinyin": "yào",
    "en": "want; be going to; ask for; demand",
    "vi": "muốn; sẽ; cần",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1256",
    "hanzi": "药",
    "pinyin": "yào",
    "en": "medicine",
    "vi": "thuốc",
    "topic": "health",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1257",
    "hanzi": "也",
    "pinyin": "yě",
    "en": "too; also",
    "vi": "cũng",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5670",
    "hanzi": "一下",
    "pinyin": "yīxià",
    "en": "[used after a verb] give something a go",
    "vi": "một chút (sau động từ)",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1258",
    "hanzi": "已经",
    "pinyin": "yǐjīng",
    "en": "already",
    "vi": "đã",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1259",
    "hanzi": "一起",
    "pinyin": "yìqǐ",
    "en": "together",
    "vi": "cùng nhau",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1260",
    "hanzi": "意思",
    "pinyin": "yìsi",
    "en": "meaning",
    "vi": "ý nghĩa; ý",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1261",
    "hanzi": "阴",
    "pinyin": "yīn",
    "en": "cloudy",
    "vi": "nhiều mây",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5671",
    "hanzi": "因为……所以……",
    "pinyin": "yīn wèi suǒ yǐ",
    "en": "because",
    "vi": "bởi vì… nên…",
    "topic": "social",
    "level": 2,
    "audioText": "因为下雨，所以我不出门。"
  },
  {
    "id": "cn-hsk20-word-1263",
    "hanzi": "游泳",
    "pinyin": "yóuyǒng",
    "en": "swimming",
    "vi": "bơi lội",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1264",
    "hanzi": "右边",
    "pinyin": "yòubian",
    "en": "on the right",
    "vi": "ở bên phải",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1265",
    "hanzi": "鱼",
    "pinyin": "yú",
    "en": "fish",
    "vi": "cá",
    "topic": "food",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1267",
    "hanzi": "远",
    "pinyin": "yuǎn",
    "en": "far",
    "vi": "xa",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1268",
    "hanzi": "运动",
    "pinyin": "yùndòng",
    "en": "sport",
    "vi": "thể thao",
    "topic": "hobbies",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1269",
    "hanzi": "再",
    "pinyin": "zài",
    "en": "again",
    "vi": "lại; lần nữa",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1270",
    "hanzi": "早上",
    "pinyin": "zǎoshang",
    "en": "early morning",
    "vi": "sáng sớm",
    "topic": "routine",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1272",
    "hanzi": "丈夫",
    "pinyin": "zhàngfu",
    "en": "husband",
    "vi": "chồng",
    "topic": "family",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1273",
    "hanzi": "找",
    "pinyin": "zhǎo",
    "en": "to find; to look for",
    "vi": "để tìm ; để tìm kiếm",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1274",
    "hanzi": "着",
    "pinyin": "zhe",
    "en": "-ing",
    "vi": "trợ từ chỉ trạng thái đang duy trì",
    "topic": "social",
    "level": 2,
    "audioText": "坐着"
  },
  {
    "id": "cn-hsk20-word-1275",
    "hanzi": "真",
    "pinyin": "zhēn",
    "en": "real; so (+adjective)",
    "vi": "thật; rất (trước tính từ)",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1276",
    "hanzi": "正在",
    "pinyin": "zhèngzài",
    "en": "to be in the process of",
    "vi": "đang trong quá trình",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-5672",
    "hanzi": "只",
    "pinyin": "zhī",
    "en": "individual [measure word for small animals]",
    "vi": "cá nhân [từ đo lường cho động vật nhỏ]",
    "topic": "social",
    "level": 2,
    "audioText": "一只猫"
  },
  {
    "id": "cn-hsk20-word-3395",
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "en": "know; realise; be aware of",
    "vi": "biết; nhận ra; nhận thức được",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1277",
    "hanzi": "准备",
    "pinyin": "zhǔnbèi",
    "en": "to prepare",
    "vi": "chuẩn bị",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1279",
    "hanzi": "走",
    "pinyin": "zǒu",
    "en": "go; walk",
    "vi": "đi; đi bộ",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1280",
    "hanzi": "最",
    "pinyin": "zuì",
    "en": "most",
    "vi": "hầu hết",
    "topic": "social",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1281",
    "hanzi": "左边",
    "pinyin": "zuǒbian",
    "en": "on the left",
    "vi": "ở bên trái",
    "topic": "directions",
    "level": 2
  },
  {
    "id": "cn-hsk20-word-1282",
    "hanzi": "阿姨",
    "pinyin": "āyí",
    "en": "auntie [mother's younger sister]",
    "vi": "dì/cô",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1283",
    "hanzi": "啊",
    "pinyin": "a",
    "en": "ah",
    "vi": "à",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1284",
    "hanzi": "矮",
    "pinyin": "ǎi",
    "en": "short [height]",
    "vi": "thấp",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1285",
    "hanzi": "爱好",
    "pinyin": "àihào",
    "en": "interests; hobbies",
    "vi": "sở thích",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1286",
    "hanzi": "安静",
    "pinyin": "ānjìng",
    "en": "to be quiet",
    "vi": "yên tĩnh",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1287",
    "hanzi": "把",
    "pinyin": "bǎ",
    "en": "grasp; [measure word for knives]",
    "vi": "cầm; lượng từ cho dao",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1288",
    "hanzi": "搬",
    "pinyin": "bān",
    "en": "to move",
    "vi": "di chuyển",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1289",
    "hanzi": "班",
    "pinyin": "bān",
    "en": "class",
    "vi": "lớp học",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1290",
    "hanzi": "半",
    "pinyin": "bàn",
    "en": "half",
    "vi": "một nửa",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1291",
    "hanzi": "办法",
    "pinyin": "bànfǎ",
    "en": "way; method; solution",
    "vi": "cách/giải pháp",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1292",
    "hanzi": "办公室",
    "pinyin": "bàngōngshì",
    "en": "office",
    "vi": "văn phòng",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1293",
    "hanzi": "帮忙",
    "pinyin": "bāngmáng",
    "en": "lend a hand",
    "vi": "giúp đỡ",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1294",
    "hanzi": "包",
    "pinyin": "bāo",
    "en": "a packet of; package",
    "vi": "gói; bưu kiện",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1295",
    "hanzi": "饱",
    "pinyin": "bǎo",
    "en": "full up; eaten to one’s satisfaction",
    "vi": "no",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1296",
    "hanzi": "北方",
    "pinyin": "běifāng",
    "en": "the north",
    "vi": "phía bắc",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1593",
    "hanzi": "被",
    "pinyin": "bèi",
    "en": "quilt; by (somebody/something)",
    "vi": "chăn bông; bởi (ai/cái gì)",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1298",
    "hanzi": "鼻子",
    "pinyin": "bízi",
    "en": "nose",
    "vi": "mũi",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1596",
    "hanzi": "笔记本",
    "pinyin": "bǐjìběn",
    "en": "notebook",
    "vi": "sổ tay",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1299",
    "hanzi": "比较",
    "pinyin": "bǐjiào",
    "en": "compare",
    "vi": "so sánh",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1300",
    "hanzi": "比赛",
    "pinyin": "bǐsài",
    "en": "competition; match",
    "vi": "cuộc thi; cuộc thi đấu",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1301",
    "hanzi": "必须",
    "pinyin": "bìxū",
    "en": "must",
    "vi": "phải",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1302",
    "hanzi": "变化",
    "pinyin": "biànhuà",
    "en": "change",
    "vi": "thay đổi",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-3613",
    "hanzi": "别人",
    "pinyin": "biéren",
    "en": "other people",
    "vi": "những người khác",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1306",
    "hanzi": "冰箱",
    "pinyin": "bīngxiāng",
    "en": "fridge",
    "vi": "tủ lạnh",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5673",
    "hanzi": "不但……而且……",
    "pinyin": "bù dàn ér qiě",
    "en": "not only……but also……",
    "vi": "không chỉ mà còn",
    "topic": "routine",
    "level": 3,
    "audioText": "他不但会说中文，而且会写汉字。"
  },
  {
    "id": "cn-hsk20-word-1308",
    "hanzi": "菜单",
    "pinyin": "càidān",
    "en": "menu",
    "vi": "thực đơn",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1309",
    "hanzi": "参加",
    "pinyin": "cānjiā",
    "en": "to take part",
    "vi": "tham gia",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1310",
    "hanzi": "草",
    "pinyin": "cǎo",
    "en": "grass",
    "vi": "cỏ",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1311",
    "hanzi": "层",
    "pinyin": "céng",
    "en": "storey",
    "vi": "tầng",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1312",
    "hanzi": "差",
    "pinyin": "chà",
    "en": "lack; lacking",
    "vi": "thiếu",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1616",
    "hanzi": "尝",
    "pinyin": "cháng",
    "en": "taste",
    "vi": "nếm",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1313",
    "hanzi": "超市",
    "pinyin": "chāoshì",
    "en": "supermarket",
    "vi": "siêu thị",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1314",
    "hanzi": "衬衫",
    "pinyin": "chènshān",
    "en": "shirt",
    "vi": "áo sơ mi",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1315",
    "hanzi": "成绩",
    "pinyin": "chéngjì",
    "en": "results; marks; achievement",
    "vi": "kết quả; dấu hiệu; thành tích",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1316",
    "hanzi": "城市",
    "pinyin": "chéngshì",
    "en": "city",
    "vi": "thành phố",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1317",
    "hanzi": "迟到",
    "pinyin": "chídào",
    "en": "arrive late",
    "vi": "đến muộn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1320",
    "hanzi": "除了",
    "pinyin": "chúle",
    "en": "apart from (\"chule...yiwai\" construction)",
    "vi": "ngoài… ra",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1147",
    "hanzi": "船",
    "pinyin": "chuán",
    "en": "boat; ship; ferry",
    "vi": "thuyền; tàu thủy; phà",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1321",
    "hanzi": "春",
    "pinyin": "chūn",
    "en": "spring",
    "vi": "mùa xuân",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1634",
    "hanzi": "词典",
    "pinyin": "cídiǎn",
    "en": "dictionary",
    "vi": "từ điển",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1323",
    "hanzi": "聪明",
    "pinyin": "cōngming",
    "en": "clever; intelligent",
    "vi": "thông minh",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1324",
    "hanzi": "打扫",
    "pinyin": "dǎsǎo",
    "en": "to clean",
    "vi": "dọn dẹp",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1325",
    "hanzi": "打算",
    "pinyin": "dǎsuàn",
    "en": "plan; intention",
    "vi": "dự định",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1326",
    "hanzi": "带",
    "pinyin": "dài",
    "en": "carry",
    "vi": "mang",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1327",
    "hanzi": "担心",
    "pinyin": "dānxīn",
    "en": "worry",
    "vi": "lo lắng",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1328",
    "hanzi": "蛋糕",
    "pinyin": "dàngāo",
    "en": "cake",
    "vi": "bánh ngọt",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1329",
    "hanzi": "当然",
    "pinyin": "dāngrán",
    "en": "of course",
    "vi": "tất nhiên",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5674",
    "hanzi": "地",
    "pinyin": "de",
    "en": "...ly [particle to connect adverb to verb]",
    "vi": "một cách…",
    "topic": "routine",
    "level": 3,
    "audioText": "慢慢地说"
  },
  {
    "id": "cn-hsk20-word-1331",
    "hanzi": "灯",
    "pinyin": "dēng",
    "en": "lamp",
    "vi": "đèn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1333",
    "hanzi": "地方",
    "pinyin": "dìfang",
    "en": "place",
    "vi": "địa điểm",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1334",
    "hanzi": "地铁",
    "pinyin": "dìtiě",
    "en": "underground train; tube; metro",
    "vi": "tàu điện ngầm",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1335",
    "hanzi": "地图",
    "pinyin": "dìtú",
    "en": "map",
    "vi": "bản đồ",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1336",
    "hanzi": "电梯",
    "pinyin": "diàntī",
    "en": "lift; elevator",
    "vi": "thang máy; thang máy",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1337",
    "hanzi": "电子邮件",
    "pinyin": "diànzǐyóujiàn",
    "en": "email",
    "vi": "e-mail",
    "topic": "technology",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1338",
    "hanzi": "东",
    "pinyin": "dōng",
    "en": "east",
    "vi": "phía đông",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1339",
    "hanzi": "冬",
    "pinyin": "dōng",
    "en": "winter",
    "vi": "mùa đông",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1340",
    "hanzi": "动物",
    "pinyin": "dòngwù",
    "en": "animals",
    "vi": "động vật",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1341",
    "hanzi": "短",
    "pinyin": "duǎn",
    "en": "short",
    "vi": "ngắn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1342",
    "hanzi": "段",
    "pinyin": "duàn",
    "en": "section; paragraph; [measure word for stories, pieces of music, recordings etc.]",
    "vi": "đoạn; lượng từ cho đoạn truyện/bản nhạc",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1343",
    "hanzi": "锻炼",
    "pinyin": "duànliàn",
    "en": "to engage in physical exercise",
    "vi": "tham gia tập thể dục",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1344",
    "hanzi": "多么",
    "pinyin": "duōme",
    "en": "how ...",
    "vi": "biết bao/thật…",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1345",
    "hanzi": "饿",
    "pinyin": "è",
    "en": "hungry",
    "vi": "đói bụng",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1347",
    "hanzi": "耳朵",
    "pinyin": "ěrduo",
    "en": "ears",
    "vi": "đôi tai",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1676",
    "hanzi": "发",
    "pinyin": "fā",
    "en": "to send (an email)",
    "vi": "gửi (email)",
    "topic": "technology",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1348",
    "hanzi": "发烧",
    "pinyin": "fāshāo",
    "en": "fever; have a fever",
    "vi": "sốt; bị sốt",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1349",
    "hanzi": "发现",
    "pinyin": "fāxiàn",
    "en": "discover",
    "vi": "phát hiện",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1350",
    "hanzi": "方便",
    "pinyin": "fāngbiàn",
    "en": "convenient",
    "vi": "thuận lợi",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1351",
    "hanzi": "放",
    "pinyin": "fàng",
    "en": "to put; set free",
    "vi": "đặt; thả",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1352",
    "hanzi": "放心",
    "pinyin": "fàngxīn",
    "en": "relax; feel relieved",
    "vi": "yên tâm",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1353",
    "hanzi": "分",
    "pinyin": "fēn",
    "en": "minute",
    "vi": "phút",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1354",
    "hanzi": "附近",
    "pinyin": "fùjìn",
    "en": "nearby",
    "vi": "gần đó",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1355",
    "hanzi": "复习",
    "pinyin": "fùxí",
    "en": "revise",
    "vi": "ôn tập",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1356",
    "hanzi": "干净",
    "pinyin": "gānjìng",
    "en": "clean",
    "vi": "sạch",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1358",
    "hanzi": "感冒",
    "pinyin": "gǎnmào",
    "en": "to catch a cold",
    "vi": "bị cảm lạnh",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5675",
    "hanzi": "感兴趣",
    "pinyin": "gǎnxìngqù",
    "en": "to be interested (in)",
    "vi": "có hứng thú",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1359",
    "hanzi": "刚才",
    "pinyin": "gāngcái",
    "en": "just now",
    "vi": "vừa nãy",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1711",
    "hanzi": "个子",
    "pinyin": "gèzi",
    "en": "height; stature",
    "vi": "chiều cao; tầm vóc",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1360",
    "hanzi": "跟",
    "pinyin": "gēn",
    "en": "with",
    "vi": "với",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1361",
    "hanzi": "根据",
    "pinyin": "gēnjù",
    "en": "according to",
    "vi": "theo",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2493",
    "hanzi": "更",
    "pinyin": "gèng",
    "en": "even more",
    "vi": "càng hơn/nhiều hơn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1168",
    "hanzi": "公斤",
    "pinyin": "gōngjīn",
    "en": "kilogram",
    "vi": "kilôgam",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1362",
    "hanzi": "公园",
    "pinyin": "gōngyuán",
    "en": "park",
    "vi": "công viên",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2519",
    "hanzi": "故事",
    "pinyin": "gùshi",
    "en": "story; tale; plot",
    "vi": "câu chuyện",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1363",
    "hanzi": "刮风",
    "pinyin": "guāfēng",
    "en": "windy",
    "vi": "có gió",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1364",
    "hanzi": "关",
    "pinyin": "guān",
    "en": "to close",
    "vi": "đóng cửa",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1365",
    "hanzi": "关系",
    "pinyin": "guānxì",
    "en": "relationship",
    "vi": "mối quan hệ",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1366",
    "hanzi": "关心",
    "pinyin": "guānxīn",
    "en": "care about",
    "vi": "quan tâm đến",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1367",
    "hanzi": "关于",
    "pinyin": "guānyú",
    "en": "about",
    "vi": "về",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1368",
    "hanzi": "国家",
    "pinyin": "guójiā",
    "en": "country",
    "vi": "quốc gia",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5676",
    "hanzi": "过",
    "pinyin": "guò",
    "en": "to celebrate (a birthday)",
    "vi": "mừng sinh nhật",
    "topic": "routine",
    "level": 3,
    "audioText": "过生日"
  },
  {
    "id": "cn-hsk20-word-1370",
    "hanzi": "过去",
    "pinyin": "guòqu",
    "en": "(in the) past",
    "vi": "(trong) quá khứ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1371",
    "hanzi": "还是",
    "pinyin": "háishì",
    "en": "...or...? [in a question]",
    "vi": "hay là…?",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1372",
    "hanzi": "害怕",
    "pinyin": "hàipà",
    "en": "afraid",
    "vi": "sợ",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1374",
    "hanzi": "黑板",
    "pinyin": "hēibǎn",
    "en": "blackboard",
    "vi": "bảng đen",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1750",
    "hanzi": "后来",
    "pinyin": "hòulái",
    "en": "afterward",
    "vi": "sau đó",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1375",
    "hanzi": "护照",
    "pinyin": "hùzhào",
    "en": "passport",
    "vi": "hộ chiếu",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5677",
    "hanzi": "花",
    "pinyin": "huā",
    "en": "spend",
    "vi": "tiêu",
    "topic": "shopping",
    "level": 3,
    "audioText": "花钱"
  },
  {
    "id": "cn-hsk20-word-5678",
    "hanzi": "花",
    "pinyin": "huā",
    "en": "flower",
    "vi": "hoa",
    "topic": "hobbies",
    "level": 3,
    "audioText": "一朵花"
  },
  {
    "id": "cn-hsk20-word-1378",
    "hanzi": "画",
    "pinyin": "huà",
    "en": "to draw; paint (pictures)",
    "vi": "vẽ",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1379",
    "hanzi": "坏",
    "pinyin": "huài",
    "en": "bad",
    "vi": "xấu/hỏng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1178",
    "hanzi": "欢迎",
    "pinyin": "huānyíng",
    "en": "to welcome",
    "vi": "chào đón",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5679",
    "hanzi": "还",
    "pinyin": "huán",
    "en": "to return",
    "vi": "trả lại",
    "topic": "routine",
    "level": 3,
    "audioText": "还书"
  },
  {
    "id": "cn-hsk20-word-1380",
    "hanzi": "环境",
    "pinyin": "huánjìng",
    "en": "environment",
    "vi": "môi trường",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1381",
    "hanzi": "换",
    "pinyin": "huàn",
    "en": "to change (to another one)",
    "vi": "đổi",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5680",
    "hanzi": "黄河",
    "pinyin": "huánghé",
    "en": "Yellow River",
    "vi": "sông Hoàng Hà",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1179",
    "hanzi": "回答",
    "pinyin": "huídá",
    "en": "reply",
    "vi": "hồi đáp",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1383",
    "hanzi": "会议",
    "pinyin": "huìyì",
    "en": "meeting",
    "vi": "cuộc họp",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1384",
    "hanzi": "或者",
    "pinyin": "huòzhě",
    "en": "perhaps",
    "vi": "hoặc/có lẽ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1385",
    "hanzi": "几乎",
    "pinyin": "jīhū",
    "en": "almost",
    "vi": "gần như",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1386",
    "hanzi": "机会",
    "pinyin": "jīhuì",
    "en": "opportunity",
    "vi": "cơ hội",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1387",
    "hanzi": "极",
    "pinyin": "jí",
    "en": "extreme",
    "vi": "vô cùng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1389",
    "hanzi": "记得",
    "pinyin": "jìde",
    "en": "to remember",
    "vi": "nhớ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1390",
    "hanzi": "季节",
    "pinyin": "jìjié",
    "en": "season",
    "vi": "mùa",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1391",
    "hanzi": "检查",
    "pinyin": "jiǎnchá",
    "en": "inspect",
    "vi": "kiểm tra",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1392",
    "hanzi": "简单",
    "pinyin": "jiǎndān",
    "en": "simple",
    "vi": "đơn giản",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1393",
    "hanzi": "健康",
    "pinyin": "jiànkāng",
    "en": "healthy; health",
    "vi": "khỏe mạnh; sức khỏe",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1394",
    "hanzi": "见面",
    "pinyin": "jiànmiàn",
    "en": "to meet",
    "vi": "gặp mặt",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1395",
    "hanzi": "讲",
    "pinyin": "jiǎng",
    "en": "speak",
    "vi": "nói/giảng",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1396",
    "hanzi": "教",
    "pinyin": "jiāo",
    "en": "to teach",
    "vi": "dạy",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1397",
    "hanzi": "脚",
    "pinyin": "jiǎo",
    "en": "foot",
    "vi": "chân",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1398",
    "hanzi": "角",
    "pinyin": "jiǎo",
    "en": "horn; corner; jiao (written) [unit of currency = 0.1 yuan]",
    "vi": "sừng; góc; hào",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1399",
    "hanzi": "接",
    "pinyin": "jiē",
    "en": "connect",
    "vi": "kết nối/đón",
    "topic": "technology",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1400",
    "hanzi": "街道",
    "pinyin": "jiēdào",
    "en": "road",
    "vi": "đường",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1401",
    "hanzi": "结婚",
    "pinyin": "jiéhūn",
    "en": "marry",
    "vi": "kết hôn",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1402",
    "hanzi": "节目",
    "pinyin": "jiémù",
    "en": "programme",
    "vi": "chương trình",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1403",
    "hanzi": "节日",
    "pinyin": "jiérì",
    "en": "festival",
    "vi": "lễ hội",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1404",
    "hanzi": "结束",
    "pinyin": "jiéshù",
    "en": "finish",
    "vi": "hoàn thành",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1405",
    "hanzi": "解决",
    "pinyin": "jiějué",
    "en": "to resolve; solve",
    "vi": "giải quyết",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1406",
    "hanzi": "借",
    "pinyin": "jiè",
    "en": "to lend",
    "vi": "cho mượn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1408",
    "hanzi": "经常",
    "pinyin": "jīngcháng",
    "en": "often; regularly",
    "vi": "thường; thường xuyên",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1409",
    "hanzi": "经过",
    "pinyin": "jīngguò",
    "en": "pass through",
    "vi": "đi qua",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1410",
    "hanzi": "经理",
    "pinyin": "jīnglǐ",
    "en": "manager",
    "vi": "quản lý",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1411",
    "hanzi": "久",
    "pinyin": "jiǔ",
    "en": "long time",
    "vi": "lâu rồi",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1412",
    "hanzi": "旧",
    "pinyin": "jiù",
    "en": "old; former",
    "vi": "cũ",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1414",
    "hanzi": "句子",
    "pinyin": "jùzi",
    "en": "sentence",
    "vi": "câu",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1415",
    "hanzi": "决定",
    "pinyin": "juédìng",
    "en": "decide",
    "vi": "quyết định",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1417",
    "hanzi": "渴",
    "pinyin": "kě",
    "en": "thirsty",
    "vi": "khát",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1418",
    "hanzi": "可爱",
    "pinyin": "kěài",
    "en": "lovely; loveable",
    "vi": "đáng yêu; đáng yêu",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1419",
    "hanzi": "刻",
    "pinyin": "kè",
    "en": "quarter (of an hour); to carve",
    "vi": "một khắc/15 phút; khắc",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1420",
    "hanzi": "客人",
    "pinyin": "kèrén",
    "en": "guest",
    "vi": "khách",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1421",
    "hanzi": "空调",
    "pinyin": "kōngtiáo",
    "en": "air-conditioning",
    "vi": "điều hòa không khí",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1422",
    "hanzi": "口",
    "pinyin": "kǒu",
    "en": "mouth; [measure word for family members]",
    "vi": "miệng; lượng từ hộ gia đình",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1423",
    "hanzi": "哭",
    "pinyin": "kū",
    "en": "cry",
    "vi": "khóc",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1424",
    "hanzi": "裤子",
    "pinyin": "kùzi",
    "en": "trousers",
    "vi": "quần dài",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1425",
    "hanzi": "筷子",
    "pinyin": "kuàizi",
    "en": "chopsticks",
    "vi": "đũa",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1426",
    "hanzi": "蓝",
    "pinyin": "lán",
    "en": "blue",
    "vi": "màu xanh da trời",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1427",
    "hanzi": "老",
    "pinyin": "lǎo",
    "en": "old; aged",
    "vi": "già/cũ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1428",
    "hanzi": "离开",
    "pinyin": "líkāi",
    "en": "leave",
    "vi": "rời khỏi",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1429",
    "hanzi": "礼物",
    "pinyin": "lǐwù",
    "en": "gift; present",
    "vi": "quà",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1430",
    "hanzi": "历史",
    "pinyin": "lìshǐ",
    "en": "history",
    "vi": "lịch sử",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1431",
    "hanzi": "脸",
    "pinyin": "liǎn",
    "en": "face",
    "vi": "khuôn mặt",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1432",
    "hanzi": "练习",
    "pinyin": "liànxí",
    "en": "to practise",
    "vi": "luyện tập",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1433",
    "hanzi": "辆",
    "pinyin": "liàng",
    "en": "[measure word for vehicles]",
    "vi": "lượng từ cho xe",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1853",
    "hanzi": "聊天",
    "pinyin": "liáotiān",
    "en": "to chat",
    "vi": "để trò chuyện",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1434",
    "hanzi": "了解",
    "pinyin": "liǎojiě",
    "en": "understand",
    "vi": "hiểu",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1435",
    "hanzi": "邻居",
    "pinyin": "línjū",
    "en": "neighbour",
    "vi": "hàng xóm",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1859",
    "hanzi": "留学",
    "pinyin": "liúxué",
    "en": "study abroad",
    "vi": "du học",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1436",
    "hanzi": "楼",
    "pinyin": "lóu",
    "en": "multi-storied building",
    "vi": "tòa nhà nhiều tầng",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1437",
    "hanzi": "绿",
    "pinyin": "lǜ",
    "en": "green",
    "vi": "màu xanh lá",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1438",
    "hanzi": "马",
    "pinyin": "mǎ",
    "en": "horse",
    "vi": "ngựa",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1201",
    "hanzi": "马上",
    "pinyin": "mǎshàng",
    "en": "immediately",
    "vi": "ngay lập tức",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1439",
    "hanzi": "满意",
    "pinyin": "mǎnyì",
    "en": "pleased; satisfied",
    "vi": "vừa lòng; thỏa mãn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1440",
    "hanzi": "帽子",
    "pinyin": "màozi",
    "en": "hat",
    "vi": "mũ",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1441",
    "hanzi": "米",
    "pinyin": "mǐ",
    "en": "rice; metre",
    "vi": "gạo; mét",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1442",
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "en": "bread",
    "vi": "bánh mỳ",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1444",
    "hanzi": "明白",
    "pinyin": "míngbai",
    "en": "to understand",
    "vi": "hiểu rõ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1445",
    "hanzi": "拿",
    "pinyin": "ná",
    "en": "to take",
    "vi": "cầm/lấy",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1446",
    "hanzi": "奶奶",
    "pinyin": "nǎinai",
    "en": "grandmother [father's mother]",
    "vi": "bà nội",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1447",
    "hanzi": "难",
    "pinyin": "nán",
    "en": "hard; difficult",
    "vi": "khó",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1448",
    "hanzi": "南",
    "pinyin": "nán",
    "en": "south",
    "vi": "phía nam",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1449",
    "hanzi": "难过",
    "pinyin": "nánguò",
    "en": "have a hard time",
    "vi": "buồn/khó chịu",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1450",
    "hanzi": "年级",
    "pinyin": "niánjí",
    "en": "(school) year/grade",
    "vi": "khối/lớp",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1451",
    "hanzi": "年轻",
    "pinyin": "niánqīng",
    "en": "young",
    "vi": "trẻ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1452",
    "hanzi": "鸟",
    "pinyin": "niǎo",
    "en": "bird",
    "vi": "chim",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1453",
    "hanzi": "努力",
    "pinyin": "nǔlì",
    "en": "hardworking",
    "vi": "chăm chỉ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1454",
    "hanzi": "爬山",
    "pinyin": "páshān",
    "en": "to climb hills/mountains",
    "vi": "leo núi",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1455",
    "hanzi": "盘子",
    "pinyin": "pánzi",
    "en": "tray",
    "vi": "đĩa",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1456",
    "hanzi": "胖",
    "pinyin": "pàng",
    "en": "fat",
    "vi": "mập",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1457",
    "hanzi": "啤酒",
    "pinyin": "píjiǔ",
    "en": "beer",
    "vi": "bia",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2885",
    "hanzi": "皮鞋",
    "pinyin": "píxié",
    "en": "leather shoes",
    "vi": "giày da",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1893",
    "hanzi": "瓶子",
    "pinyin": "píngzi",
    "en": "bottle",
    "vi": "cái chai",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1460",
    "hanzi": "骑",
    "pinyin": "qí",
    "en": "to ride (a bicycle, horse)",
    "vi": "đi xe/cưỡi",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1461",
    "hanzi": "奇怪",
    "pinyin": "qíguài",
    "en": "strange",
    "vi": "lạ lùng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1462",
    "hanzi": "其实",
    "pinyin": "qíshí",
    "en": "in fact",
    "vi": "trên thực tế",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1463",
    "hanzi": "其他",
    "pinyin": "qítā",
    "en": "other",
    "vi": "khác",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1898",
    "hanzi": "起飞",
    "pinyin": "qǐfēi",
    "en": "take off [plane]",
    "vi": "cất cánh",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2910",
    "hanzi": "起来",
    "pinyin": "qǐlái",
    "en": "stand up; sit up; rise to one's feet",
    "vi": "đứng lên; ngồi dậy; đứng dậy",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1465",
    "hanzi": "清楚",
    "pinyin": "qīngchu",
    "en": "clear",
    "vi": "rõ ràng",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1910",
    "hanzi": "请假",
    "pinyin": "qǐngjià",
    "en": "ask for leave",
    "vi": "xin nghỉ phép",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1466",
    "hanzi": "秋",
    "pinyin": "qiū",
    "en": "autumn",
    "vi": "mùa thu",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1467",
    "hanzi": "裙子",
    "pinyin": "qúnzi",
    "en": "skirt",
    "vi": "váy ngắn",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1468",
    "hanzi": "然后",
    "pinyin": "ránhòu",
    "en": "and then; after that",
    "vi": "váy",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5681",
    "hanzi": "热情",
    "pinyin": "rèqíng",
    "en": "enthusiastic",
    "vi": "nhiệt tình",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1470",
    "hanzi": "认为",
    "pinyin": "rènwéi",
    "en": "to think that; consider",
    "vi": "nhiệt tình",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1471",
    "hanzi": "认真",
    "pinyin": "rènzhēn",
    "en": "earnest",
    "vi": "cho rằng",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1472",
    "hanzi": "容易",
    "pinyin": "róngyì",
    "en": "easy",
    "vi": "nghiêm túc",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1473",
    "hanzi": "如果",
    "pinyin": "rúguǒ",
    "en": "if",
    "vi": "dễ",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1474",
    "hanzi": "伞",
    "pinyin": "sǎn",
    "en": "umbrella",
    "vi": "nếu",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1475",
    "hanzi": "上网",
    "pinyin": "shàngwǎng",
    "en": "get on the internet",
    "vi": "truy cập internet",
    "topic": "technology",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1476",
    "hanzi": "生气",
    "pinyin": "shēngqì",
    "en": "to get angry",
    "vi": "tức giận",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1477",
    "hanzi": "声音",
    "pinyin": "shēngyīn",
    "en": "sound",
    "vi": "âm thanh",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1954",
    "hanzi": "试",
    "pinyin": "shì",
    "en": "to try",
    "vi": "thử",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1479",
    "hanzi": "世界",
    "pinyin": "shìjiè",
    "en": "world",
    "vi": "thế giới",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1480",
    "hanzi": "瘦",
    "pinyin": "shòu",
    "en": "thin",
    "vi": "gầy",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1481",
    "hanzi": "舒服",
    "pinyin": "shūfu",
    "en": "comfortable",
    "vi": "thoải mái",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1482",
    "hanzi": "叔叔",
    "pinyin": "shūshu",
    "en": "uncle [father's younger brother]",
    "vi": "chú/bác",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1483",
    "hanzi": "树",
    "pinyin": "shù",
    "en": "tree",
    "vi": "cây",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1484",
    "hanzi": "数学",
    "pinyin": "shùxué",
    "en": "maths",
    "vi": "môn toán",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1485",
    "hanzi": "刷牙",
    "pinyin": "shuāyá",
    "en": "brush teeth",
    "vi": "đánh răng",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1486",
    "hanzi": "双",
    "pinyin": "shuāng",
    "en": "a pair of",
    "vi": "một cặp",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1487",
    "hanzi": "水平",
    "pinyin": "shuǐpíng",
    "en": "level",
    "vi": "trình độ",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1488",
    "hanzi": "司机",
    "pinyin": "sījī",
    "en": "driver",
    "vi": "tài xế",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1490",
    "hanzi": "太阳",
    "pinyin": "tàiyáng",
    "en": "sun",
    "vi": "mặt trời",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1492",
    "hanzi": "特别",
    "pinyin": "tèbié",
    "en": "special; especially",
    "vi": "đặc biệt",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1493",
    "hanzi": "疼",
    "pinyin": "téng",
    "en": "pain",
    "vi": "đau",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1494",
    "hanzi": "提高",
    "pinyin": "tígāo",
    "en": "raise",
    "vi": "nâng cao",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1495",
    "hanzi": "体育",
    "pinyin": "tǐyù",
    "en": "physical education",
    "vi": "giáo dục thể chất",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1496",
    "hanzi": "甜",
    "pinyin": "tián",
    "en": "sweet",
    "vi": "ngọt",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1497",
    "hanzi": "条",
    "pinyin": "tiáo",
    "en": "[measure word for long pieces (hair, branch, trousers etc.)]",
    "vi": "lượng từ cho vật dài",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1498",
    "hanzi": "同事",
    "pinyin": "tóngshì",
    "en": "colleague",
    "vi": "đồng nghiệp",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1499",
    "hanzi": "同意",
    "pinyin": "tóngyì",
    "en": "to agree",
    "vi": "đồng ý",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1500",
    "hanzi": "头发",
    "pinyin": "tóufa",
    "en": "hair",
    "vi": "tóc",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1501",
    "hanzi": "突然",
    "pinyin": "tūrán",
    "en": "suddenly",
    "vi": "đột nhiên",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1502",
    "hanzi": "图书馆",
    "pinyin": "túshūguǎn",
    "en": "library",
    "vi": "thư viện",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1503",
    "hanzi": "腿",
    "pinyin": "tuǐ",
    "en": "leg",
    "vi": "chân",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1504",
    "hanzi": "完成",
    "pinyin": "wánchéng",
    "en": "complete",
    "vi": "hoàn thành",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1505",
    "hanzi": "碗",
    "pinyin": "wǎn",
    "en": "a bowl of",
    "vi": "một bát",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1506",
    "hanzi": "万",
    "pinyin": "wàn",
    "en": "ten thousand",
    "vi": "mười nghìn",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1507",
    "hanzi": "忘记",
    "pinyin": "wàngjì",
    "en": "forget",
    "vi": "quên",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1508",
    "hanzi": "位",
    "pinyin": "wèi",
    "en": "position",
    "vi": "vị trí; người (lịch sự)",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1509",
    "hanzi": "为",
    "pinyin": "wèi",
    "en": "for (someone; something); to do; to be",
    "vi": "cho/vì",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1510",
    "hanzi": "为了",
    "pinyin": "wèile",
    "en": "in order to",
    "vi": "để",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1511",
    "hanzi": "文化",
    "pinyin": "wénhuà",
    "en": "culture",
    "vi": "văn hoá",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1512",
    "hanzi": "西",
    "pinyin": "xī",
    "en": "west",
    "vi": "hướng tây",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1513",
    "hanzi": "习惯",
    "pinyin": "xíguàn",
    "en": "be used to",
    "vi": "quen với",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1514",
    "hanzi": "洗手间",
    "pinyin": "xǐshǒujiān",
    "en": "toilets; washroom",
    "vi": "nhà vệ sinh; nhà vệ sinh",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1515",
    "hanzi": "洗澡",
    "pinyin": "xǐzǎo",
    "en": "have a shower; bath",
    "vi": "tắm",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1516",
    "hanzi": "夏",
    "pinyin": "xià",
    "en": "summer",
    "vi": "mùa hè",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1517",
    "hanzi": "先",
    "pinyin": "xiān",
    "en": "first",
    "vi": "trước",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1518",
    "hanzi": "香蕉",
    "pinyin": "xiāngjiāo",
    "en": "banana",
    "vi": "chuối",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1520",
    "hanzi": "相信",
    "pinyin": "xiāngxìn",
    "en": "to believe",
    "vi": "tin tưởng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-3219",
    "hanzi": "像",
    "pinyin": "xiàng",
    "en": "likeness; resemble; look as if",
    "vi": "giống như",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1521",
    "hanzi": "向",
    "pinyin": "xiàng",
    "en": "towards",
    "vi": "hướng về",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1522",
    "hanzi": "小心",
    "pinyin": "xiǎoxīn",
    "en": "take care",
    "vi": "cẩn thận",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1523",
    "hanzi": "校长",
    "pinyin": "xiàozhǎng",
    "en": "head teacher; principal",
    "vi": "hiệu trưởng",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1525",
    "hanzi": "新闻",
    "pinyin": "xīnwén",
    "en": "news",
    "vi": "tin tức",
    "topic": "technology",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1526",
    "hanzi": "新鲜",
    "pinyin": "xīnxiān",
    "en": "fresh",
    "vi": "tươi",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2042",
    "hanzi": "信用卡",
    "pinyin": "xìnyòngkǎ",
    "en": "credit card",
    "vi": "thẻ tín dụng",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1528",
    "hanzi": "行李箱",
    "pinyin": "xínglixiāng",
    "en": "trunk [luggage]",
    "vi": "vali",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1530",
    "hanzi": "熊猫",
    "pinyin": "xióngmāo",
    "en": "panda",
    "vi": "gấu trúc",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1531",
    "hanzi": "需要",
    "pinyin": "xūyào",
    "en": "need",
    "vi": "cần",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1532",
    "hanzi": "选择",
    "pinyin": "xuǎnzé",
    "en": "choice",
    "vi": "sự lựa chọn",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5682",
    "hanzi": "越",
    "pinyin": "è",
    "en": "the more...the more….",
    "vi": "càng… càng…",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1534",
    "hanzi": "要求",
    "pinyin": "yāoqiú",
    "en": "requirement",
    "vi": "yêu cầu",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1535",
    "hanzi": "爷爷",
    "pinyin": "yéye",
    "en": "grandfather [father's father]",
    "vi": "ông nội",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1544",
    "hanzi": "一般",
    "pinyin": "yībān",
    "en": "ordinary",
    "vi": "thông thường",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1545",
    "hanzi": "一边",
    "pinyin": "yībiān",
    "en": "on the one hand …",
    "vi": "vừa… vừa…",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1537",
    "hanzi": "一定",
    "pinyin": "yīdìng",
    "en": "definitely",
    "vi": "chắc chắn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1538",
    "hanzi": "一共",
    "pinyin": "yīgòng",
    "en": "altogether",
    "vi": "tổng cộng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1539",
    "hanzi": "一会儿",
    "pinyin": "yīhuìr",
    "en": "a short while",
    "vi": "một lát",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1540",
    "hanzi": "一样",
    "pinyin": "yīyàng",
    "en": "same; identical",
    "vi": "giống nhau",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1536",
    "hanzi": "一直",
    "pinyin": "yīzhí",
    "en": "straight on; always",
    "vi": "thẳng luôn; luôn luôn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1542",
    "hanzi": "以前",
    "pinyin": "yǐqián",
    "en": "before",
    "vi": "trước",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1546",
    "hanzi": "音乐",
    "pinyin": "yīnyuè",
    "en": "music",
    "vi": "âm nhạc",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1547",
    "hanzi": "银行",
    "pinyin": "yínháng",
    "en": "bank",
    "vi": "ngân hàng",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2076",
    "hanzi": "饮料",
    "pinyin": "yǐnliào",
    "en": "drink",
    "vi": "đồ uống",
    "topic": "food",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1548",
    "hanzi": "应该",
    "pinyin": "yīnggāi",
    "en": "should",
    "vi": "nên",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1549",
    "hanzi": "影响",
    "pinyin": "yǐngxiǎng",
    "en": "influence; to affect",
    "vi": "ảnh hưởng; ảnh hưởng đến",
    "topic": "work",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1550",
    "hanzi": "用",
    "pinyin": "yòng",
    "en": "to use",
    "vi": "sử dụng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1551",
    "hanzi": "游戏",
    "pinyin": "yóuxì",
    "en": "game",
    "vi": "trò chơi",
    "topic": "hobbies",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1552",
    "hanzi": "有名",
    "pinyin": "yǒumíng",
    "en": "famous",
    "vi": "nổi tiếng",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1553",
    "hanzi": "又",
    "pinyin": "yòu",
    "en": "again",
    "vi": "lại",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1554",
    "hanzi": "遇到",
    "pinyin": "yùdào",
    "en": "to meet",
    "vi": "gặp phải",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2098",
    "hanzi": "元",
    "pinyin": "yuán",
    "en": "yuan [unit of Chinese currency]; dollar",
    "vi": "nhân dân tệ",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1555",
    "hanzi": "愿意",
    "pinyin": "yuànyì",
    "en": "willing",
    "vi": "sẵn lòng",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1557",
    "hanzi": "月亮",
    "pinyin": "yuèliang",
    "en": "moon",
    "vi": "mặt trăng",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1559",
    "hanzi": "站",
    "pinyin": "zhàn",
    "en": "stand",
    "vi": "trạm; đứng",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1271",
    "hanzi": "张",
    "pinyin": "zhāng",
    "en": "to open up; to spread; [measure word for table, picture, paper etc]",
    "vi": "mở rộng; lượng từ tờ",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5683",
    "hanzi": "长",
    "pinyin": "zhǎng",
    "en": "to grow",
    "vi": "phát triển",
    "topic": "family",
    "level": 3,
    "audioText": "长大"
  },
  {
    "id": "cn-hsk20-word-1561",
    "hanzi": "着急",
    "pinyin": "zháojí",
    "en": "anxious",
    "vi": "lo lắng",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1562",
    "hanzi": "照顾",
    "pinyin": "zhàogu",
    "en": "to look after",
    "vi": "chăm sóc",
    "topic": "family",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1563",
    "hanzi": "照片",
    "pinyin": "zhàopiàn",
    "en": "photograph",
    "vi": "bức ảnh",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1564",
    "hanzi": "照相机",
    "pinyin": "zhàoxiàngjī",
    "en": "camera",
    "vi": "máy ảnh",
    "topic": "technology",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5684",
    "hanzi": "只",
    "pinyin": "zhǐ",
    "en": "only",
    "vi": "chỉ",
    "topic": "routine",
    "level": 3,
    "audioText": "只有"
  },
  {
    "id": "cn-hsk20-word-5685",
    "hanzi": "只有……才……",
    "pinyin": "zhǐ yǒu cái",
    "en": "only if…then...",
    "vi": "chỉ nếu…thì…",
    "topic": "routine",
    "level": 3,
    "audioText": "只有认真学习，才能进步。"
  },
  {
    "id": "cn-hsk20-word-1566",
    "hanzi": "中间",
    "pinyin": "zhōngjiān",
    "en": "middle",
    "vi": "ở giữa",
    "topic": "directions",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2135",
    "hanzi": "中文",
    "pinyin": "zhōngwén",
    "en": "Chinese [written language]",
    "vi": "tiếng Trung viết",
    "topic": "school",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1567",
    "hanzi": "终于",
    "pinyin": "zhōngyú",
    "en": "at last",
    "vi": "cuối cùng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-5686",
    "hanzi": "种",
    "pinyin": "zhǒng",
    "en": "kind",
    "vi": "loại",
    "topic": "shopping",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1569",
    "hanzi": "重要",
    "pinyin": "zhòngyào",
    "en": "important",
    "vi": "quan trọng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1570",
    "hanzi": "周末",
    "pinyin": "zhōumò",
    "en": "weekend",
    "vi": "ngày cuối tuần",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1571",
    "hanzi": "主要",
    "pinyin": "zhǔyào",
    "en": "mainly",
    "vi": "chủ yếu",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1573",
    "hanzi": "注意",
    "pinyin": "zhùyì",
    "en": "take note of",
    "vi": "chú ý",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1575",
    "hanzi": "自己",
    "pinyin": "zìjǐ",
    "en": "self; oneself",
    "vi": "bản thân; chính mình",
    "topic": "social",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1278",
    "hanzi": "自行车",
    "pinyin": "zìxíngchē",
    "en": "bicycle",
    "vi": "xe đạp",
    "topic": "travel",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1576",
    "hanzi": "总是",
    "pinyin": "zǒngshì",
    "en": "always",
    "vi": "luôn luôn",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2157",
    "hanzi": "嘴",
    "pinyin": "zuǐ",
    "en": "mouth",
    "vi": "miệng",
    "topic": "health",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-2159",
    "hanzi": "最后",
    "pinyin": "zuìhòu",
    "en": "lastly",
    "vi": "cuối cùng",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1577",
    "hanzi": "最近",
    "pinyin": "zuìjìn",
    "en": "recently",
    "vi": "gần đây",
    "topic": "routine",
    "level": 3
  },
  {
    "id": "cn-hsk20-word-1578",
    "hanzi": "作业",
    "pinyin": "zuòyè",
    "en": "homework",
    "vi": "bài tập về nhà",
    "topic": "school",
    "level": 3
  }
];
  const groups = [
  {
    "id": "cn-hsk20-l3-travel-1",
    "title": "HSK 3 · Travel 1",
    "title_vi": "HSK 3 · Du lịch 1",
    "topic": "travel",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1296",
      "cn-hsk20-word-1316",
      "cn-hsk20-word-1147",
      "cn-hsk20-word-1321",
      "cn-hsk20-word-1335",
      "cn-hsk20-word-1338",
      "cn-hsk20-word-1339",
      "cn-hsk20-word-1368",
      "cn-hsk20-word-1375"
    ]
  },
  {
    "id": "cn-hsk20-l3-travel-2",
    "title": "HSK 3 · Travel 2",
    "title_vi": "HSK 3 · Du lịch 2",
    "topic": "travel",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-5680",
      "cn-hsk20-word-1433",
      "cn-hsk20-word-1438",
      "cn-hsk20-word-1448",
      "cn-hsk20-word-1460",
      "cn-hsk20-word-1898",
      "cn-hsk20-word-1466",
      "cn-hsk20-word-1479",
      "cn-hsk20-word-1488"
    ]
  },
  {
    "id": "cn-hsk20-l3-travel-3",
    "title": "HSK 3 · Travel 3",
    "title_vi": "HSK 3 · Du lịch 3",
    "topic": "travel",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1490",
      "cn-hsk20-word-1512",
      "cn-hsk20-word-1516",
      "cn-hsk20-word-1528",
      "cn-hsk20-word-1557",
      "cn-hsk20-word-1278"
    ]
  },
  {
    "id": "cn-hsk20-l3-directions-1",
    "title": "HSK 3 · Directions 1",
    "title_vi": "HSK 3 · Hỏi đường 1",
    "topic": "directions",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1311",
      "cn-hsk20-word-1333",
      "cn-hsk20-word-1334",
      "cn-hsk20-word-1336",
      "cn-hsk20-word-1350",
      "cn-hsk20-word-1400",
      "cn-hsk20-word-1409",
      "cn-hsk20-word-1436",
      "cn-hsk20-word-1514"
    ]
  },
  {
    "id": "cn-hsk20-l3-directions-2",
    "title": "HSK 3 · Directions 2",
    "title_vi": "HSK 3 · Hỏi đường 2",
    "topic": "directions",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1521",
      "cn-hsk20-word-1559",
      "cn-hsk20-word-1566"
    ]
  },
  {
    "id": "cn-hsk20-l3-shopping-1",
    "title": "HSK 3 · Shopping 1",
    "title_vi": "HSK 3 · Mua sắm 1",
    "topic": "shopping",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1313",
      "cn-hsk20-word-1314",
      "cn-hsk20-word-1168",
      "cn-hsk20-word-5677",
      "cn-hsk20-word-1381",
      "cn-hsk20-word-1398",
      "cn-hsk20-word-1412",
      "cn-hsk20-word-1424",
      "cn-hsk20-word-1426"
    ]
  },
  {
    "id": "cn-hsk20-l3-shopping-2",
    "title": "HSK 3 · Shopping 2",
    "title_vi": "HSK 3 · Mua sắm 2",
    "topic": "shopping",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1437",
      "cn-hsk20-word-1440",
      "cn-hsk20-word-2885",
      "cn-hsk20-word-1893",
      "cn-hsk20-word-1467",
      "cn-hsk20-word-1486",
      "cn-hsk20-word-1497",
      "cn-hsk20-word-1506",
      "cn-hsk20-word-2042"
    ]
  },
  {
    "id": "cn-hsk20-l3-shopping-3",
    "title": "HSK 3 · Shopping 3",
    "title_vi": "HSK 3 · Mua sắm 3",
    "topic": "shopping",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1547",
      "cn-hsk20-word-2098",
      "cn-hsk20-word-1271",
      "cn-hsk20-word-5686"
    ]
  },
  {
    "id": "cn-hsk20-l3-food-1",
    "title": "HSK 3 · Food 1",
    "title_vi": "HSK 3 · Ăn uống 1",
    "topic": "food",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1294",
      "cn-hsk20-word-1295",
      "cn-hsk20-word-1306",
      "cn-hsk20-word-1308",
      "cn-hsk20-word-1616",
      "cn-hsk20-word-1328",
      "cn-hsk20-word-1345",
      "cn-hsk20-word-1425",
      "cn-hsk20-word-1441"
    ]
  },
  {
    "id": "cn-hsk20-l3-food-2",
    "title": "HSK 3 · Food 2",
    "title_vi": "HSK 3 · Ăn uống 2",
    "topic": "food",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1442",
      "cn-hsk20-word-1455",
      "cn-hsk20-word-1457",
      "cn-hsk20-word-1496",
      "cn-hsk20-word-1505",
      "cn-hsk20-word-1518",
      "cn-hsk20-word-1526",
      "cn-hsk20-word-2076"
    ]
  },
  {
    "id": "cn-hsk20-l3-school-1",
    "title": "HSK 3 · Study 1",
    "title_vi": "HSK 3 · Học tập 1",
    "topic": "school",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1289",
      "cn-hsk20-word-1596",
      "cn-hsk20-word-1300",
      "cn-hsk20-word-1309",
      "cn-hsk20-word-1315",
      "cn-hsk20-word-1634",
      "cn-hsk20-word-1342",
      "cn-hsk20-word-1355",
      "cn-hsk20-word-1374"
    ]
  },
  {
    "id": "cn-hsk20-l3-school-2",
    "title": "HSK 3 · Study 2",
    "title_vi": "HSK 3 · Học tập 2",
    "topic": "school",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1395",
      "cn-hsk20-word-1396",
      "cn-hsk20-word-1414",
      "cn-hsk20-word-1432",
      "cn-hsk20-word-1859",
      "cn-hsk20-word-1450",
      "cn-hsk20-word-1471",
      "cn-hsk20-word-1484",
      "cn-hsk20-word-1487"
    ]
  },
  {
    "id": "cn-hsk20-l3-school-3",
    "title": "HSK 3 · Study 3",
    "title_vi": "HSK 3 · Học tập 3",
    "topic": "school",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1495",
      "cn-hsk20-word-1502",
      "cn-hsk20-word-1523",
      "cn-hsk20-word-2135",
      "cn-hsk20-word-1578"
    ]
  },
  {
    "id": "cn-hsk20-l3-family-1",
    "title": "HSK 3 · Family 1",
    "title_vi": "HSK 3 · Gia đình 1",
    "topic": "family",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1282",
      "cn-hsk20-word-1365",
      "cn-hsk20-word-1366",
      "cn-hsk20-word-1401",
      "cn-hsk20-word-1435",
      "cn-hsk20-word-1446",
      "cn-hsk20-word-1482",
      "cn-hsk20-word-1535",
      "cn-hsk20-word-5683"
    ]
  },
  {
    "id": "cn-hsk20-l3-family-2",
    "title": "HSK 3 · Family 2",
    "title_vi": "HSK 3 · Gia đình 2",
    "topic": "family",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1562"
    ]
  },
  {
    "id": "cn-hsk20-l3-health-1",
    "title": "HSK 3 · Health 1",
    "title_vi": "HSK 3 · Sức khỏe 1",
    "topic": "health",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1284",
      "cn-hsk20-word-1298",
      "cn-hsk20-word-1327",
      "cn-hsk20-word-1343",
      "cn-hsk20-word-1347",
      "cn-hsk20-word-1348",
      "cn-hsk20-word-1354",
      "cn-hsk20-word-1358",
      "cn-hsk20-word-1372"
    ]
  },
  {
    "id": "cn-hsk20-l3-health-2",
    "title": "HSK 3 · Health 2",
    "title_vi": "HSK 3 · Sức khỏe 2",
    "topic": "health",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1391",
      "cn-hsk20-word-1393",
      "cn-hsk20-word-1397",
      "cn-hsk20-word-1422",
      "cn-hsk20-word-1423",
      "cn-hsk20-word-1449",
      "cn-hsk20-word-1456",
      "cn-hsk20-word-1465",
      "cn-hsk20-word-1476"
    ]
  },
  {
    "id": "cn-hsk20-l3-health-3",
    "title": "HSK 3 · Health 3",
    "title_vi": "HSK 3 · Sức khỏe 3",
    "topic": "health",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1477",
      "cn-hsk20-word-1480",
      "cn-hsk20-word-1481",
      "cn-hsk20-word-1485",
      "cn-hsk20-word-1493",
      "cn-hsk20-word-1500",
      "cn-hsk20-word-1503",
      "cn-hsk20-word-1522",
      "cn-hsk20-word-1561"
    ]
  },
  {
    "id": "cn-hsk20-l3-health-4",
    "title": "HSK 3 · Health 4",
    "title_vi": "HSK 3 · Sức khỏe 4",
    "topic": "health",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-2157"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-1",
    "title": "HSK 3 · Daily life 1",
    "title_vi": "HSK 3 · Sinh hoạt 1",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1286",
      "cn-hsk20-word-1287",
      "cn-hsk20-word-1288",
      "cn-hsk20-word-1290",
      "cn-hsk20-word-1291",
      "cn-hsk20-word-1593",
      "cn-hsk20-word-1299",
      "cn-hsk20-word-1301",
      "cn-hsk20-word-1302"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-2",
    "title": "HSK 3 · Daily life 2",
    "title_vi": "HSK 3 · Sinh hoạt 2",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-5673",
      "cn-hsk20-word-1312",
      "cn-hsk20-word-1317",
      "cn-hsk20-word-1320",
      "cn-hsk20-word-1323",
      "cn-hsk20-word-1324",
      "cn-hsk20-word-1325",
      "cn-hsk20-word-1326",
      "cn-hsk20-word-5674"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-3",
    "title": "HSK 3 · Daily life 3",
    "title_vi": "HSK 3 · Sinh hoạt 3",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1331",
      "cn-hsk20-word-1341",
      "cn-hsk20-word-1344",
      "cn-hsk20-word-1349",
      "cn-hsk20-word-1351",
      "cn-hsk20-word-1352",
      "cn-hsk20-word-1353",
      "cn-hsk20-word-1356",
      "cn-hsk20-word-5675"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-4",
    "title": "HSK 3 · Daily life 4",
    "title_vi": "HSK 3 · Sinh hoạt 4",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1359",
      "cn-hsk20-word-1711",
      "cn-hsk20-word-1360",
      "cn-hsk20-word-1361",
      "cn-hsk20-word-2493",
      "cn-hsk20-word-1363",
      "cn-hsk20-word-1364",
      "cn-hsk20-word-1367",
      "cn-hsk20-word-5676"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-5",
    "title": "HSK 3 · Daily life 5",
    "title_vi": "HSK 3 · Sinh hoạt 5",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1370",
      "cn-hsk20-word-1371",
      "cn-hsk20-word-1750",
      "cn-hsk20-word-1379",
      "cn-hsk20-word-5679",
      "cn-hsk20-word-1380",
      "cn-hsk20-word-1179",
      "cn-hsk20-word-1384",
      "cn-hsk20-word-1385"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-6",
    "title": "HSK 3 · Daily life 6",
    "title_vi": "HSK 3 · Sinh hoạt 6",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1387",
      "cn-hsk20-word-1389",
      "cn-hsk20-word-1390",
      "cn-hsk20-word-1392",
      "cn-hsk20-word-1403",
      "cn-hsk20-word-1404",
      "cn-hsk20-word-1406",
      "cn-hsk20-word-1408",
      "cn-hsk20-word-1411"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-7",
    "title": "HSK 3 · Daily life 7",
    "title_vi": "HSK 3 · Sinh hoạt 7",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1415",
      "cn-hsk20-word-1417",
      "cn-hsk20-word-1419",
      "cn-hsk20-word-1421",
      "cn-hsk20-word-1427",
      "cn-hsk20-word-1428",
      "cn-hsk20-word-1429",
      "cn-hsk20-word-1430",
      "cn-hsk20-word-1431"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-8",
    "title": "HSK 3 · Daily life 8",
    "title_vi": "HSK 3 · Sinh hoạt 8",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1434",
      "cn-hsk20-word-1201",
      "cn-hsk20-word-1439",
      "cn-hsk20-word-1444",
      "cn-hsk20-word-1445",
      "cn-hsk20-word-1447",
      "cn-hsk20-word-1451",
      "cn-hsk20-word-1453",
      "cn-hsk20-word-1461"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-9",
    "title": "HSK 3 · Daily life 9",
    "title_vi": "HSK 3 · Sinh hoạt 9",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-2910",
      "cn-hsk20-word-1910",
      "cn-hsk20-word-1468",
      "cn-hsk20-word-1472",
      "cn-hsk20-word-1473",
      "cn-hsk20-word-1474",
      "cn-hsk20-word-1954",
      "cn-hsk20-word-1501",
      "cn-hsk20-word-1507"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-10",
    "title": "HSK 3 · Daily life 10",
    "title_vi": "HSK 3 · Sinh hoạt 10",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1508",
      "cn-hsk20-word-1509",
      "cn-hsk20-word-1510",
      "cn-hsk20-word-1511",
      "cn-hsk20-word-1513",
      "cn-hsk20-word-1515",
      "cn-hsk20-word-1517",
      "cn-hsk20-word-1520",
      "cn-hsk20-word-3219"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-11",
    "title": "HSK 3 · Daily life 11",
    "title_vi": "HSK 3 · Sinh hoạt 11",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1531",
      "cn-hsk20-word-5682",
      "cn-hsk20-word-1544",
      "cn-hsk20-word-1545",
      "cn-hsk20-word-1537",
      "cn-hsk20-word-1538",
      "cn-hsk20-word-1539",
      "cn-hsk20-word-1540",
      "cn-hsk20-word-1536"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-12",
    "title": "HSK 3 · Daily life 12",
    "title_vi": "HSK 3 · Sinh hoạt 12",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1542",
      "cn-hsk20-word-1548",
      "cn-hsk20-word-1550",
      "cn-hsk20-word-1553",
      "cn-hsk20-word-1563",
      "cn-hsk20-word-5684",
      "cn-hsk20-word-5685",
      "cn-hsk20-word-1567",
      "cn-hsk20-word-1569"
    ]
  },
  {
    "id": "cn-hsk20-l3-routine-13",
    "title": "HSK 3 · Daily life 13",
    "title_vi": "HSK 3 · Sinh hoạt 13",
    "topic": "routine",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1570",
      "cn-hsk20-word-1571",
      "cn-hsk20-word-1573",
      "cn-hsk20-word-1576",
      "cn-hsk20-word-2159",
      "cn-hsk20-word-1577"
    ]
  },
  {
    "id": "cn-hsk20-l3-hobbies-1",
    "title": "HSK 3 · Hobbies 1",
    "title_vi": "HSK 3 · Sở thích 1",
    "topic": "hobbies",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1285",
      "cn-hsk20-word-1310",
      "cn-hsk20-word-1340",
      "cn-hsk20-word-1362",
      "cn-hsk20-word-2519",
      "cn-hsk20-word-5678",
      "cn-hsk20-word-1378",
      "cn-hsk20-word-1402",
      "cn-hsk20-word-1452"
    ]
  },
  {
    "id": "cn-hsk20-l3-hobbies-2",
    "title": "HSK 3 · Hobbies 2",
    "title_vi": "HSK 3 · Sở thích 2",
    "topic": "hobbies",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1454",
      "cn-hsk20-word-1483",
      "cn-hsk20-word-1530",
      "cn-hsk20-word-1546",
      "cn-hsk20-word-1551"
    ]
  },
  {
    "id": "cn-hsk20-l3-work-1",
    "title": "HSK 3 · Work 1",
    "title_vi": "HSK 3 · Công việc 1",
    "topic": "work",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1292",
      "cn-hsk20-word-1383",
      "cn-hsk20-word-1386",
      "cn-hsk20-word-1405",
      "cn-hsk20-word-1410",
      "cn-hsk20-word-1494",
      "cn-hsk20-word-1498",
      "cn-hsk20-word-1504",
      "cn-hsk20-word-1534"
    ]
  },
  {
    "id": "cn-hsk20-l3-work-2",
    "title": "HSK 3 · Work 2",
    "title_vi": "HSK 3 · Công việc 2",
    "topic": "work",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1549"
    ]
  },
  {
    "id": "cn-hsk20-l3-technology-1",
    "title": "HSK 3 · Technology 1",
    "title_vi": "HSK 3 · Công nghệ 1",
    "topic": "technology",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1337",
      "cn-hsk20-word-1676",
      "cn-hsk20-word-1399",
      "cn-hsk20-word-1475",
      "cn-hsk20-word-1525",
      "cn-hsk20-word-1564"
    ]
  },
  {
    "id": "cn-hsk20-l3-social-1",
    "title": "HSK 3 · Conversation 1",
    "title_vi": "HSK 3 · Giao tiếp 1",
    "topic": "social",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1283",
      "cn-hsk20-word-1293",
      "cn-hsk20-word-3613",
      "cn-hsk20-word-1329",
      "cn-hsk20-word-1178",
      "cn-hsk20-word-1394",
      "cn-hsk20-word-1418",
      "cn-hsk20-word-1420",
      "cn-hsk20-word-1853"
    ]
  },
  {
    "id": "cn-hsk20-l3-social-2",
    "title": "HSK 3 · Conversation 2",
    "title_vi": "HSK 3 · Giao tiếp 2",
    "topic": "social",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1462",
      "cn-hsk20-word-1463",
      "cn-hsk20-word-5681",
      "cn-hsk20-word-1470",
      "cn-hsk20-word-1492",
      "cn-hsk20-word-1499",
      "cn-hsk20-word-1532",
      "cn-hsk20-word-1552",
      "cn-hsk20-word-1554"
    ]
  },
  {
    "id": "cn-hsk20-l3-social-3",
    "title": "HSK 3 · Conversation 3",
    "title_vi": "HSK 3 · Giao tiếp 3",
    "topic": "social",
    "level": 3,
    "word_ids": [
      "cn-hsk20-word-1555",
      "cn-hsk20-word-1575"
    ]
  },
  {
    "id": "cn-hsk20-l2-travel-1",
    "title": "HSK 2 · Travel 1",
    "title_vi": "HSK 2 · Du lịch 1",
    "topic": "travel",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1305",
      "cn-hsk20-word-1167",
      "cn-hsk20-word-1029",
      "cn-hsk20-word-1180",
      "cn-hsk20-word-1199",
      "cn-hsk20-word-1200",
      "cn-hsk20-word-1215"
    ]
  },
  {
    "id": "cn-hsk20-l2-directions-1",
    "title": "HSK 2 · Directions 1",
    "title_vi": "HSK 2 · Hỏi đường 1",
    "topic": "directions",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1145",
      "cn-hsk20-word-2325",
      "cn-hsk20-word-1153",
      "cn-hsk20-word-1407",
      "cn-hsk20-word-1186",
      "cn-hsk20-word-1197",
      "cn-hsk20-word-1212",
      "cn-hsk20-word-1236",
      "cn-hsk20-word-2009"
    ]
  },
  {
    "id": "cn-hsk20-l2-directions-2",
    "title": "HSK 2 · Directions 2",
    "title_vi": "HSK 2 · Hỏi đường 2",
    "topic": "directions",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1264",
      "cn-hsk20-word-1267",
      "cn-hsk20-word-1281"
    ]
  },
  {
    "id": "cn-hsk20-l2-shopping-1",
    "title": "HSK 2 · Shopping 1",
    "title_vi": "HSK 2 · Mua sắm 1",
    "topic": "shopping",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1170",
      "cn-hsk20-word-1182",
      "cn-hsk20-word-1202",
      "cn-hsk20-word-1214",
      "cn-hsk20-word-1252"
    ]
  },
  {
    "id": "cn-hsk20-l2-food-1",
    "title": "HSK 2 · Food 1",
    "title_vi": "HSK 2 · Ăn uống 1",
    "topic": "food",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1174",
      "cn-hsk20-word-1181",
      "cn-hsk20-word-1189",
      "cn-hsk20-word-1443",
      "cn-hsk20-word-1210",
      "cn-hsk20-word-1243",
      "cn-hsk20-word-1254",
      "cn-hsk20-word-1265"
    ]
  },
  {
    "id": "cn-hsk20-l2-school-1",
    "title": "HSK 2 · Study 1",
    "title_vi": "HSK 2 · Học tập 1",
    "topic": "school",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1183",
      "cn-hsk20-word-1191",
      "cn-hsk20-word-1194",
      "cn-hsk20-word-1464",
      "cn-hsk20-word-1234"
    ]
  },
  {
    "id": "cn-hsk20-l2-family-1",
    "title": "HSK 2 · Family 1",
    "title_vi": "HSK 2 · Gia đình 1",
    "topic": "family",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1156",
      "cn-hsk20-word-1165",
      "cn-hsk20-word-1173",
      "cn-hsk20-word-1184",
      "cn-hsk20-word-1206",
      "cn-hsk20-word-1216",
      "cn-hsk20-word-1272"
    ]
  },
  {
    "id": "cn-hsk20-l2-health-1",
    "title": "HSK 2 · Health 1",
    "title_vi": "HSK 2 · Sức khỏe 1",
    "topic": "health",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-2761",
      "cn-hsk20-word-1223",
      "cn-hsk20-word-1224",
      "cn-hsk20-word-1250",
      "cn-hsk20-word-1253",
      "cn-hsk20-word-1256"
    ]
  },
  {
    "id": "cn-hsk20-l2-routine-1",
    "title": "HSK 2 · Daily life 1",
    "title_vi": "HSK 2 · Sinh hoạt 1",
    "topic": "routine",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1217",
      "cn-hsk20-word-1073",
      "cn-hsk20-word-1222",
      "cn-hsk20-word-1226",
      "cn-hsk20-word-1239",
      "cn-hsk20-word-1246",
      "cn-hsk20-word-1270"
    ]
  },
  {
    "id": "cn-hsk20-l2-hobbies-1",
    "title": "HSK 2 · Hobbies 1",
    "title_vi": "HSK 2 · Sở thích 1",
    "topic": "hobbies",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1144",
      "cn-hsk20-word-1150",
      "cn-hsk20-word-1213",
      "cn-hsk20-word-1233",
      "cn-hsk20-word-1235",
      "cn-hsk20-word-1238",
      "cn-hsk20-word-1263",
      "cn-hsk20-word-1268"
    ]
  },
  {
    "id": "cn-hsk20-l2-work-1",
    "title": "HSK 2 · Work 1",
    "title_vi": "HSK 2 · Công việc 1",
    "topic": "work",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1139",
      "cn-hsk20-word-1162",
      "cn-hsk20-word-1164",
      "cn-hsk20-word-1166",
      "cn-hsk20-word-1169",
      "cn-hsk20-word-1185"
    ]
  },
  {
    "id": "cn-hsk20-l2-technology-1",
    "title": "HSK 2 · Technology 1",
    "title_vi": "HSK 2 · Công nghệ 1",
    "topic": "technology",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1140",
      "cn-hsk20-word-1227",
      "cn-hsk20-word-1228"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-1",
    "title": "HSK 2 · Conversation 1",
    "title_vi": "HSK 2 · Giao tiếp 1",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1136",
      "cn-hsk20-word-1137",
      "cn-hsk20-word-1138",
      "cn-hsk20-word-1141",
      "cn-hsk20-word-1142",
      "cn-hsk20-word-5662",
      "cn-hsk20-word-1146",
      "cn-hsk20-word-1148",
      "cn-hsk20-word-1149"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-2",
    "title": "HSK 2 · Conversation 2",
    "title_vi": "HSK 2 · Giao tiếp 2",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1151",
      "cn-hsk20-word-5663",
      "cn-hsk20-word-5664",
      "cn-hsk20-word-1157",
      "cn-hsk20-word-1158",
      "cn-hsk20-word-1159",
      "cn-hsk20-word-1160",
      "cn-hsk20-word-1161",
      "cn-hsk20-word-1163"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-3",
    "title": "HSK 2 · Conversation 3",
    "title_vi": "HSK 2 · Giao tiếp 3",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-5665",
      "cn-hsk20-word-5666",
      "cn-hsk20-word-1176",
      "cn-hsk20-word-1177",
      "cn-hsk20-word-1187",
      "cn-hsk20-word-1188",
      "cn-hsk20-word-1190",
      "cn-hsk20-word-1192",
      "cn-hsk20-word-1193"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-4",
    "title": "HSK 2 · Conversation 4",
    "title_vi": "HSK 2 · Giao tiếp 4",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1195",
      "cn-hsk20-word-1196",
      "cn-hsk20-word-1198",
      "cn-hsk20-word-1042",
      "cn-hsk20-word-1203",
      "cn-hsk20-word-1204",
      "cn-hsk20-word-1205",
      "cn-hsk20-word-1207",
      "cn-hsk20-word-5667"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-5",
    "title": "HSK 2 · Conversation 5",
    "title_vi": "HSK 2 · Giao tiếp 5",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1209",
      "cn-hsk20-word-5668",
      "cn-hsk20-word-1218",
      "cn-hsk20-word-1219",
      "cn-hsk20-word-1220",
      "cn-hsk20-word-1221",
      "cn-hsk20-word-1225",
      "cn-hsk20-word-3045",
      "cn-hsk20-word-1086"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-6",
    "title": "HSK 2 · Conversation 6",
    "title_vi": "HSK 2 · Giao tiếp 6",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1230",
      "cn-hsk20-word-5669",
      "cn-hsk20-word-1232",
      "cn-hsk20-word-1237",
      "cn-hsk20-word-1240",
      "cn-hsk20-word-1241",
      "cn-hsk20-word-1242",
      "cn-hsk20-word-1244",
      "cn-hsk20-word-1245"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-7",
    "title": "HSK 2 · Conversation 7",
    "title_vi": "HSK 2 · Giao tiếp 7",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1247",
      "cn-hsk20-word-1248",
      "cn-hsk20-word-1249",
      "cn-hsk20-word-1251",
      "cn-hsk20-word-1255",
      "cn-hsk20-word-1257",
      "cn-hsk20-word-5670",
      "cn-hsk20-word-1258",
      "cn-hsk20-word-1259"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-8",
    "title": "HSK 2 · Conversation 8",
    "title_vi": "HSK 2 · Giao tiếp 8",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-1260",
      "cn-hsk20-word-1261",
      "cn-hsk20-word-5671",
      "cn-hsk20-word-1269",
      "cn-hsk20-word-1273",
      "cn-hsk20-word-1274",
      "cn-hsk20-word-1275",
      "cn-hsk20-word-1276",
      "cn-hsk20-word-5672"
    ]
  },
  {
    "id": "cn-hsk20-l2-social-9",
    "title": "HSK 2 · Conversation 9",
    "title_vi": "HSK 2 · Giao tiếp 9",
    "topic": "social",
    "level": 2,
    "word_ids": [
      "cn-hsk20-word-3395",
      "cn-hsk20-word-1277",
      "cn-hsk20-word-1279",
      "cn-hsk20-word-1280"
    ]
  },
  {
    "id": "cn-hsk20-l1-travel-1",
    "title": "HSK 1 · Travel 1",
    "title_vi": "HSK 1 · Du lịch 1",
    "topic": "travel",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-992",
      "cn-hsk20-word-999",
      "cn-hsk20-word-5657",
      "cn-hsk20-word-1016"
    ]
  },
  {
    "id": "cn-hsk20-l1-directions-1",
    "title": "HSK 1 · Directions 1",
    "title_vi": "HSK 1 · Hỏi đường 1",
    "topic": "directions",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-4277",
      "cn-hsk20-word-1041",
      "cn-hsk20-word-1067",
      "cn-hsk20-word-2996",
      "cn-hsk20-word-1100"
    ]
  },
  {
    "id": "cn-hsk20-l1-shopping-1",
    "title": "HSK 1 · Shopping 1",
    "title_vi": "HSK 1 · Mua sắm 1",
    "topic": "shopping",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1036",
      "cn-hsk20-word-1046",
      "cn-hsk20-word-1066",
      "cn-hsk20-word-1075",
      "cn-hsk20-word-1116"
    ]
  },
  {
    "id": "cn-hsk20-l1-food-1",
    "title": "HSK 1 · Food 1",
    "title_vi": "HSK 1 · Ăn uống 1",
    "topic": "food",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-996",
      "cn-hsk20-word-997",
      "cn-hsk20-word-998",
      "cn-hsk20-word-1024",
      "cn-hsk20-word-1050",
      "cn-hsk20-word-1064",
      "cn-hsk20-word-1229"
    ]
  },
  {
    "id": "cn-hsk20-l1-school-1",
    "title": "HSK 1 · Study 1",
    "title_vi": "HSK 1 · Học tập 1",
    "topic": "school",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1009",
      "cn-hsk20-word-1022",
      "cn-hsk20-word-1038",
      "cn-hsk20-word-1083",
      "cn-hsk20-word-1094",
      "cn-hsk20-word-1109",
      "cn-hsk20-word-1112",
      "cn-hsk20-word-1113",
      "cn-hsk20-word-1114"
    ]
  },
  {
    "id": "cn-hsk20-l1-school-2",
    "title": "HSK 1 · Study 2",
    "title_vi": "HSK 1 · Học tập 2",
    "topic": "school",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1132"
    ]
  },
  {
    "id": "cn-hsk20-l1-family-1",
    "title": "HSK 1 · Family 1",
    "title_vi": "HSK 1 · Gia đình 1",
    "topic": "family",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-990",
      "cn-hsk20-word-1013",
      "cn-hsk20-word-1030",
      "cn-hsk20-word-1044",
      "cn-hsk20-word-1061",
      "cn-hsk20-word-1062"
    ]
  },
  {
    "id": "cn-hsk20-l1-health-1",
    "title": "HSK 1 · Health 1",
    "title_vi": "HSK 1 · Sức khỏe 1",
    "topic": "health",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1040",
      "cn-hsk20-word-1070",
      "cn-hsk20-word-1117",
      "cn-hsk20-word-1118"
    ]
  },
  {
    "id": "cn-hsk20-l1-routine-1",
    "title": "HSK 1 · Daily life 1",
    "title_vi": "HSK 1 · Sinh hoạt 1",
    "topic": "routine",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1017",
      "cn-hsk20-word-1032",
      "cn-hsk20-word-1051",
      "cn-hsk20-word-1060",
      "cn-hsk20-word-1076",
      "cn-hsk20-word-1081",
      "cn-hsk20-word-1085",
      "cn-hsk20-word-1101",
      "cn-hsk20-word-1104"
    ]
  },
  {
    "id": "cn-hsk20-l1-routine-2",
    "title": "HSK 1 · Daily life 2",
    "title_vi": "HSK 1 · Sinh hoạt 2",
    "topic": "routine",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1111",
      "cn-hsk20-word-1121",
      "cn-hsk20-word-1129",
      "cn-hsk20-word-1133"
    ]
  },
  {
    "id": "cn-hsk20-l1-hobbies-1",
    "title": "HSK 1 · Hobbies 1",
    "title_vi": "HSK 1 · Sở thích 1",
    "topic": "hobbies",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1005",
      "cn-hsk20-word-1006"
    ]
  },
  {
    "id": "cn-hsk20-l1-work-1",
    "title": "HSK 1 · Work 1",
    "title_vi": "HSK 1 · Công việc 1",
    "topic": "work",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1020"
    ]
  },
  {
    "id": "cn-hsk20-l1-technology-1",
    "title": "HSK 1 · Technology 1",
    "title_vi": "HSK 1 · Công nghệ 1",
    "topic": "technology",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1000",
      "cn-hsk20-word-1004"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-1",
    "title": "HSK 1 · Conversation 1",
    "title_vi": "HSK 1 · Giao tiếp 1",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-988",
      "cn-hsk20-word-989",
      "cn-hsk20-word-991",
      "cn-hsk20-word-993",
      "cn-hsk20-word-994",
      "cn-hsk20-word-995",
      "cn-hsk20-word-1001",
      "cn-hsk20-word-1002",
      "cn-hsk20-word-1003"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-2",
    "title": "HSK 1 · Conversation 2",
    "title_vi": "HSK 1 · Giao tiếp 2",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1007",
      "cn-hsk20-word-1008",
      "cn-hsk20-word-1010",
      "cn-hsk20-word-1011",
      "cn-hsk20-word-1012",
      "cn-hsk20-word-1014",
      "cn-hsk20-word-1018",
      "cn-hsk20-word-1019",
      "cn-hsk20-word-1021"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-3",
    "title": "HSK 1 · Conversation 3",
    "title_vi": "HSK 1 · Giao tiếp 3",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1023",
      "cn-hsk20-word-1175",
      "cn-hsk20-word-1025",
      "cn-hsk20-word-1026",
      "cn-hsk20-word-1027",
      "cn-hsk20-word-1028",
      "cn-hsk20-word-1388",
      "cn-hsk20-word-1031",
      "cn-hsk20-word-1033"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-4",
    "title": "HSK 1 · Conversation 4",
    "title_vi": "HSK 1 · Giao tiếp 4",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1034",
      "cn-hsk20-word-1416",
      "cn-hsk20-word-1035",
      "cn-hsk20-word-1037",
      "cn-hsk20-word-1039",
      "cn-hsk20-word-1043",
      "cn-hsk20-word-1045",
      "cn-hsk20-word-1047",
      "cn-hsk20-word-1049"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-5",
    "title": "HSK 1 · Conversation 5",
    "title_vi": "HSK 1 · Giao tiếp 5",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-5658",
      "cn-hsk20-word-1052",
      "cn-hsk20-word-1053",
      "cn-hsk20-word-1054",
      "cn-hsk20-word-1055",
      "cn-hsk20-word-1057",
      "cn-hsk20-word-1058",
      "cn-hsk20-word-1059",
      "cn-hsk20-word-1063"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-6",
    "title": "HSK 1 · Conversation 6",
    "title_vi": "HSK 1 · Giao tiếp 6",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1065",
      "cn-hsk20-word-1068",
      "cn-hsk20-word-1069",
      "cn-hsk20-word-1071",
      "cn-hsk20-word-1072",
      "cn-hsk20-word-1074",
      "cn-hsk20-word-1077",
      "cn-hsk20-word-1078",
      "cn-hsk20-word-1079"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-7",
    "title": "HSK 1 · Conversation 7",
    "title_vi": "HSK 1 · Giao tiếp 7",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1080",
      "cn-hsk20-word-1082",
      "cn-hsk20-word-1084",
      "cn-hsk20-word-5659",
      "cn-hsk20-word-1087",
      "cn-hsk20-word-1088",
      "cn-hsk20-word-1089",
      "cn-hsk20-word-1090",
      "cn-hsk20-word-1091"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-8",
    "title": "HSK 1 · Conversation 8",
    "title_vi": "HSK 1 · Giao tiếp 8",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1092",
      "cn-hsk20-word-1093",
      "cn-hsk20-word-5660",
      "cn-hsk20-word-1096",
      "cn-hsk20-word-1097",
      "cn-hsk20-word-1098",
      "cn-hsk20-word-1099",
      "cn-hsk20-word-1102",
      "cn-hsk20-word-1103"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-9",
    "title": "HSK 1 · Conversation 9",
    "title_vi": "HSK 1 · Giao tiếp 9",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1105",
      "cn-hsk20-word-1106",
      "cn-hsk20-word-1107",
      "cn-hsk20-word-1108",
      "cn-hsk20-word-1110",
      "cn-hsk20-word-1115",
      "cn-hsk20-word-5661",
      "cn-hsk20-word-1119",
      "cn-hsk20-word-1120"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-10",
    "title": "HSK 1 · Conversation 10",
    "title_vi": "HSK 1 · Giao tiếp 10",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1122",
      "cn-hsk20-word-1123",
      "cn-hsk20-word-1124",
      "cn-hsk20-word-1125",
      "cn-hsk20-word-1126",
      "cn-hsk20-word-1128",
      "cn-hsk20-word-1130",
      "cn-hsk20-word-1131",
      "cn-hsk20-word-1134"
    ]
  },
  {
    "id": "cn-hsk20-l1-social-11",
    "title": "HSK 1 · Conversation 11",
    "title_vi": "HSK 1 · Giao tiếp 11",
    "topic": "social",
    "level": 1,
    "word_ids": [
      "cn-hsk20-word-1135"
    ]
  }
];
  const byId = new Map(entries.map(entry => {
    const word = {...entry, en:vietnamese ? entry.vi : entry.en, cat:entry.topic};
    delete word.vi;
    return [word.id, word];
  }));
  globalThis.YAHA_HSK20_VOCAB = [...byId.values()];
  globalThis.YAHA_HSK20_UNITS = groups.map(group => ({...group, title:vietnamese ? group.title_vi : group.title, words:group.word_ids.map(id=>byId.get(id))}));
})();

(() => {
  const vietnamese = typeof window !== "undefined" && typeof window.QQ_VIETNAMESE !== "undefined"
    ? window.QQ_VIETNAMESE === true
    : typeof document !== "undefined" && Boolean(document.documentElement.dataset.usagiUser);
  const writing = [
  {
    "words": [
      "我",
      "刚才",
      "给",
      "妈妈",
      "打了",
      "电话"
    ],
    "en": "I called Mom just now.",
    "vi": "Vừa nãy mình gọi điện cho mẹ."
  },
  {
    "words": [
      "请",
      "把",
      "护照",
      "放在",
      "桌子上"
    ],
    "en": "Please put the passport on the table.",
    "vi": "Hãy đặt hộ chiếu lên bàn."
  },
  {
    "words": [
      "他",
      "跑得",
      "比我",
      "快"
    ],
    "en": "He runs faster than me.",
    "vi": "Anh ấy chạy nhanh hơn mình."
  },
  {
    "words": [
      "我",
      "昨天",
      "在图书馆",
      "借了",
      "一本书"
    ],
    "en": "Yesterday I borrowed a book at the library.",
    "vi": "Hôm qua mình mượn một quyển sách ở thư viện."
  },
  {
    "words": [
      "这件衣服",
      "比",
      "那件",
      "便宜一点儿"
    ],
    "en": "This item of clothing is a little cheaper than that one.",
    "vi": "Bộ quần áo này rẻ hơn bộ kia một chút."
  },
  {
    "words": [
      "你",
      "应该",
      "早点儿",
      "休息"
    ],
    "en": "You should rest a little earlier.",
    "vi": "Bạn nên nghỉ ngơi sớm hơn một chút."
  },
  {
    "words": [
      "我",
      "已经",
      "把作业",
      "做完了"
    ],
    "en": "I have already finished the homework.",
    "vi": "Mình đã làm xong bài tập rồi."
  },
  {
    "words": [
      "他",
      "一到家",
      "就",
      "给我",
      "发短信"
    ],
    "en": "As soon as he gets home, he texts me.",
    "vi": "Vừa về đến nhà là anh ấy nhắn tin cho mình."
  },
  {
    "words": [
      "我",
      "对",
      "中国历史",
      "很感兴趣"
    ],
    "en": "I am very interested in Chinese history.",
    "vi": "Mình rất quan tâm đến lịch sử Trung Quốc."
  },
  {
    "words": [
      "如果",
      "明天有空",
      "我们",
      "一起",
      "去超市"
    ],
    "en": "If we have time tomorrow, let's go to the supermarket together.",
    "vi": "Nếu ngày mai rảnh, chúng mình cùng đi siêu thị nhé."
  },
  {
    "words": [
      "我",
      "需要",
      "坐地铁",
      "去机场"
    ],
    "en": "I need to take the subway to the airport.",
    "vi": "Mình cần đi tàu điện ngầm đến sân bay."
  },
  {
    "words": [
      "这次考试",
      "比",
      "上次",
      "难多了"
    ],
    "en": "This exam is much harder than the last one.",
    "vi": "Kỳ thi lần này khó hơn lần trước nhiều."
  }
];
  globalThis.YAHA_HSK20_WRITING = writing.map(item=>({words:item.words,answer:item.words.join(""),en:vietnamese?item.vi:item.en}));
})();
