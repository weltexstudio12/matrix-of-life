// --- Data Mock ---
window.ARCHETYPES = [
    'INTJ', 'INTP', 'ENTJ', 'ENTP', // Analysts
    'INFJ', 'INFP', 'ENFJ', 'ENFP', // Diplomats
    'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', // Sentinels
    'ISTP', 'ISFP', 'ESTP', 'ESFP'  // Explorers
];

window.STAGES = [
    'Infant', 'Child', 'Preschool', 'School',
    'Teen', 'Young Adult', 'Adult', 'Elder'
];

window.CELEBRITIES = [
    {
        id: "elon",
        name: "Elon Musk", type: "INTJ", stage: "Adult", level: 2,
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg/220px-Elon_Musk_Royal_Society_%28crop2%29.jpg",
        desc: "Визионер, предприниматель, инженер. Стремится преобразовать будущее человечества.",
        context: "Яркий пример INTJ: стратегическое мышление, игнорирование норм ради эффективности. Уровень 2 (Процветание).",
        hasPath: true
    },
    {
        id: "keanu",
        name: "Keanu Reeves", type: "INFP", stage: "Adult", level: 1,
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Keanu_Reeves_2019.jpg/220px-Keanu_Reeves_2019.jpg",
        desc: "Актер, филантроп. Известен своей скромностью, добротой и глубоким внутренним миром.",
        context: "Идеальный INFP: живет в гармонии со своими ценностями. Несмотря на трагедии, сохранил эмпатию и человечность (Уровень 1).",
        hasPath: true
    },
    {
        id: "oprah",
        name: "Oprah Winfrey", type: "ENFJ", stage: "Elder", level: 1,
        photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Oprah_in_2014.jpg/220px-Oprah_in_2014.jpg",
        desc: "Телеведущая, актриса, общественный деятель. Вдохновляет миллионы людей.",
        context: "ENFJ-Наставник: построила империю на эмпатии и помощи другим раскрыть свой потенциал. В возрасте 'Мудрости' продолжает влиять на умы.",
        hasPath: true
    },
    {
        id: "user",
        name: "You (Current)", type: "INFP", stage: "Adult", level: 4,
        photo: "https://ui-avatars.com/api/?name=You+Current&background=0055ff&color=fff",
        desc: "Текущее состояние: Застой. Дизайнер в корпорации.",
        context: "Вы вернулись к своей природе (INFP), но работаете в скучной среде. (Уровень 4: Застой). Кликните, чтобы увидеть Путь.",
        advice: "Зона комфорта стала тюрьмой. Начните маленький свой проект 'для души' уже сегодня.",
        hasPath: true,
        isUserMain: true
    }
];

// --- PATHS DATA ---
window.PATHS = {
    "user": [
        { step: 1, name: "Origin", type: "ISTJ", stage: "Child", level: 5, desc: "Рождение", context: "Мечтатель в строгой семье.", photo: "https://ui-avatars.com/api/?name=Origin&background=333" },
        { step: 2, name: "Rebellion", type: "ESTP", stage: "Teen", level: 6, desc: "Бунт", context: "Маска крутости, скрывающая боль.", photo: "https://ui-avatars.com/api/?name=Rebel&background=f00" },
        { step: 3, name: "The Rut", type: "INFP", stage: "Adult", level: 4, desc: "Застой", context: "Текущее положение.", photo: "https://ui-avatars.com/api/?name=Now&background=0055ff" },
        { step: 4, name: "Dream", type: "INFP", stage: "Elder", level: 1, desc: "Цель", context: "Истинный Творец.", photo: "https://ui-avatars.com/api/?name=Goal&background=0f8" }
    ],
    "elon": [
        { step: 1, name: "The Outsider", type: "INTP", stage: "Child", level: 5, desc: "Детство в ЮАР", context: "Замкнутый ребенок, избегающий буллинга в коде.", photo: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Elon_Musk_1950s.jpg" }, // Placeholder for young Elon if specific not found, using generic or description
        { step: 2, name: "The Gambler", type: "ESTP", stage: "Young Adult", level: 3, desc: "Эпоха PayPal", context: "Маска 'сверх-риска'. Ставит всё на карту.", photo: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Elon_Musk_2008.jpg" }, // 2008 era
        { step: 3, name: "TechnoKing", type: "INTJ", stage: "Adult", level: 2, desc: "Текущий пик", context: "Tesla и SpaceX меняют мир, но цена — стресс.", photo: "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg" },
        { step: 4, name: "Multi-Planetary", type: "INTJ", stage: "Elder", level: 1, desc: "Наследие", context: "Человечество на Марсе.", photo: "https://cdn.pixabay.com/photo/2011/12/13/14/31/mars-11012_1280.jpg" } // Mars
    ],
    "keanu": [
        { step: 1, name: "The Drifter", type: "ISFP", stage: "Teen", level: 4, desc: "Юность", context: "Поиск себя через хоккей и музыку.", photo: "https://ui-avatars.com/api/?name=Keanu+Young&background=ccc" },
        { step: 2, name: "Action Hero", type: "ISTP", stage: "Young Adult", level: 3, desc: "Маска Героя", context: "Эра Матрицы. Мир видит бойца, он чувствует пустоту.", photo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Keanu_Reeves_at_Bug_Juice_premiere.jpg" }, // Young Keanu
        { step: 3, name: "Kind Soul", type: "INFP", stage: "Adult", level: 1, desc: "Рождение Легенды", context: "Стал собой. Интернету нужен его свет.", photo: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Keanu_Reeves_2019.jpg" },
        { step: 4, name: "Harmonizer", type: "INFJ", stage: "Elder", level: 1, desc: "Наследие", context: "Символ человечности.", photo: "https://ui-avatars.com/api/?name=Sage&background=gold" }
    ],
    "oprah": [
        { step: 1, name: "Survivor", type: "ISFJ", stage: "Child", level: 6, desc: "Травма", context: "Подавление голоса ради выживания.", photo: "https://ui-avatars.com/api/?name=Oprah+Child&background=333" },
        { step: 2, name: "Reporter", type: "ESTJ", stage: "Young Adult", level: 5, desc: "Провал", context: "Уволена за излишнюю эмоциональность.", photo: "https://ui-avatars.com/api/?name=Reporter&background=555" },
        { step: 3, name: "Mogul", type: "ENFJ", stage: "Adult", level: 1, desc: "Триумф", context: "Сделала эмпатию миллиардным бизнесом.", photo: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Oprah_in_2014.jpg" },
        { step: 4, name: "Teacher", type: "ENFJ", stage: "Elder", level: 1, desc: "Наследие", context: "Образование для девочек мира.", photo: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Oprah_in_2014.jpg" }
    ]
};

// --- Data: Erikson Stages Info ---
window.STAGE_DATA = {
    'Infant': {
        title: "Младенчество (0-1 год)",
        task: "Ребенок учится доверять миру на основе того, насколько удовлетворяются его базовые потребности (еда, тепло, безопасность).",
        result: "При успешном разрешении формируется базовое доверие к окружающему миру. При неудаче развивается недоверие, страх."
    },
    'Child': {
        title: "Раннее детство (1-3 года)",
        task: "Ребенок начинает осваивать самостоятельность в управлении собой (ходьба, питание, контроль над телом).",
        result: "Успешное освоение навыков приводит к автономии, уверенности. Неудача — к чувству стыда и сомнения в себе."
    },
    'Preschool': {
        title: "Дошкольный возраст (3-6 лет)",
        task: "Дети начинают проявлять инициативу в играх, учатся принимать решения и ставить цели.",
        result: "Успешная инициатива ведет к чувству целеустремленности. Если инициативы наказываются или игнорируются, возникает чувство вины."
    },
    'School': {
        title: "Школьный возраст (6-12 лет)",
        task: "В школьном возрасте дети учатся работать, следуя правилам и стремясь к достижениям.",
        result: "Успех ведет к чувству компетентности. Неуспех приводит к чувству неполноценности и неспособности."
    },
    'Teen': {
        title: "Подростковый возраст (12-19 лет)",
        task: "В подростковом возрасте человек стремится понять свою личность и роль в обществе.",
        result: "Успешное формирование идентичности ведет к целостному самовосприятию. Ролевая путаница вызывает кризис идентичности."
    },
    'Young Adult': {
        title: "Молодость (20-25 лет)",
        task: "Молодой взрослый ищет глубокие, длительные отношения, основанные на доверии и взаимопонимании.",
        result: "Успешные отношения приводят к ощущению близости, неудачи — к социальной изоляции."
    },
    'Adult': {
        title: "Зрелость (26-64 года)",
        task: "В зрелом возрасте человек стремится к самореализации через работу, семью, заботу о будущем поколении.",
        result: "Продуктивность ведет к ощущению полезности, неудача — к чувству стагнации, бесполезности."
    },
    'Elder': {
        title: "Старость (65+ лет)",
        task: "В пожилом возрасте человек подводит итоги жизни, оценивает свои достижения.",
        result: "Успешное разрешение этого кризиса ведет к чувству целостности и удовлетворения прожитой жизнью. Неудача вызывает отчаяние, страх перед смертью."
    }
};

window.ARCHETYPE_DATA = {
    'ISTJ': { title: 'ISTJ (Инспектор)', desc: 'Практичные, дисциплинированные, организованные.', jobs: 'Военные, бухгалтеры, юристы, администраторы, инженеры.' },
    'ISFJ': { title: 'ISFJ (Защитник)', desc: 'Заботливые, добросовестные, ориентированы на службу другим.', jobs: 'Медсестры, социальные работники, воспитатели, учителя, библиотекари.' },
    'INFJ': { title: 'INFJ (Советник)', desc: 'Идеалисты, стремящиеся к гармонии и глубокому пониманию других.', jobs: 'Психологи, советники, писатели, духовные лидеры.' },
    'INTJ': { title: 'INTJ (Архитектор)', desc: 'Стратеги, предпочитающие абстрактное мышление и долгосрочное планирование.', jobs: 'Ученые, стратеги, инженеры, IT-специалисты, политики.' },
    'ISTP': { title: 'ISTP (Мастер)', desc: 'Практичные и логичные, любят решать задачи через действие и экспериментирование.', jobs: 'Инженеры, механики, техники, пилоты, спортсмены.' },
    'ISFP': { title: 'ISFP (Художник)', desc: 'Тихие, творческие, склонные выражать себя через искусство или действия.', jobs: 'Художники, музыканты, дизайнеры, фотографы, актеры.' },
    'INFP': { title: 'INFP (Медиатор)', desc: 'Идеалисты, стремящиеся к гармонии, глубокие и эмоциональные люди.', jobs: 'Писатели, поэты, психологи, гуманитарные работники, активисты.' },
    'INTP': { title: 'INTP (Логик)', desc: 'Интеллектуалы, анализирующие и исследующие абстрактные концепции и идеи.', jobs: 'Ученые, математики, философы, программисты, исследователи.' },
    'ESTP': { title: 'ESTP (Делец)', desc: 'Активные, решительные и ориентированные на действие люди.', jobs: 'Предприниматели, спортсмены, продавцы.' },
    'ESFP': { title: 'ESFP (Развлекатель)', desc: 'Энергичные, общительные люди, любящие быть в центре внимания.', jobs: 'Актеры, певцы, танцоры, ведущие мероприятий.' },
    'ENFP': { title: 'ENFP (Кампейнер)', desc: 'Творческие энтузиасты, вдохновляющие других и видящие возможности везде.', jobs: 'Маркетологи, писатели, коучи, художники, преподаватели.' },
    'ENTP': { title: 'ENTP (Изобретатель)', desc: 'Инициативные, остроумные и любящие эксперименты люди, ищущие новые идеи.', jobs: 'Предприниматели, изобретатели, адвокаты, журналисты.' },
    'ESTJ': { title: 'ESTJ (Администратор)', desc: 'Лидеры, стремящиеся к порядку и эффективности.', jobs: 'Менеджеры, администраторы, офицеры, политики.' },
    'ESFJ': { title: 'ESFJ (Консуль)', desc: 'Заботливые, социально ориентированные и организованные люди, стремящиеся помогать другим.', jobs: 'Врачи, учителя, социальные работники, менеджера по персоналу.' },
    'ENFJ': { title: 'ENFJ (Наставник)', desc: 'Лидеры, которые вдохновляют других, заботятся о гармонии и личном развитии окружающих.', jobs: 'Коучи, лидеры команд, учителя, политики.' },
    'ENTJ': { title: 'ENTJ (Командир)', desc: 'Сильные лидеры, склонные к стратегическому мышлению и организации.', jobs: 'Генеральные директора, политики, военные руководители, стратеги.' }
};

window.LEVEL_DATA = {
    1: { title: "Уровень 1: Идеал (The Ideal)", desc: "Едва достижимый пик. Полная самореализация, состояние потока, влияние на мир, гармония с собой и окружающими. Человек-легенда." },
    2: { title: "Уровень 2: Процветание (Thriving)", desc: "Высокая эффективность. Реализованные таланты, глубокие отношения, признание, активный рост. Жизнь, которой гордятся." },
    3: { title: "Уровень 3: Стабильность (Stability)", desc: "Крепкая норма. Надежность, комфорт, выполнение обязанностей. Жизнь 'как у людей', без (больших) рисков и падений." },
    4: { title: "Уровень 4: Застой (Stagnation)", desc: "День сурка. Рутина, отсутствие вдохновения, зона комфорта, которая стала тюрьмой. Ощущение, что жизнь проходит мимо." },
    5: { title: "Уровень 5: Фрустрация (Frustration)", desc: "Нереализованность. Хронический стресс, зависть, чувство тупика, постоянные жалобы на обстоятельства." },
    6: { title: "Уровень 6: Дисфункция (Dysfunction)", desc: "Токсичность. Разрушительные привычки, конфликты, самосаботаж, потеря ориентиров." },
    7: { title: "Уровень 7: Крах (The Horror)", desc: "Почти невозможный ужас. Полное отчаяние, изоляция, распад личности, потеря смысла существования." }
};
