export interface AITool {
  id: string;
  name: string;
  description: string;
  category: string;
  pricing: string;
  url: string;
  tutorial: string;
  icon: string;
}

export const AI_TOOLS: AITool[] = [
  // 1. Жалпы AI көмекшілер
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    description: 'Сабақ жоспары, тапсырма генерациялау, идея ұсыну, мәтін құрастыру.',
    category: 'Жалпы көмекшілер',
    pricing: 'Фримиум',
    url: 'https://chat.openai.com',
    tutorial: 'ChatGPT-ді білім беруде қолданудың негізгі жолдары: Сабақ жоспарын құру, күрделі тақырыптарды қарапайым тілмен түсіндіру және деңгейлі тапсырмалар дайындау.',
    icon: 'MessageSquare'
  },
  {
    id: 'claude',
    name: 'Claude',
    description: 'Ұзақ мәтін талдау, кәсіби жоспарлау, сапалы жауаптар.',
    category: 'Жалпы көмекшілер',
    pricing: 'Фримиум',
    url: 'https://claude.ai',
    tutorial: 'Claude-ның артықшылығы - оның үлкен контекстік терезесі. Оған тұтас бір оқулықты жүктеп, одан тест сұрақтарын немесе қысқаша мазмұнын сұрауға болады.',
    icon: 'FileText'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: 'Google сервистерімен жұмыс, зерттеу, ақпарат жинау.',
    category: 'Жалпы көмекшілер',
    pricing: 'Тегін',
    url: 'https://gemini.google.com',
    tutorial: 'Gemini Google Docs, Gmail және Drive-пен интеграцияланған. Слайдтарға контент дайындау және зерттеу жұмыстары үшін өте қолайлы.',
    icon: 'Sparkles'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    description: 'Дереккөздерімен нақты ақпарат іздеу.',
    category: 'Жалпы көмекшілер',
    pricing: 'Тегін',
    url: 'https://www.perplexity.ai',
    tutorial: 'Кез келген ақпаратты нақты дереккөздеріне (сілтемелерге) сүйене отырып іздейді. Ғылыми жұмыстар мен рефераттар үшін таптырмас құрал.',
    icon: 'Search'
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot',
    description: 'Құжат жасау, зерттеу, Microsoft экожүйесімен жұмыс.',
    category: 'Жалпы көмекшілер',
    pricing: 'Фримиум',
    url: 'https://copilot.microsoft.com',
    tutorial: 'Edge браузеріне кіріктірілген. PDF құжаттарын ашып тұрып, оған сұрақ қоюға және Word/PowerPoint үшін контент жасауға көмектеседі.',
    icon: 'Cpu'
  },

  // 2. Білім беруге арналған арнайы AI құралдар
  {
    id: 'magicschool',
    name: 'MagicSchool AI',
    description: 'Сабақ жоспары, рубрика, тапсырма құрастыру.',
    category: 'Білім беру',
    pricing: 'Фримиум',
    url: 'https://www.magicschool.ai',
    tutorial: 'Мұғалімдерге арналған 50-ден астам арнайы құрал: IEP генераторы, сабақ жоспарлаушы, оқушыларға кері байланыс беру құралы.',
    icon: 'GraduationCap'
  },
  {
    id: 'diffit',
    name: 'Diffit',
    description: 'Мәтінді оқушы деңгейіне бейімдеу.',
    category: 'Білім беру',
    pricing: 'Фримиум',
    url: 'https://www.diffit.me',
    tutorial: 'Кез келген мәтінді немесе сілтемені алып, оны белгілі бір сынып деңгейіне (мысалы, 5-сынып) бейімдеп, тапсырмалар (Vocabulary, MCQs) қосып береді.',
    icon: 'Layers'
  },
  {
    id: 'khanmigo',
    name: 'Khanmigo',
    description: 'AI мұғалім көмекшісі және оқушы тәлімгері.',
    category: 'Білім беру',
    pricing: 'Ақылы',
    url: 'https://www.khanacademy.org/khanmigo',
    tutorial: 'Khan Academy-ден алынған жеке репетитор. Оқушыларға жауапты бірден бермей, оларды дұрыс бағытқа жетелейді.',
    icon: 'BookOpen'
  },
  {
    id: 'curipod',
    name: 'Curipod',
    description: 'Интерактивті сабақ жасау.',
    category: 'Білім беру',
    pricing: 'Фримиум',
    url: 'https://curipod.com',
    tutorial: 'Тақырыпты енгізіңіз, ал Curipod бірнеше секунд ішінде оқушылардың қатысуымен өтетін интерактивті слайдтар мен ойындар дайындайды.',
    icon: 'Gamepad2'
  },
  {
    id: 'eduaide',
    name: 'Eduaide AI',
    description: 'Оқу материалдарын автоматты құру.',
    category: 'Білім беру',
    pricing: 'Фримиум',
    url: 'https://www.eduaide.ai',
    tutorial: 'Сабақ жоспарларын, бағалау парақтарын және оқу материалдарын жасауға арналған 1000-нан астам ресурсты қамтитын платформа.',
    icon: 'Lightbulb'
  },
  {
    id: 'schoolai',
    name: 'SchoolAI',
    description: 'Қауіпсіз сыныптық AI ортасы.',
    category: 'Білім беру',
    pricing: 'Фримиум',
    url: 'https://schoolai.com',
    tutorial: 'Оқушыларға арналған "Spaces" жасау арқылы олардың AI-мен қауіпсіз, бақылаудағы ортада жұмыс істеуін қамтамасыз етеді.',
    icon: 'ShieldCheck'
  },

  // 3. Презентация және визуал жасау
  {
    id: 'canva-edu',
    name: 'Canva for Education',
    description: 'Презентация, постер, сабақ дизайны.',
    category: 'Презентация',
    pricing: 'Тегін (Мұғалімдерге)',
    url: 'https://www.canva.com/education',
    tutorial: 'Canva-дағы Magic Design құралы арқылы бір сөйлемнен толық презентация немесе көрнекі құрал жасауға болады.',
    icon: 'Image'
  },
  {
    id: 'gamma',
    name: 'Gamma',
    description: 'AI арқылы презентация жасау.',
    category: 'Презентация',
    pricing: 'Фримиум',
    url: 'https://gamma.app',
    tutorial: 'Мәтінді немесе тақырыпты енгізіңіз, Gamma оны стильді, заманауи және интерактивті презентацияға айналдырады.',
    icon: 'Presentation'
  },
  {
    id: 'slidesai',
    name: 'SlidesAI',
    description: 'Мәтінді автоматты слайдқа айналдыру.',
    category: 'Презентация',
    pricing: 'Фримиум',
    url: 'https://www.slidesai.io',
    tutorial: 'Google Slides-ке арналған кеңейтім. Ұзақ мәтінді көшіріп басыңыз, ол оны бөліктерге бөліп, слайдтарға орналастырады.',
    icon: 'SquarePlay'
  },

  // 4. Жазу және мәтін өңдеу
  {
    id: 'grammarly',
    name: 'Grammarly',
    description: 'Грамматика тексеру.',
    category: 'Мәтінмен жұмыс',
    pricing: 'Фримиум',
    url: 'https://www.grammarly.com',
    tutorial: 'Мұғалімдерге арналған хаттар мен есептердің стилін, грамматикасын және тон-ын жақсартуға көмектеседі.',
    icon: 'CheckCircle'
  },
  {
    id: 'quillbot',
    name: 'QuillBot',
    description: 'Парафраз және қысқарту.',
    category: 'Мәтінмен жұмыс',
    pricing: 'Фримиум',
    url: 'https://quillbot.com',
    tutorial: 'Мәтінді қайта жазу (paraphrase) немесе қысқарту үшін қолданылады. Плагиатты болдырмауға және сөздік қорды байытуға көмектеседі.',
    icon: 'RefreshCw'
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    description: 'Ақпаратты ұйымдастыру.',
    category: 'Мәтінмен жұмыс',
    pricing: 'Ақылы',
    url: 'https://www.notion.so/product/ai',
    tutorial: 'Бұл мұғалімнің жеке энциклопедиясы мен жоспарлаушысы. Кестелер құру, жиналыс хаттамаларын жазу және контент жасау үшін өте тиімді.',
    icon: 'LayoutGrid'
  },

  // 5. Зерттеу және құжатпен жұмыс
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    description: 'Құжатты талдайтын AI зертхана.',
    category: 'Зерттеу',
    pricing: 'Тегін',
    url: 'https://notebooklm.google',
    tutorial: 'Өз құжаттарыңызды (PDF, мәтін) жүктеп, оларды "дереккөз" ретінде пайдаланып, AI-дан тек سول құжаттар аясында сұрақ қойыңыз.',
    icon: 'Book'
  },
  {
    id: 'consensus',
    name: 'Consensus',
    description: 'Ғылыми зерттеулер іздеу.',
    category: 'Зерттеу',
    pricing: 'Фримиум',
    url: 'https://consensus.app',
    tutorial: 'Сұрақ қойыңыз (мысалы: "Ұйқының оқуға әсері қандай?"), ол тек рецензияланған ғылыми мақалалардан жауап іздеп табады.',
    icon: 'Atom'
  },
  {
    id: 'elicit',
    name: 'Elicit',
    description: 'Ғылыми мақалаларды талдау.',
    category: 'Зерттеу',
    pricing: 'Фримиум',
    url: 'https://elicit.com',
    tutorial: 'Зерттеу сұрақтарына жауап беру және мыңдаған мақалалардан негізгі түйіндерді (findings) шығару үшін қолданылады.',
    icon: 'FileSearch'
  }
];

export const VIDEO_LESSONS = [
  {
    id: 'video-1',
    title: 'ChatGPT қолдану',
    description: 'Мұғалімдер үшін ChatGPT көмегімен сабақ жоспарын құру және тапсырмаларды автоматтандыру.',
    duration: '12:45',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    youtubeId: '5yuXCzk8uQo'
  },
  {
    id: 'video-2',
    title: 'Gemini көмегімен интерактивті ойын жасау',
    description: 'Оқушыларды қызықтыру үшін Google Gemini арқылы қызықты викториналар мен ойындар құрастыру әдісі.',
    duration: '15:20',
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800',
    youtubeId: 'mE7TGmfiF_Q'
  },
  {
    id: 'video-3',
    title: 'Сабақ жоспарын AI арқылы жасау',
    description: 'Бірнеше минут ішінде мемлекеттік стандартқа сай толық сабақ жоспарын дайындау.',
    duration: '10:30',
    thumbnail: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=800',
    youtubeId: 'ePI7Q2lWSt8'
  },
  {
    id: 'video-4',
    title: 'Тест пен тапсырма генерациялау',
    description: 'Мұғалімнің уақытын үнемдейтін, деңгей бойынша бөлінген тест сұрақтарын жасау.',
    duration: '14:10',
    thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    youtubeId: 'Cu8IcZDup60'
  }
];

export const PROMPTS = [
  {
    title: 'Сабақ жоспарын құру',
    prompt: `Сен - тәжірибелі мұғалімсің. [Пән атауы] бойынша [Тақырып] тақырыбына сабақ жоспарын жасап бер. 
Сабақ 45 минутқа арналған. Құрылымы келесідей болсын:
1. Сабақ мақсаттары (SMART).
2. Кіріспе (қызығушылықты ояту).
3. Негізгі бөлім (белсенді оқыту әдістерімен).
4. Қорытынды және рефлексия.`,
    category: 'Жоспарлау'
  },
  {
    title: 'Мәтінді жеңілдету',
    prompt: `Келесі мәтінді [Сынып] оқушыларына түсінікті болатындай етіп өңдеп бер. 
Мәтінді қарапайым тілмен жаз, бірақ негізгі мағынасын жоғалтпа. 
Күрделі терминдерді түсіндір.
Мәтін: "[Мәтінді осында қойыңыз]"`,
    category: 'Бейімдеу'
  },
  {
    title: 'Сыни ойлау сұрақтары',
    prompt: `[Тақырып] бойынша оқушылардың сыни ойлауын дамытатын 5 сұрақ дайында. 
Сұрақтар тек "иә" немесе "жоқ" деп жауап беретін емес, талқылауға бағытталуы керек (Блум таксономиясының жоғары деңгейлері).`,
    category: 'Бағалау'
  }
];
