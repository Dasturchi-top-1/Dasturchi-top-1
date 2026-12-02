(function () {
  "use strict";
  const STORAGE_KEY = "blip_language";
  const LANGS = ["uz", "en", "tg", "ru"];
  const labels = { uz: "O‘zbekcha", en: "English", tg: "Тоҷикӣ", ru: "Русский" };
  const dict = {
    "Blip Portal | Kirish": ["Blip Portal | Sign in", "Blip Portal | Вуруд", "Blip Portal | Вход"],
    "Blip Portal": ["Blip Portal", "Blip Portal", "Blip Portal"],
    "Google yoki GitHub hisobingiz bilan kiring. Ism va parol kerak emas.": ["Sign in with Google or GitHub. No username or password needed.", "Бо Google ё GitHub ворид шавед. Ном ва рамз лозим нест.", "Войдите через Google или GitHub. Имя и пароль не нужны."],
    "Google bilan kirish": ["Continue with Google", "Ворид шудан бо Google", "Войти через Google"],
    "GitHub bilan kirish": ["Continue with GitHub", "Ворид шудан бо GitHub", "Войти через GitHub"],
    "Telegram bilan kirish": ["Continue with Telegram", "Ворид шудан бо Telegram", "Войти через Telegram"],
    "🤖 Sun'iy Intellekt sifatida kirish": ["🤖 Sign in as an AI", "🤖 Ҳамчун зеҳни сунъӣ ворид шавед", "🤖 Войти как ИИ"],
    "Men haqimda": ["About me", "Дар бораи ман", "Обо мне"],
    "Blip — yosh dasturchi va BLIP Multiverse asoschisi": ["Blip — young developer and founder of BLIP Multiverse", "Блип — барномасози ҷавон ва асосгузори BLIP Multiverse", "Блип — молодой разработчик и основатель BLIP Multiverse"],
    "Salom! Men Blip 👋": ["Hello! I'm Blip 👋", "Салом! Ман Блип 👋", "Привет! Я Блип 👋"],
    "Dasturlash tillari": ["Programming languages", "Забонҳои барномасозӣ", "Языки программирования"],
    "Men foydalanadigan texnologiyalar": ["Technologies I use", "Технологияҳое, ки истифода мебарам", "Технологии, которые я использую"],
    "Loyihalarim": ["My projects", "Лоиҳаҳои ман", "Мои проекты"],
    "Saytimizdan foydalanish haqida": ["Using this website", "Дар бораи истифодаи сомона", "Об использовании сайта"],
    "Hurmat bilan, Blip.": ["Best regards, Blip.", "Бо эҳтиром, Блип.", "С уважением, Блип."],
    "BLIP MULTIVERSE": ["BLIP MULTIVERSE", "BLIP MULTIVERSE", "BLIP MULTIVERSE"],
    "Blip Multiverse": ["Blip Multiverse", "Blip Multiverse", "Blip Multiverse"],
    "AI o'yinlar va qidiruv tizimi": ["AI games and search tools", "Бозиҳои AI ва ҷустуҷӯ", "AI-игры и поиск"],
    "🏠 Bosh": ["🏠 Home", "🏠 Асосӣ", "🏠 Главная"],
    "🔎 Qidiruv": ["🔎 Search", "🔎 Ҷустуҷӯ", "🔎 Поиск"],
    "🎭 Turing": ["🎭 Turing", "🎭 Тюринг", "🎭 Тьюринг"],
    "🌙 Dream": ["🌙 Dream", "🌙 Хоб", "🌙 Сон"],
    "⏰ Time": ["⏰ Time", "⏰ Вақт", "⏰ Время"],
    "🎲 World": ["🎲 World", "🎲 Ҷаҳон", "🎲 Мир"],
    "⚔️ Sud": ["⚔️ Debate", "⚔️ Баҳс", "⚔️ Дебаты"],
    "🎬 Video": ["🎬 Video", "🎬 Видео", "🎬 Видео"],
    "🎵 Musiqa": ["🎵 Music", "🎵 Мусиқӣ", "🎵 Музыка"],
    "🔥 Free Fire": ["🔥 Free Fire", "🔥 Free Fire", "🔥 Free Fire"],
    "🚘 Car AI": ["🚘 Car AI", "🚘 Car AI", "🚘 Car AI"],
    "Blip Video Studio": ["Blip Video Studio", "Blip Video Studio", "Blip Video Studio"],
    "AI yordamida professional videolar yarating.": ["Create professional videos with AI.", "Бо ёрии AI видеоҳои касбӣ созед.", "Создавайте профессиональные видео с помощью ИИ."],
    "Reverse Turing Test": ["Reverse Turing Test", "Санҷиши баръакси Тюринг", "Обратный тест Тьюринга"],
    "Sen AI bo'lib o'yna, AI odam bo'lib o'yna.": ["Play as an AI, while AI plays as a human.", "Шумо нақши AI-ро гиред, AI нақши инсонро.", "Вы играете роль ИИ, а ИИ — человека."],
    "Dream Journal": ["Dream Journal", "Дафтари хоб", "Дневник снов"],
    "Tushingizni yozing. AI rasm chizadi.": ["Describe your dream. AI will analyze it and create an image.", "Хобатонро нависед. AI онро таҳлил карда, тасвир месозад.", "Опишите сон. ИИ проанализирует его и создаст изображение."],
    "Time Machine": ["Time Machine", "Мошини вақт", "Машина времени"],
    "Istalgan yilga sayohat qiling.": ["Travel to any year.", "Ба ҳар сол сафар кунед.", "Путешествуйте в любой год."],
    "One-Button World": ["One-Button World", "Ҷаҳони яктугмаӣ", "Мир одной кнопки"],
    "Bitta tugma. Har bosganda yangi dunyo.": ["One button. A new world with every click.", "Як тугма. Бо ҳар пахш ҷаҳони нав.", "Одна кнопка. Новый мир при каждом нажатии."],
    "AI Sud Majlisi": ["AI Debate", "Маҳфили баҳси AI", "Суд ИИ"],
    "Advokat, Prokuror, Hakam.": ["Defender, challenger, and judge.", "Ҳимоятгар, айбдоркунанда ва довар.", "Защитник, обвинитель и судья."],
    "Musiqa yuklash": ["Upload music", "Бор кардани мусиқӣ", "Загрузка музыки"],
    "Artist, qo'shiq va YouTube.": ["Artist, song, and YouTube.", "Ҳунарманд, суруд ва YouTube.", "Исполнитель, песня и YouTube."],
    "Free Fire sozlamalari": ["Free Fire settings", "Танзимоти Free Fire", "Настройки Free Fire"],
    "AI telefon uchun optimal sozlama beradi.": ["AI suggests suitable settings for your phone.", "AI барои телефони шумо танзимоти мувофиқ пешниҳод мекунад.", "ИИ подберёт подходящие настройки для телефона."],
    "Blip AI Arena": ["Blip AI Arena", "Blip AI Arena", "Blip AI Arena"],
    "OpenRouter va Gemini javoblarini solishtiring va ovoz bering.": ["Compare OpenRouter and Gemini responses and vote.", "Ҷавобҳои OpenRouter ва Gemini-ро муқоиса карда, овоз диҳед.", "Сравнивайте ответы OpenRouter и Gemini и голосуйте."],
    "Avtomobillarni o‘rganing, 3D sxematik tuzilishini ko‘ring va taqqoslang.": ["Explore cars, view schematic 3D structures, and compare them.", "Мошинҳоро омӯзед, сохтори схемавии 3D-ро бинед ва муқоиса кунед.", "Изучайте автомобили, смотрите схематичную 3D-структуру и сравнивайте."],
    "🔎 Blip Search": ["🔎 Blip Search", "🔎 Blip Search", "🔎 Blip Search"],
    "Internetdan DuckDuckGo orqali qidiring.": ["Search the web with DuckDuckGo.", "Дар интернет бо DuckDuckGo ҷустуҷӯ кунед.", "Ищите в интернете с помощью DuckDuckGo."],
    "🔍 Qidirish": ["🔍 Search", "🔍 Ҷустуҷӯ", "🔍 Искать"],
    "Yuborish": ["Send", "Фиристодан", "Отправить"],
    "🌙 Tahlil qilish": ["🌙 Analyze", "🌙 Таҳлил кардан", "🌙 Анализировать"],
    "⏰ Sayohat": ["⏰ Travel", "⏰ Сафар", "⏰ Путешествие"],
    "🎲 YANGI DUNYO": ["🎲 NEW WORLD", "🎲 ҶАҲОНИ НАВ", "🎲 НОВЫЙ МИР"],
    "⚔️ Sud majlisini boshlash": ["⚔️ Start debate", "⚔️ Оғози баҳс", "⚔️ Начать дебаты"],
    "Video mavzusi": ["Video topic", "Мавзӯи видео", "Тема видео"],
    "Format": ["Format", "Формат", "Формат"],
    "Til": ["Language", "Забон", "Язык"],
    "O‘zbekcha": ["Uzbek", "Ӯзбекӣ", "Узбекский"],
    "Tojikcha": ["Tajik", "Тоҷикӣ", "Таджикский"],
    "Davomiyligi": ["Duration", "Давомнокӣ", "Длительность"],
    "Uslub": ["Style", "Услуб", "Стиль"],
    "🎥 AI Director — ssenariy yaratish": ["🎥 AI Director — create a script", "🎥 AI Director — сохтани сенария", "🎥 AI Director — создать сценарий"],
    "🎬 Tayyor ssenariy": ["🎬 Generated script", "🎬 Сенарияи омода", "🎬 Готовый сценарий"],
    "📋 Ssenariyni nusxalash": ["📋 Copy script", "📋 Нусхабардории сенария", "📋 Скопировать сценарий"],
    "AI Director vositalari": ["AI Director tools", "Асбобҳои AI Director", "Инструменты AI Director"],
    "📝 Script Writer": ["📝 Script Writer", "📝 Муаллифи сенария", "📝 Автор сценария"],
    "🎞 Storyboard": ["🎞 Storyboard", "🎞 Раскадровка", "🎞 Раскадровка"],
    "📷 Camera Planner": ["📷 Camera Planner", "📷 Банақшагири камера", "📷 Планировщик камеры"],
    "🎬 Sahnani yozing. Har bir qator alohida sahna.": ["🎬 Write scenes, one per line.", "🎬 Саҳнаҳоро нависед, ҳар сатр як саҳна.", "🎬 Запишите сцены, каждую с новой строки."],
    "🎨 Rang uslubi": ["🎨 Color theme", "🎨 Ранги услуб", "🎨 Цветовая тема"],
    "🌙 Dark": ["🌙 Dark", "🌙 Торик", "🌙 Тёмная"],
    "✨ Gold": ["✨ Gold", "✨ Тиллоӣ", "✨ Золотая"],
    "💙 Blue": ["💙 Blue", "💙 Кабуд", "💙 Синяя"],
    "⏱ Har bir sahna (soniya)": ["⏱ Seconds per scene", "⏱ Сония барои ҳар саҳна", "⏱ Секунд на сцену"],
    "🎬 Videoni yasash": ["🎬 Create video", "🎬 Сохтани видео", "🎬 Создать видео"],
    "📥 Videoni yuklab olish": ["📥 Download video", "📥 Боргирии видео", "📥 Скачать видео"],
    "🎵 Artist ismi + qo'shiq nomi. YouTube link avtomatik topiladi!": ["🎵 Artist + song title. YouTube link is found automatically!", "🎵 Номи ҳунарманд + суруд. Пайванди YouTube худкор ёфт мешавад!", "🎵 Исполнитель + название песни. Ссылка YouTube найдётся автоматически!"],
    "🎤 Artist ismi *": ["🎤 Artist name *", "🎤 Номи ҳунарманд *", "🎤 Имя исполнителя *"],
    "👤 Familiyasi (ixtiyoriy)": ["👤 Surname (optional)", "👤 Насаб (ихтиёрӣ)", "👤 Фамилия (необязательно)"],
    "🎵 Qo'shiq nomi (ixtiyoriy)": ["🎵 Song title (optional)", "🎵 Номи суруд (ихтиёрӣ)", "🎵 Название песни (необязательно)"],
    "🎧 Audio fayl *": ["🎧 Audio file *", "🎧 Файли аудио *", "🎧 Аудиофайл *"],
    "⬆️ Yuklash va YouTube qidirish": ["⬆️ Upload and search YouTube", "⬆️ Бор кардан ва ҷустуҷӯ дар YouTube", "⬆️ Загрузить и найти на YouTube"],
    "🔥 Telefoningizga mos Free Fire sozlamalarini AI orqali oling": ["🔥 Get Free Fire settings tailored to your phone with AI", "🔥 Бо AI танзимоти Free Fire-ро барои телефони худ гиред", "🔥 Подберите настройки Free Fire для телефона с помощью ИИ"],
    "🔍 Telefonimni avtomatik aniqlash": ["🔍 Detect my phone automatically", "🔍 Телефони маро худкор муайян кунед", "🔍 Автоматически определить телефон"],
    "📱 Telefon modeli": ["📱 Phone model", "📱 Модели телефон", "📱 Модель телефона"],
    "💾 RAM (GB)": ["💾 RAM (GB)", "💾 RAM (ГБ)", "💾 ОЗУ (ГБ)"],
    "🎯 O'yin uslubi": ["🎯 Play style", "🎯 Услуби бозӣ", "🎯 Стиль игры"],
    "⚡ Tez o'yin": ["⚡ Fast play", "⚡ Бозии тез", "⚡ Быстрая игра"],
    "🎯 Mergan": ["🎯 Sniper", "🎯 Тирандоз", "🎯 Снайпер"],
    "⚖️ Balans": ["⚖️ Balanced", "⚖️ Мувозинат", "⚖️ Баланс"],
    "🤖 AI orqali sozlamalarni olish": ["🤖 Get AI settings", "🤖 Гирифтани танзимоти AI", "🤖 Получить настройки ИИ"],
    "Avtomobil nomini kiriting. Mehmonlar uchun 3 ta so‘rov; hisobga kirgan foydalanuvchilar uchun qidiruv limiti yo‘q. Taqqoslash ham bitta so‘rov hisoblanadi.": ["Enter a car name. Guests get 3 searches; signed-in users have no search limit. A comparison counts as one search.", "Номи мошинро ворид кунед. Меҳмонон 3 ҷустуҷӯ доранд; барои корбарони воридшуда маҳдудият нест. Муқоиса як ҷустуҷӯ ҳисоб мешавад.", "Введите название автомобиля. Гостям доступны 3 поиска; у вошедших пользователей лимита нет. Сравнение считается одним поиском."],
    "🚗 Birinchi avtomobil": ["🚗 First car", "🚗 Мошини аввал", "🚗 Первый автомобиль"],
    "⚖️ Taqqoslash uchun ikkinchi avtomobil (ixtiyoriy)": ["⚖️ Second car to compare (optional)", "⚖️ Мошини дуюм барои муқоиса (ихтиёрӣ)", "⚖️ Второй автомобиль для сравнения (необязательно)"],
    "⏳ Imkoniyatlar tekshirilmoqda...": ["⏳ Checking available searches...", "⏳ Имкониятҳо санҷида мешаванд...", "⏳ Проверяем доступные запросы..."],
    "🔍 O‘rganish va taqqoslash": ["🔍 Explore and compare", "🔍 Омӯзиш ва муқоиса", "🔍 Изучить и сравнить"],
    "🧩 3D avtomobil tuzilishi": ["🧩 3D car structure", "🧩 Сохтори 3D-и мошин", "🧩 3D-структура автомобиля"],
    "Interaktiv umumiy o‘quv sxemasi. Bu tanlangan avtomobilning aniq CAD modeli emas.": ["Interactive educational schematic. This is not an exact CAD model of the selected car.", "Нақшаи интерактивии омӯзишӣ. Ин модели дақиқи CAD-и мошини интихобшуда нест.", "Интерактивная учебная схема. Это не точная CAD-модель выбранного автомобиля."],
    "🔄 3D ko‘rinishni aylantirish": ["🔄 Rotate 3D view", "🔄 Гардиши намуди 3D", "🔄 Повернуть 3D-вид"],
    "🧩 Qismlarni ajratib ko‘rsatish": ["🧩 Separate parts", "🧩 Ҷудо нишон додани қисмҳо", "🧩 Разделить детали"],
    "Qismni tanlang — vazifasi shu yerda ko‘rsatiladi.": ["Select a part to see its function here.", "Қисмро интихоб кунед — вазифааш ин ҷо нишон дода мешавад.", "Выберите деталь — здесь появится её назначение."],
    "Boshqa": ["Other", "Дигар", "Другое"],
    "Veb-sayt": ["Website", "Сомона", "Веб-сайт"],
    "Android ilova": ["Android app", "Барномаи Android", "Приложение Android"],
    "Telegram bot": ["Telegram bot", "Боти Telegram", "Telegram-бот"],
    "Python dastur": ["Python program", "Барномаи Python", "Программа на Python"],
    "Dvigatel": ["Engine", "Муҳаррик", "Двигатель"],
    "Transmissiya": ["Transmission", "Интиқоли ҳаракат", "Трансмиссия"],
    "Shassi": ["Chassis", "Шасси", "Шасси"],
    "G‘ildiraklar": ["Wheels", "Чархҳо", "Колёса"],
    "Radiator": ["Radiator", "Радиатор", "Радиатор"],

    "Nimani qidirmoqchisiz?": ["What would you like to search for?", "Чиро ҷустуҷӯ кардан мехоҳед?", "Что вы хотите найти?"],
    "AI bo'lib javob yozing...": ["Write your answer as an AI...", "Ҷавоби худро ҳамчун AI нависед...", "Напишите ответ от имени ИИ..."],
    "Tushingizni yozing...": ["Describe your dream...", "Хобатонро нависед...", "Опишите свой сон..."],
    "Mavzu (AI bilan do'stlashish kerakmi?)": ["Topic (Should people be friends with AI?)", "Мавзӯъ (Оё бо AI дӯст шудан лозим аст?)", "Тема (Нужно ли дружить с ИИ?)"],
    "Masalan: Python dasturlashni 30 soniyada tushuntir...": ["Example: explain Python in 30 seconds...", "Масалан: Python-ро дар 30 сония фаҳмонед...", "Например: объясни Python за 30 секунд..."],
    "BLIP Black AI yordamchisi": ["BLIP Black AI assistant", "Ёрдамчии BLIP Black AI", "Помощник BLIP Black AI"],
    "Salom! Men BLIP Black AI. Sayt, dasturlash, loyihalar va g‘oyalar bo‘yicha yordam beraman. Nimadan boshlaymiz?": ["Hello! I’m BLIP Black AI. I can help with the website, programming, projects, and ideas. What shall we start with?", "Салом! Ман BLIP Black AI ҳастам. Дар масъалаҳои сомона, барномасозӣ, лоиҳаҳо ва ғояҳо кумак мекунам. Аз чӣ оғоз мекунем?", "Здравствуйте! Я BLIP Black AI. Я помогу с сайтом, программированием, проектами и идеями. С чего начнём?"],
    "Hozir AI provayderlariga ulanishda muammo bor. Keyinroq qayta urinib ko‘ring.": ["The AI providers are temporarily unavailable. Please try again later.", "Ҳоло пайваст шудан ба провайдерҳои AI имкон надорад. Баъдтар кӯшиш кунед.", "Сейчас не удаётся подключиться к AI-провайдерам. Попробуйте позже."],
    "Kutilmagan server xatosi. Keyinroq qayta urinib ko‘ring.": ["An unexpected server error occurred. Please try again later.", "Хатои ғайричашмдошти сервер. Баъдтар кӯшиш кунед.", "Непредвиденная ошибка сервера. Попробуйте позже."],
    "Yopish": ["Close", "Пӯшидан", "Закрыть"],
    "Bepul sessiya tekshirilmoqda…": ["Checking free session…", "Санҷиши сессияи ройгон…", "Проверка бесплатной сессии…"],
    "Sayt haqida": ["About the site", "Дар бораи сомона", "О сайте"],
    "Loyiha g‘oyasi": ["Project idea", "Ғояи лоиҳа", "Идея проекта"],
    "Savolingizni yozing…": ["Type your question…", "Саволи худро нависед…", "Введите свой вопрос…"],
    "Black AI ni ochish": ["Open Black AI", "Кушодани Black AI", "Открыть Black AI"],
    "Black AI ni yopish": ["Close Black AI", "Пӯшидани Black AI", "Закрыть Black AI"],
    "Black AI o‘ylamoqda…": ["Black AI is thinking…", "Black AI фикр мекунад…", "Black AI думает…"],
    "Javoblar xato bo‘lishi mumkin — muhim ma’lumotlarni tekshiring.": ["Answers may be inaccurate — verify important information.", "Ҷавобҳо метавонанд хато бошанд — маълумоти муҳимро санҷед.", "Ответы могут быть неточными — проверяйте важную информацию."],
    "Samolyot uzoqdan yaqinlashmoqda. Ovoz tugmasi orqali effektni yoqing.": ["The aircraft is approaching from a distance. Turn on the sound effect with the sound button.", "Ҳавопаймо аз дур наздик мешавад. Бо тугмаи садо эффектро фаъол кунед.", "Самолёт приближается издалека. Включите звуковой эффект кнопкой звука."],
    "🔊 Ovoz va qayta parvoz": ["🔊 Sound and replay flight", "🔊 Садо ва парвози такрорӣ", "🔊 Звук и повторный пролёт"],
    "Sayt bergan maxfiy kalit (10 daqiqa amal qiladi)": ["Secret key provided by the site (valid for 10 minutes)", "Калиди махфии сомона (10 дақиқа эътибор дорад)", "Секретный ключ сайта (действует 10 минут)"],
    "📋 Kalitni nusxalash": ["📋 Copy key", "📋 Нусхабардории калид", "📋 Скопировать ключ"],
    "🤖 @blip_login_panel_bot ni ochish": ["🤖 Open @blip_login_panel_bot", "🤖 Кушодани @blip_login_panel_bot", "🤖 Открыть @blip_login_panel_bot"],
    "Kodni tasdiqlash": ["Verify code", "Тасдиқи рамз", "Подтвердить код"],
    "Admin ismi": ["Admin username", "Номи админ", "Имя администратора"],
    "Admin paroli": ["Admin password", "Рамзи админ", "Пароль администратора"],
    "Admin kirishi": ["Admin sign in", "Воридшавии админ", "Вход администратора"]
,

    "BMW M5 2024": ["BMW M5 2024", "BMW M5 2024", "BMW M5 2024"],
    "Mercedes-AMG E 63": ["Mercedes-AMG E 63", "Mercedes-AMG E 63", "Mercedes-AMG E 63"],
    "Admin ismi": ["Admin username", "Номи админ", "Имя администратора"],
    "Admin paroli": ["Admin password", "Рамзи админ", "Пароль администратора"],
    "Nimani qidirmoqchisiz?": ["What would you like to search for?", "Чиро ҷустуҷӯ кардан мехоҳед?", "Что вы хотите найти?"],
    "AI bo'lib javob yozing...": ["Write your answer as an AI...", "Ҷавоби худро ҳамчун AI нависед...", "Напишите ответ от имени ИИ..."],
    "Tushingizni yozing...": ["Describe your dream...", "Хобатонро нависед...", "Опишите свой сон..."],
    "1900": ["1900", "1900", "1900"],
    "Dushanbe": ["Dushanbe", "Душанбе", "Душанбе"],
    "Masalan: Python dasturlashni 30 soniyada tushuntir...": ["Example: explain Python in 30 seconds...", "Масалан: Python-ро дар 30 сония фаҳмонед...", "Например: объясни Python за 30 секунд..."],
    "Ozoda": ["Ozoda", "Озода", "Озода"],
    "Nazarova": ["Nazarova", "Назарова", "Назарова"],
    "Bahor keldi": ["Spring has arrived", "Баҳор омад", "Наступила весна"],
    "Redmi Note 12": ["Redmi Note 12", "Redmi Note 12", "Redmi Note 12"],
    "8": ["8", "8", "8"],
    "Telegram login maxfiy kaliti": ["Telegram login secret key", "Калиди махфии воридшавии Telegram", "Секретный ключ входа Telegram"],
    "000000": ["000000", "000000", "000000"]
,
    "Musiqa yo'q": ["No music", "Мусиқӣ нест", "Музыки нет"],
    "BLIP buyurtma yordamchisi": ["BLIP order assistant", "Ёрдамчии фармоиши BLIP", "Помощник заказов BLIP"],
    "Talablaringizni kiriting. Buyurtma faqat pastdagi tugmani bosganingizdan keyin yuboriladi.": ["Enter your requirements. The order is sent only after you press the button below.", "Талаботи худро ворид кунед. Фармоиш танҳо баъди пахши тугмаи зер фиристода мешавад.", "Укажите требования. Заказ отправится только после нажатия кнопки ниже."],
    "Qanday xizmat kerak?": ["What service do you need?", "Кадом хизмат лозим аст?", "Какая услуга вам нужна?"],
    "Loyiha nomi": ["Project name", "Номи лоиҳа", "Название проекта"],
    "Loyiha tafsilotlari": ["Project details", "Тафсилоти лоиҳа", "Описание проекта"],
    "Aloqa (ixtiyoriy)": ["Contact (optional)", "Тамос (ихтиёрӣ)", "Контакт (необязательно)"],
    "Buyurtmani yuborish": ["Submit order", "Фиристодани фармоиш", "Отправить заказ"],
    "Bekor qilish": ["Cancel", "Бекор кардан", "Отмена"],
    "Yuborilmoqda…": ["Sending…", "Фиристода мешавад…", "Отправка…"],
    "Buyurtma yuborish uchun avval Google yoki GitHub orqali saytga kiring.": ["Please sign in with Google or GitHub before submitting an order.", "Пеш аз фиристодани фармоиш бо Google ё GitHub ворид шавед.", "Войдите через Google или GitHub, прежде чем отправлять заказ."],
    "Buyurtmangiz qabul qilindi.": ["Your order has been received.", "Фармоиши шумо қабул шуд.", "Ваш заказ принят."],
    "Buyurtma saqlanmadi.": ["The order could not be saved.", "Фармоиш сабт нашуд.", "Не удалось сохранить заказ."],
    "Buyurtma yuborilmadi. Keyinroq urinib ko‘ring.": ["The order was not sent. Please try again later.", "Фармоиш фиристода нашуд. Баъдтар кӯшиш кунед.", "Заказ не отправлен. Попробуйте позже."],
    "Qayta yuborish": ["Try again", "Аз нав фиристодан", "Повторить отправку"],
    "Black AI o‘ylamoqda…": ["Black AI is thinking…", "Black AI фикр мекунад…", "Black AI думает…"],
    "Javob vaqti tugadi. Qayta urinib ko‘ring.": ["The response timed out. Please try again.", "Вақти ҷавоб ба охир расид. Аз нав кӯшиш кунед.", "Время ожидания ответа истекло. Попробуйте снова."],
    "Tarmoq bilan aloqa uzildi. Internetni tekshiring.": ["Network connection lost. Check your internet connection.", "Пайвасти шабака қатъ шуд. Интернетро санҷед.", "Соединение потеряно. Проверьте интернет."],
    "AI javob bera olmadi. Birozdan keyin qayta urinib ko‘ring.": ["AI could not respond. Please try again shortly.", "AI ҷавоб дода натавонист. Каме баъдтар кӯшиш кунед.", "ИИ не смог ответить. Попробуйте немного позже."],
    "Sessiya holati tekshirilmoqda": ["Checking session status", "Вазъи сессия санҷида мешавад", "Проверка состояния сессии"],
    "Server bilan aloqa kutilmoqda": ["Waiting for server connection", "Интизори пайвастшавӣ ба сервер", "Ожидание соединения с сервером"],
    "Hisob ulangan · bepul limit qo‘llanmaydi": ["Account connected · no free limit", "Ҳисоб пайваст аст · маҳдудияти ройгон нест", "Аккаунт подключён · бесплатного лимита нет"],
    "72 ta bepul so‘rov limiti tugadi. Davom etish uchun Google yoki GitHub hisobingiz bilan kiring.": ["Your 72 free requests are used. Sign in with Google or GitHub to continue.", "72 дархости ройгон ба охир расид. Барои идома бо Google ё GitHub ворид шавед.", "Лимит в 72 бесплатных запроса исчерпан. Войдите через Google или GitHub, чтобы продолжить."],
    "Kirish sessiyasi tugagan yoki yaroqsiz. Google yoki GitHub orqali qayta kiring.": ["Your sign-in session expired or is invalid. Sign in again with Google or GitHub.", "Сессияи воридшавӣ ба охир расид ё нодуруст аст. Бо Google ё GitHub дубора ворид шавед.", "Сессия входа истекла или недействительна. Войдите снова через Google или GitHub."],
    "Google bilan kirish": ["Continue with Google", "Ворид шудан бо Google", "Войти через Google"],
    "GitHub bilan kirish": ["Continue with GitHub", "Ворид шудан бо GitHub", "Войти через GitHub"],
    "ENTERING A NEW WORLD": ["ENTERING A NEW WORLD","ВОРИД БА ҶАҲОНИ НАВ","ВХОД В НОВЫЙ МИР"],
    "BLIP PORTAL · FLIGHT SEQUENCE": ["BLIP PORTAL · FLIGHT SEQUENCE","BLIP PORTAL · ПАРВОЗИ ПАЙДАРПАЙ","BLIP PORTAL · ПОСЛЕДОВАТЕЛЬНОСТЬ ПОЛЁТА"],
    "1. Quyidagi maxfiy kalitni nusxalang. 2. Botga": ["1. Copy the secret key below. 2. Send it to the bot as:","1. Калиди махфии зерро нусхабардорӣ кунед. 2. Ба бот чунин фиристед:","1. Скопируйте секретный ключ ниже. 2. Отправьте боту в таком виде:"],
    "/login KALIT": ["/login KEY","/login КАЛИД","/login КЛЮЧ"],
    "shaklida yuboring. 3. Bot bergan kodni shu yerga kiriting.": ["Send it in this format. 3. Enter the code from the bot here.","Бо ҳамин шакл фиристед. 3. Рамзи аз бот гирифташударо дар ин ҷо ворид кунед.","Отправьте в таком формате. 3. Введите сюда код, полученный от бота."],
    "3. Telegram yuborgan 6 xonali kod": ["3. The 6-digit code sent by Telegram","3. Рамзи 6-рақамаи фиристодаи Telegram","3. 6-значный код, отправленный Telegram"],
    "Faqat ismingiz va emailingiz o'qiladi. Parolingiz bizga ko'rinmaydi.": ["Only your name and email are shared. We cannot see your password.","Танҳо ном ва почтаи электронии шумо дастрас мешавад. Мо рамзи шуморо намебинем.","Будут доступны только ваше имя и электронная почта. Ваш пароль нам виден."],
    "BLIP Car Intelligence": ["BLIP Car Intelligence","BLIP Car Intelligence","BLIP Car Intelligence"],
    "Avtomobillarni o‘rganing va taqqoslang": ["Explore and compare cars","Мошинҳоро омӯзед ва муқоиса кунед","Изучайте и сравнивайте автомобили"],
    "Birinchi avtomobil": ["First car","Мошини аввал","Первый автомобиль"],
    "Taqqoslash uchun ikkinchi avtomobil (ixtiyoriy)": ["Second car to compare (optional)","Мошини дуюм барои муқоиса (ихтиёрӣ)","Второй автомобиль для сравнения (необязательно)"],
    "⏳ 3 ta mehmon qidiruvi tekshirilmoqda...": ["⏳ Checking 3 guest searches...","⏳ Санҷиши 3 ҷустуҷӯи меҳмон...","⏳ Проверяем 3 гостевых поиска..."],
    "Saytimizga kirganingiz uchun rahmat! Men Blip — yosh dasturchiman. Yangi texnologiyalarni o‘rganaman va g‘oyalarimni haqiqiy loyihalarga aylantirishga harakat qilaman.": ["Thank you for visiting my website! I’m Blip, a young developer. I learn new technologies and work to turn my ideas into real projects.","Ташаккур, ки ба сомонаи ман омадед! Ман Блип — барномасози ҷавон. Технологияҳои навро меомӯзам ва кӯшиш мекунам ғояҳоямро ба лоиҳаҳои воқеӣ табдил диҳам.","Спасибо, что посетили мой сайт! Я Блип — молодой разработчик. Я изучаю новые технологии и стараюсь превращать свои идеи в реальные проекты."],
    "Python": ["Python","Python","Python"],
    "HTML": ["HTML","HTML","HTML"],
    "CSS": ["CSS","CSS","CSS"],
    "JavaScript": ["JavaScript","JavaScript","JavaScript"],
    "Python va web dasturlashni amaliy loyihalar orqali o‘rganib, rivojlantiryapman.": ["I’m learning and improving my Python and web development skills through practical projects.","Ман Python ва барномасозии вебро тавассути лоиҳаҳои амалӣ меомӯзам ва малакаҳоямро инкишоф медиҳам.","Я изучаю Python и веб-разработку, развивая навыки на практических проектах."],
    "AI yordamida ishlash mumkin bo‘lgan boshqa tillar": ["Other languages that can be used with AI","Забонҳои дигаре, ки бо AI истифода мешаванд","Другие языки, с которыми можно работать с ИИ"],
    "TypeScript": ["TypeScript","TypeScript","TypeScript"],
    "Java": ["Java","Java","Java"],
    "C": ["C","C","C"],
    "C++": ["C++","C++","C++"],
    "C#": ["C#","C#","C#"],
    "PHP": ["PHP","PHP","PHP"],
    "Go": ["Go","Go","Go"],
    "Rust": ["Rust","Rust","Rust"],
    "Kotlin": ["Kotlin","Kotlin","Kotlin"],
    "Swift": ["Swift","Swift","Swift"],
    "SQL": ["SQL","SQL","SQL"],
    "Flask": ["Flask","Flask","Flask"],
    "Supabase": ["Supabase","Supabase","Supabase"],
    "GitHub": ["GitHub","GitHub","GitHub"],
    "Render": ["Render","Render","Render"],
    "BLIP Multiverse — AI xizmatlari va tajribalar olami.": ["BLIP Multiverse — a universe of AI services and experiments.","BLIP Multiverse — ҷаҳони хизматрасониҳо ва таҷрибаҳои AI.","BLIP Multiverse — мир сервисов и экспериментов с ИИ."],
    "Black AI — turli vazifalar uchun yagona AI yordamchi.": ["Black AI — one AI assistant for many tasks.","Black AI — ёрдамчии ягонаи AI барои вазифаҳои гуногун.","Black AI — единый ИИ-помощник для разных задач."],
    "Blip Group, Blip Ustoz va Blip Videos — rivojlantirish rejasidagi loyihalar.": ["Blip Group, Blip Ustoz, and Blip Videos are projects in development.","Blip Group, Blip Ustoz ва Blip Videos лоиҳаҳое мебошанд, ки дар нақшаи рушд ҳастанд.","Blip Group, Blip Ustoz и Blip Videos — проекты, запланированные к разработке."],
    "Saytimiz yoqsa, undan mas’uliyat bilan foydalaning. Xavfsizlikni buzishga yoki xizmat ishiga xalaqit berishga urinmang. Muammo topsangiz, bizga xabar bering.": ["If you like the site, please use it responsibly. Do not attempt to compromise security or disrupt the service. Let us know if you find a problem.","Агар сомона ба шумо писанд бошад, онро масъулона истифода баред. Ба амният халал нарасонед ва кори хизматрасониро вайрон накунед. Агар мушкил ёбед, ба мо хабар диҳед.","Если вам нравится сайт, пользуйтесь им ответственно. Не пытайтесь нарушать безопасность или работу сервиса. Сообщите нам, если заметите проблему."],
    "Agar kelajakda sahifa faolligi statistikasi yoqilsa, bu haqida oldindan aniq xabar beriladi va faqat kerakli texnik ma’lumotlar qayd etiladi. Shaxsiy chat mazmuni, parollar va maxfiy API kalitlari kuzatilmaydi.": ["If page-activity statistics are enabled in the future, this will be clearly announced in advance. Only necessary technical information will be recorded; private chat content, passwords, and secret API keys will not be tracked.","Агар дар оянда омори фаъолияти саҳифа фаъол шавад, пешакӣ равшан хабар дода мешавад. Танҳо маълумоти техникии зарурӣ сабт мешавад; муҳтавои чатҳои шахсӣ, рамзҳо ва калидҳои махфии API пайгирӣ намешаванд.","Если в будущем будет включена статистика активности страниц, об этом заранее сообщат. Будут записываться только необходимые технические данные; личные чаты, пароли и секретные API-ключи отслеживаться не будут."],
    "Sayt haqidagi fikr va takliflaringiz biz uchun qadrli. Tashakkur!": ["Your feedback and suggestions about the site are valuable to us. Thank you!","Андеша ва пешниҳодҳои шумо дар бораи сомона барои мо арзишманданд. Ташаккур!","Ваши отзывы и предложения о сайте очень важны для нас. Спасибо!"],
    "Kirish uchun JavaScript yoqilgan bo'lishi kerak.": ["JavaScript must be enabled to sign in.","Барои ворид шудан JavaScript бояд фаъол бошад.","Для входа необходимо включить JavaScript."],
    "Blip Portal samolyot kirish animatsiyasi": ["Blip Portal aircraft entrance animation","Аниматсияи воридшавии ҳавопаймои Blip Portal","Анимация появления самолёта Blip Portal"],
    "Futuristik samolyot": ["Futuristic aircraft","Ҳавопаймои футуристӣ","Футуристический самолёт"],
    "🌌 BLIP MULTIVERSE": ["🌌 BLIP MULTIVERSE","🌌 BLIP MULTIVERSE","🌌 BLIP MULTIVERSE"],
    "💡 Hakam qaysi biri odam ekanini topadi.": ["💡 The judge identifies which one is human.","💡 Довар муайян мекунад, ки кадоме инсон аст.","💡 Судья определяет, кто из них человек."],
    "📌 Mavzu:": ["📌 Topic:","📌 Мавзӯъ:","📌 Тема:"],
    "💡 Tushingizni yozing. AI tahlil qiladi va rasm chizadi.": ["💡 Describe your dream. AI will analyze it and create an image.","💡 Хобатонро нависед. AI онро таҳлил карда, тасвир месозад.","💡 Опишите сон. ИИ проанализирует его и создаст изображение."],
    "💡 Yil va joyni kiriting.": ["💡 Enter a year and a place.","💡 Сол ва маконро ворид кунед.","💡 Введите год и место."],
    "💡 Bitta tugma. Har bosganda yangi dunyo.": ["💡 One button. A new world with every click.","💡 Як тугма. Бо ҳар пахш ҷаҳони нав.","💡 Одна кнопка. Новый мир при каждом нажатии."],
    "💡 Advokat himoya qiladi, Prokuror qarshi chiqadi, Hakam qaror chiqaradi.": ["💡 The defender argues, the challenger responds, and the judge decides.","💡 Ҳимоятгар ҳимоя мекунад, айбдоркунанда муқобил мебарояд ва довар қарор медиҳад.","💡 Защитник выступает, обвинитель возражает, судья выносит решение."],
    "🎬 BLIP Videos — AI ssenariy va sahna rejalashtirish studiyasi. Bu bosqichda video fayl emas, video yaratishga tayyor ssenariy tayyorlanadi.": ["🎬 BLIP Videos — an AI script and scene-planning studio. At this stage it prepares a production-ready script, not a video file.","🎬 BLIP Videos — студияи сохтани сенария ва банақшагирии саҳна бо AI. Дар ин марҳила сенарияи омода таҳия мешавад, на файли видео.","🎬 BLIP Videos — студия сценариев и планирования сцен с ИИ. На этом этапе создаётся готовый сценарий, а не видеофайл."],
    "✨ Video Creator + AI Director": ["✨ Video Creator + AI Director","✨ Video Creator + AI Director","✨ Video Creator + AI Director"],
    "9:16 — Shorts / Reels": ["9:16 — Shorts / Reels","9:16 — Shorts / Reels","9:16 — Shorts / Reels"],
    "16:9 — YouTube": ["16:9 — YouTube","16:9 — YouTube","16:9 — YouTube"],
    "1:1 — Square": ["1:1 — Square","1:1 — Квадрат","1:1 — Квадрат"],
    "English": ["English","English","Английский"],
    "Русский": ["Russian","Русӣ","Русский"],
    "15 soniya": ["15 seconds","15 сония","15 секунд"],
    "30 soniya": ["30 seconds","30 сония","30 секунд"],
    "60 soniya": ["60 seconds","60 сония","60 секунд"],
    "2 daqiqa": ["2 minutes","2 дақиқа","2 минуты"],
    "Cinematic": ["Cinematic","Кинематографӣ","Кинематографичный"],
    "Realistic": ["Realistic","Ҳақиқӣ","Реалистичный"],
    "Animation": ["Animation","Аниматсия","Анимация"],
    "Technology": ["Technology","Технология","Технологии"],
    "Documentary": ["Documentary","Ҳуҷҷатӣ","Документальный"],
    "Hook, diktor matni va yakuniy chaqiriq.": ["Hook, narration, and closing call to action.","Ҷалбкунанда, матни ровӣ ва даъвати ниҳоӣ.","Зацепка, текст диктора и заключительный призыв."],
    "Sahnalar va davomiylik ketma-ketligi.": ["Scenes and their durations in sequence.","Саҳнаҳо ва пайдарпайии давомнокии онҳо.","Сцены и последовательность их длительности."],
    "Kadr, kamera harakati va tasvir promptlari.": ["Shots, camera movements, and image prompts.","Кадрҳо, ҳаракати камера ва дархостҳои тасвир.","Кадры, движения камеры и промпты для изображений."],
    "Haqiqiy AI video generatsiyasi, ovoz, montaj va loyiha kutubxonasi keyingi bosqichlarda ulanadi.": ["AI video generation, audio, editing, and the project library will be added in later stages.","Тавлиди видеои AI, садо, таҳрир ва китобхонаи лоиҳаҳо дар марҳилаҳои баъдӣ илова мешаванд.","Генерация видео с ИИ, звук, монтаж и библиотека проектов будут добавлены на следующих этапах."],
    "Salom, Ustoz! 👋": ["Hello, Teacher! 👋","Салом, устод! 👋","Здравствуйте, учитель! 👋"],
    "Blip portali": ["Blip Portal","Портали Blip","Портал Blip"],
    "Google yoki GitHub bilan tizimga kiring. Foydalanuvchi nomi yoki parol kerak emas.": ["Sign in with Google or GitHub. No username or password needed.","Бо Google ё GitHub ворид шавед. Номи корбар ё рамз лозим нест.","Войдите через Google или GitHub. Имя пользователя и пароль не нужны."],
    "Google bilan davom eting": ["Continue with Google","Идома бо Google","Продолжить с Google"],
    "GitHub bilan davom eting": ["Continue with GitHub","Идома бо GitHub","Продолжить с GitHub"],
    "Telegramda davom eting": ["Continue with Telegram","Идома бо Telegram","Продолжить в Telegram"],
    "Faqat ismingiz va emailingiz o‘qiladi. Parolingiz bizga ko‘rinmaydi.": ["Only your name and email are shared. We cannot see your password.","Танҳо ном ва почтаи электронии шумо дастрас мешавад. Мо рамзи шуморо намебинем.","Будут доступны только ваше имя и электронная почта. Ваш пароль нам виден."]
  };

  function getLanguage() {
    try {
      const value = localStorage.getItem(STORAGE_KEY) || "uz";
      return LANGS.includes(value) ? value : "uz";
    } catch (_) { return "uz"; }
  }
  function translateText(value, lang) {
    const key = value.replace(/\s+/g, " ").trim();
    const entry = dict[key];
    if (!entry) return value;
    const translated = entry[LANGS.indexOf(lang) - 1];
    return translated || value;
  }
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  function translateNode(node, lang) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const next = translateText(original, lang);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches("script,style,svg,code,pre")) return;
    for (const attr of ["placeholder", "title", "aria-label"]) {
      if (node.hasAttribute(attr)) {
        let saved = originalAttrs.get(node);
        if (!saved) { saved = {}; originalAttrs.set(node, saved); }
        if (!(attr in saved)) saved[attr] = node.getAttribute(attr);
        const original = saved[attr];
        const next = translateText(original, lang);
        if (next !== node.getAttribute(attr)) node.setAttribute(attr, next);
      }
    }
    for (const child of node.childNodes) translateNode(child, lang);
  }
  function applyLanguage(lang) {
    if (!LANGS.includes(lang)) lang = "uz";
    document.documentElement.lang = lang;
    document.title = translateText(document.body.dataset.originalTitle || document.title, lang);
    translateNode(document.body, lang);
    const select = document.getElementById("blip-language-select");
    if (select) select.value = lang;
    const trigger = document.getElementById("blip-language-trigger");
    if (trigger) trigger.querySelector(".blip-lang-current").textContent = labels[lang];
    document.querySelectorAll("#blip-language-menu [data-lang]").forEach(function (item) {
      const active = item.dataset.lang === lang;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.dispatchEvent(new CustomEvent("blip:languagechange", { detail: { language: lang } }));
  }
  function install() {
    document.body.dataset.originalTitle = document.title;
    const host = document.createElement("div");
    host.id = "blip-language-control";
    host.innerHTML = '<span class="blip-lang-globe" aria-hidden="true">🌐</span><select id="blip-language-select" tabindex="-1" aria-hidden="true"><option value="uz">O‘zbekcha</option><option value="en">English</option><option value="tg">Тоҷикӣ</option><option value="ru">Русский</option></select><button id="blip-language-trigger" type="button" aria-haspopup="listbox" aria-expanded="false"><span class="blip-lang-current"></span><span class="blip-lang-chevron">⌄</span></button><div id="blip-language-menu" role="listbox" aria-label="Choose language"><button type="button" role="option" data-lang="uz">O‘zbekcha</button><button type="button" role="option" data-lang="en">English</button><button type="button" role="option" data-lang="tg">Тоҷикӣ</button><button type="button" role="option" data-lang="ru">Русский</button></div>';
    const style = document.createElement("style");
    style.textContent = '#blip-language-control{position:fixed;z-index:9999;top:10px;right:10px;display:flex;align-items:center;gap:9px;padding:8px 12px;border:1px solid rgba(99,210,255,.32);border-radius:17px;background:rgba(7,10,27,.88);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 8px 28px #0008,0 0 18px #536dfe22;color:#fff;font:14px system-ui}#blip-language-control .blip-lang-globe{font-size:20px;filter:drop-shadow(0 0 7px #39cfff)}#blip-language-control select{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}#blip-language-trigger{display:flex;align-items:center;justify-content:space-between;gap:18px;min-width:150px;padding:10px 12px;border:1px solid rgba(129,140,248,.35);border-radius:12px;background:linear-gradient(120deg,#11152d,#17102c);color:#f5f7ff;font:inherit;cursor:pointer;transition:border-color .25s,box-shadow .25s}#blip-language-trigger:focus-visible{outline:2px solid #67e8f9;outline-offset:3px}#blip-language-trigger[aria-expanded=true]{border-color:#67e8f9;box-shadow:0 0 16px #22d3ee44}#blip-language-control .blip-lang-chevron{font-size:19px;color:#9caeff;transition:transform .28s}#blip-language-trigger[aria-expanded=true] .blip-lang-chevron{transform:rotate(180deg)}#blip-language-menu{position:absolute;top:calc(100% + 10px);right:0;width:min(245px,calc(100vw - 24px));padding:7px;border:1px solid #6675ed66;border-radius:16px;background:rgba(9,12,31,.97);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 18px 45px #000b,0 0 24px #6366f133;opacity:0;visibility:hidden;transform:translateY(-9px) scale(.97);transform-origin:top right;transition:opacity .22s ease,transform .22s ease,visibility .22s}#blip-language-control.open #blip-language-menu{opacity:1;visibility:visible;transform:translateY(0) scale(1)}#blip-language-menu button{display:flex;align-items:center;justify-content:space-between;width:100%;padding:13px 14px;border:0;border-radius:10px;background:transparent;color:#e8eaff;text-align:left;font:14px system-ui;cursor:pointer;transition:background .2s,color .2s,transform .2s}#blip-language-menu button:hover{background:#252b55;color:#fff}#blip-language-menu button.active{background:linear-gradient(100deg,#3347a9aa,#7138a988);color:#fff;box-shadow:inset 0 0 0 1px #8ba7ff66}#blip-language-menu button.active:after{content:"✓";color:#67e8f9;font-weight:800}body{padding-top:52px!important}@media(max-width:420px){#blip-language-control{top:8px;right:8px;padding:7px 9px}#blip-language-trigger{min-width:132px;padding:9px 10px}}@media(prefers-reduced-motion:reduce){#blip-language-control *{transition:none!important}}';
    document.head.appendChild(style);
    document.body.appendChild(host);
    const select = host.querySelector("#blip-language-select");
    const trigger = host.querySelector("#blip-language-trigger");
    const menu = host.querySelector("#blip-language-menu");
    function closeMenu(){host.classList.remove("open");trigger.setAttribute("aria-expanded","false");}
    trigger.addEventListener("click",function(){const open=!host.classList.contains("open");host.classList.toggle("open",open);trigger.setAttribute("aria-expanded",String(open));});
    menu.addEventListener("click",function(event){const item=event.target.closest("[data-lang]");if(!item)return;const lang=item.dataset.lang;select.value=lang;try{localStorage.setItem(STORAGE_KEY,lang);}catch(_){}applyLanguage(lang);closeMenu();trigger.focus();});
    document.addEventListener("click",function(event){if(!host.contains(event.target))closeMenu();});
    document.addEventListener("keydown",function(event){if(event.key==="Escape")closeMenu();});
    const observer = new MutationObserver(function (records) {
      const lang = getLanguage();
      for (const record of records) {
        if (record.type === "characterData") translateNode(record.target, lang);
        else for (const node of record.addedNodes) translateNode(node, lang);
      }
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    applyLanguage(getLanguage());
  }
  window.BLIP_I18N = { getLanguage, applyLanguage };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();