// All site copy lives here. Edit text in both languages; the layout reads from this file.
// Photo keys refer to files in src/assets/photos (see src/i18n/photos.ts).

export type Lang = 'en' | 'tr';

export const contact = {
  email: 'mertmustafa530@gmail.com',
  emailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=mertmustafa530@gmail.com',
  instagram: 'mertofflayn',
  // Add when ready: linkedin: 'https://www.linkedin.com/in/...'
  linkedin: '',
  // Put the CV at public/cv.pdf and set this to '/cv.pdf' to show the download buttons.
  cv: '/cv.pdf',
};

export const cities = [
  'Antalya', 'İstanbul', 'Ankara', 'Trabzon', 'Rize', 'Gümüşhane', 'Erzurum',
  'Kayseri', 'Nevşehir', 'Amasya', 'Gaziantep', 'Aydın',
] as const;

export type CityName = (typeof cities)[number];

// Opening flight, in the order the plane visits. `side` is where the label sits: r, l, t(op), d(own), dl(down-left).
export const flightRoute: { name: CityName; lon: number; lat: number; side: 'r' | 'l' | 't' | 'd' | 'dl'; tag?: 'work' | 'school' }[] = [
  { name: 'Antalya', lon: 30.71, lat: 36.9, side: 'd', tag: 'work' },
  { name: 'Aydın', lon: 27.84, lat: 37.85, side: 'l' },
  { name: 'İstanbul', lon: 28.98, lat: 41.01, side: 't' },
  { name: 'Ankara', lon: 32.86, lat: 39.93, side: 't' },
  { name: 'Amasya', lon: 35.83, lat: 40.65, side: 't' },
  { name: 'Kayseri', lon: 35.49, lat: 38.73, side: 'r' },
  { name: 'Nevşehir', lon: 34.71, lat: 38.62, side: 'd' },
  { name: 'Gaziantep', lon: 37.38, lat: 37.07, side: 'd' },
  { name: 'Erzurum', lon: 41.27, lat: 39.9, side: 'd' },
  { name: 'Rize', lon: 40.52, lat: 41.02, side: 'r' },
  { name: 'Trabzon', lon: 39.72, lat: 41.0, side: 't' },
  { name: 'Gümüşhane', lon: 39.48, lat: 40.46, side: 'dl', tag: 'school' },
];

const en = {
  meta: {
    title: 'Mustafa Mert Atıcı · Tourism Guidance',
    description:
      'Portfolio of Mustafa Mert Atıcı, Tourism Guidance student at Gümüşhane University. Tour guiding, airport transfers and guest experience on the Antalya coast.',
  },
  nav: { home: 'Home', about: 'About', gallery: 'Gallery', suggest: 'Suggest', panel: 'Panel', contact: 'Contact', switchLabel: 'TR', switchTitle: 'Türkçe' },
  workMenu: {
    emailLabel: 'Send e-mail',
  },
  hero: {
    kicker: 'Portfolio',
    name: 'Mustafa Mert Atıcı',
    role: 'Tourism Guidance student',
    place: 'Gümüşhane University, Türkiye',
    year: '(©26)',
    tagline: "I don't just show people places. I give them a story to take home.",
    scroll: 'Scroll to take off',
    flight: {
      skip: 'Skip intro', city: 'city', cities: 'cities', km: 'km as the crow flies', first: 'First stop',
      tags: { work: 'work', school: 'uni' },
      mapAlt: 'Map of Türkiye with the 12 cities Mert has visited, joined by a flight route.',
      clickHint: 'Click any city on the map or list to explore visited places',
    },
  },
  cityModal: {
    kicker: 'Route stop',
    photosUnit: 'photos',
    openGallery: 'View in gallery',
    emptyTitle: 'Photo album for this stop is being prepared.',
    emptySub: 'Explore stops that already have field & museum photos:',
    close: 'Close',
    notes: {
      Antalya: 'Mediterranean coves, Adrasan & Suluada boat tours, The Land of Legends, Wax & Ice Museums.',
      İstanbul: 'Topkapı Palace, Basilica Cistern, Hagia Sophia, Hagia Irene, Blue Mosque, Gülhane & the Bosphorus.',
      Ankara: 'Anıtkabir, I. & II. TBMM Museums, Ethnography & Painting Museums, Temple of Augustus, Hacı Bayram, Hamamönü, Beypazarı, Atakule & Lake Eymir.',
      Trabzon: 'Sümela Monastery & frescoes, Altındere Valley, Hagia Sophia of Trabzon, Trabzon Castle, Kostaki Mansion Museum, Kızlar, Vazelon & Kuştul Monasteries, Çal Cave, Lake Sera, Uzungöl & Uzun Sokak.',
      Rize: 'Zilkale, Fırtına Valley bridges (Şenyuva & Mikron), Pokut, Ayder & Anzer highlands, Palovit & Ağaran waterfalls, Kaçkar Peaks, Kız Kalesi & tea terraces.',
      Gümüşhane: 'Karaca Cave, Limni Lake, Artabel Glacial Lakes & Waterfall, Tomara Waterfall, Canca Castle, Satala heritage & Zigana Pass.',
      Erzurum: 'Twin Minaret Madrasa, Yakutiye, Three Tombs, Taşhan, Atatürk House & Erzurum Congress.',
      Kayseri: 'Mount Erciyes, Kapuzbaşı Waterfalls, Sultan Marshes, Soğanlı Valley, Kültepe Kaniş-Karum, Hunat Hatun, Döner Kümbet, Clock Tower & National Struggle Museum.',
      Nevşehir: 'Cappadocia hot-air balloons, Pigeon Valley, Göreme, Paşabağ, Zelve, Uçhisar, Ortahisar, Çavuşin, Avanos & Kaymaklı–Derinkuyu Underground Cities.',
      Amasya: 'Pontic King Rock Tombs, Yalıboyu Ottoman houses, Harşena Castle, Bayezid II & Amasya Museum.',
      Gaziantep: 'Zeugma Mosaic Museum, Gaziantep Castle, Rumkale on the Euphrates, Yesemek Open-Air Sculpture Workshop, Doliche, Kurtuluş & Şirvani Mosques, Culinary & Archaeology Museums.',
      Aydın: 'Aphrodisias (UNESCO), Didyma Temple of Apollo, Miletus, Priene, Nysa, Tralleis, Alinda, Dilek Peninsula National Park, Lake Bafa & Kuşadası Güvercinada.',
    } as Record<CityName, string>,
  },
  intro: {
    line: 'A guide is the bridge between a place and the people who came to see it.',
    shareLabel: 'Share',
    shareCopied: 'Copied ✓',
    shareToast: 'Website link copied to clipboard',
    suggestLabel: 'Leave a suggestion',
  },
  suggestModal: {
    kicker: 'Suggestions & Private Note',
    title: 'Share an idea or suggestion',
    subtitle: 'Suggest a new route, museum, city or share feedback about the portfolio. Submissions go exclusively to the owner-only private panel — or you can send it directly as a private email.',
    nameLabel: 'Your name / nickname (optional)',
    namePlaceholder: 'e.g. Ahmet Y.',
    topicLabel: 'Topic or city (optional)',
    topicPlaceholder: 'e.g. Route suggestion, Feedback',
    messageLabel: 'Your suggestion or message',
    messagePlaceholder: 'Write your suggestion or thoughts here...',
    submitPanel: 'Send to private panel',
    sendEmail: 'Send privately via e-mail',
    privacyNote: '🔒 Private: Your note is not published publicly; only Mustafa Mert Atıcı can view it.',
    close: 'Close',
  },
  panel: {
    kicker: 'Owner Only · Private Panel',
    title: 'Visitor Suggestions Panel',
    subtitle: 'Private inbox for suggestions submitted by visitors on your portfolio.',
    loginTitle: 'Admin Sign In',
    loginDesc: 'Enter your admin password to view incoming visitor suggestions.',
    passwordLabel: 'Admin password',
    unlockBtn: 'Unlock panel',
    totalLabel: 'Total',
    unreadLabel: 'Unread',
    refreshBtn: 'Refresh',
    lockBtn: 'Lock',
    filterAll: 'All',
    filterUnread: 'Unread',
    filterRead: 'Read',
    emptyList: 'No suggestions in this view yet.',
    cloudTitle: '☁ Cloud Sync Setup (Receive suggestions from all devices)',
    cloudDesc: 'Connect your free Google Apps Script Web App URL below so suggestions sent from any phone or computer appear here automatically.',
    saveUrlBtn: 'Save URL',
    copyCodeBtn: 'Copy Code',
  },
  journey: {
    number: '12',
    unit: 'cities',
    title: 'The journey so far',
    body: [
      'I started in tourism the practical way: at a travel agency in Antalya, meeting guests at the airport as a transfer host and leading day trips along the coast.',
      'Between arrival halls and boat decks I learned that a good trip is mostly about people: reading a group, timing a day, telling the right story at the right stop.',
      "Now in my third year of Tourism Guidance, I'm turning that field experience into deeper knowledge, with two paths in mind: academia and tour operations.",
    ],
  },
  about: {
    title: 'Who I am',
    facts: [
      ['University', 'Gümüşhane University'],
      ['Department', 'Tourism Guidance'],
      ['Year', '3rd year'],
      ['Graduation', '2028 (expected)'],
      ['Languages', 'Turkish (native), English (B1)'],
      ['Goal', 'Academia or tour operations'],
    ],
    photoAlt: 'Mert · Adrasan, Suluada',
    stickers: ['Boarding pass', 'Tour guide', 'Antalya'],
  },
  manifesto: {
    label: 'Manifesto',
    text: [
      'Travel is slow knowledge.',
      'Every coastline, castle and street has someone who lived its story. My job is to listen first, then pass it on with accuracy, warmth and good timing.',
      'Good hospitality is invisible. The guest only remembers that everything felt easy.',
    ],
  },
  circles: {
    title: 'Three things I bring to every tour',
    items: [
      { name: 'Hospitality', text: 'Guests feel looked after from the airport to the last stop.', photo: 'cliffs-sea-2' },
      { name: 'Culture', text: 'History and local life, explained so it sticks.', photo: 'yerebatan' },
      { name: 'Storytelling', text: 'Theatre and poetry taught me to hold a crowd.', photo: 'mert-stage' },
    ],
  },
  skills: {
    title: 'What I do',
    lead: 'More than a guide. Tourism shares one root: people who want to feel welcome.',
    tags: [
      'Tour guiding', 'Airport transfers', 'Guest relations', 'Group coordination', 'Itinerary planning',
      'Boat & day tours', 'Cultural heritage', 'Public speaking', 'Theatre', 'Poetry',
      'Social responsibility', 'English (B1)',
    ],
    motto: 'All you need is curiosity.',
    ctaGallery: 'Explore gallery',
    ctaAbout: 'About me',
  },
  route: {
    label: 'Route',
    title: '(04) stops so far',
    stops: [
      {
        when: 'Seasonal work',
        where: 'Travel agency, Antalya',
        role: 'Transfer host & tour guide',
        points: [
          'Welcomed guests at the airport and accompanied airport–hotel transfers.',
          'Led day trips and boat tours along the Antalya coast, including Adrasan and Suluada.',
          'Kept groups informed, on schedule and comfortable.',
        ],
      },
      {
        when: '2024 – 2028',
        where: 'Gümüşhane University',
        role: 'B.A. Tourism Guidance (3rd year)',
        points: [
          'Cultural heritage, art history and guiding techniques.',
          'Building toward an academic path or a career in tour operations.',
        ],
      },
      {
        when: 'December 2026 · Ongoing',
        where: 'Gümüşhane · Community',
        role: 'Social responsibility projects',
        points: [
          'Visited elderly residents living alone in Gümüşhane — helping with home care, brewing tea and sharing intergenerational stories.',
          'Active volunteer work in student-led community solidarity initiatives.',
        ],
      },
      {
        when: 'Ongoing',
        where: 'Stage & page',
        role: 'Theatre and poetry',
        points: [
          'Acting on stage and writing poetry.',
          'The same craft a guide uses: holding attention and telling a story well.',
        ],
      },
    ],
  },
  projects: {
    label: 'Routes & Research',
    title: 'Sample tour plans & cultural studies',
    lead: 'Bridging tour operations and academic research: group package tour costing, intangible cultural heritage fieldwork and museum studies.',
    readMore: 'Inspect study brief',
    ethicsNotice: '© Mustafa Mert Atıcı — Unauthorized sharing or use of these presentations and studies is unethical.',
    items: [
      {
        badge: 'Tour Operations · 40 PAX',
        meta: '7 Days / 6 Nights · Brazil & Argentina',
        title: 'South America Special Group Package Tour & Cost Analysis',
        summary: 'End-to-end operational design and financial pricing for a 40-guest full-board cultural & gastronomy tour across Rio de Janeiro, Iguazú Falls and Buenos Aires.',
        highlights: ['THY + 3 Regional Flights', '5★ Hotels & 12 Meals', '34 PAX Break-Even Analysis'],
        docs: [
          { label: 'Presentation (PDF)', href: '/calismalar/guney-amerika-sunum.pdf' },
          { label: 'Detailed Report (PDF)', href: '/calismalar/guney-amerika-rapor.pdf' },
        ],
        details: [
          'This study structures a high-comfort 7-day / 6-night closed-group itinerary uniting Rio de Janeiro, both Brazilian and Argentine sides of Iguazú National Park, and Buenos Aires.',
          'To prevent long-haul fatigue across South America, the operation combines Turkish Airlines intercontinental group flights with 3 domestic flights (GRU–GIG, GIG–IGU, IGR–AEP), a dedicated 46+1 VIP coach, and dual-tier guiding (Turkish tour leader + licensed local guides).',
        ],
        bullets: [
          'Accommodation & Gastronomy: 5★ stays (Hilton Copacabana, Wish Resort Iguazú, NH City Buenos Aires) and 12 full-board meals including Churrascaria Palace, Tango Porteño Gala & Cabaña Las Lilas.',
          'Financial Engineering: Line-by-line costing across transport (51.5%), hotels (23%), dining (14.1%), museum/park entries and guiding under Turkish VAT Special Base (3065) rules.',
          'Profitability & Risk Control: Calculated break-even threshold at 34 guests and 20% net agency margin at 40 PAX capacity, leveraging visa-free entry for Turkish citizens.',
        ],
      },
      {
        badge: 'Academic Research',
        meta: 'Mixed-Methods Proposal · SPSS & Interviews',
        title: 'Impacts of Artificial Intelligence on Tourism Guidance Students',
        summary: 'A mixed-methods academic research design investigating how generative AI shapes language practice, critical thinking and study habits in tourism education.',
        highlights: ['100–150 Student Survey', 'Semi-Structured Interviews', 'Ethics & Critical Thinking'],
        docs: [
          { label: 'Research Proposal (PDF)', href: '/calismalar/yapay-zeka-arastirma.pdf' },
        ],
        details: [
          'This research proposal addresses both sides of generative AI adoption in Tourism Guidance education: time efficiency and foreign language support versus over-reliance and reduced critical synthesis.',
        ],
        bullets: [
          'Quantitative Phase: 5-point Likert scale survey targeting 100–150 Tourism Guidance students, analyzed via SPSS (descriptive statistics, t-test and ANOVA across class years and usage frequency).',
          'Qualitative Phase: Follow-up semi-structured interviews with 8–10 students to explore perceptions of AI\'s future impact on the guiding profession.',
        ],
      },
      {
        badge: 'Fieldwork · Heritage',
        meta: 'Trabzon, Sürmene · Craft Ethnography',
        title: 'Intangible Cultural Heritage: Sürmene Knife Craftsmanship',
        summary: 'On-site field study and master-craftsman interview documenting traditional steel-forging stages and the disappearing master–apprentice tradition.',
        highlights: ['On-Site Master Interview', '7-Stage Forging Process', 'Heritage Sustainability'],
        docs: [
          { label: 'Presentation (PDF)', href: '/calismalar/surmene-bicak-sunum.pdf' },
        ],
        details: [
          'Conducted in Trabzon\'s Sürmene district through an on-site workshop visit and interview with master cutler Hüseyin Kol (Teknik Bıçakçılık).',
        ],
        bullets: [
          'Documented the 7 traditional production stages from steel selection, hearth heating and anvil forging to tempering, hilt fitting and final honing.',
          'Analyzed the threat posed by industrial mass production and the shortage of young apprentices, proposing cultural-route integration to keep living crafts visible in tourism.',
        ],
      },
      {
        badge: 'Museum Study',
        meta: 'Kayseri · Collective Memory',
        title: 'Urban Memory & Museology: Kayseri National Struggle Museum',
        summary: 'Collection and narrative analysis of Kayseri\'s Independence War heritage, focusing on Kayseri High School\'s fallen students and museum visitor awareness.',
        highlights: ['Archival & Arms Inventory', 'Kayseri High School Story', 'Visitor Engagement'],
        docs: [
          { label: 'Museum Study (PDF)', href: '/calismalar/kayseri-milli-mucadele-muzesi.pdf' },
        ],
        details: [
          'An on-site museological study of the historic Kayseri National Struggle Museum, examining how local resistance archives, period weaponry and personal artifacts are interpreted for visitors.',
        ],
        bullets: [
          'Focused on the deeply moving display of uncollected diplomas belonging to Kayseri High School seniors who volunteered for the front during the War of Independence and never returned.',
          'Evaluated low local visitor turnout and highlighted the tour guide\'s role in turning quiet regional museums into unforgettable narrative stops.',
        ],
      },
    ],
  },
  testimonials: {
    label: 'References & Guest Notes',
    title: 'What people remember after the tour',
    lead: 'Feedback from coastal day tours, agency operations and academic presentations.',
    items: [
      {
        quote: 'From the morning hotel pick-up to the last cove in Suluada, Mert kept the whole boat relaxed, on time and smiling. He didn\'t just name the bays — he told stories that made everyone put their phones down and listen.',
        author: 'Day-Tour Guest',
        context: 'Adrasan & Suluada Boat Tour · Antalya',
      },
      {
        quote: 'In airport transfers and crowded summer excursions, staying calm is everything. Mert reads a group fast, solves small hiccups before guests even notice and represents the agency with genuine warmth.',
        author: 'Operations Coordinator',
        context: 'Seasonal Travel Agency · Antalya',
      },
      {
        quote: 'His stage background shows immediately when he presents a route or a museum study. He combines solid operational preparation and cost detail with clear, confident storytelling.',
        author: 'Academic Seminar Feedback',
        context: 'Tourism Guidance Department · Project Presentations',
      },
    ],
  },
  showcase: {
    label: 'From the field',
    title: 'From palace courtyards to valleys',
    lead: 'Highlights from my routes across Türkiye: museum halls, Anatolian valleys, wax exhibitions and historic landmarks.',
    cta: 'View full gallery',
    fixedItem: {
      key: 'balmumu-ataturk',
      tag: 'Ankara · I. TBMM',
      caption: 'Mustafa Kemal Atatürk wax sculpture',
    },
    initialItems: [
      { key: 'topkapi-bogaz-manzara', tag: 'İstanbul', caption: 'Bosphorus view from Topkapı Palace' },
      { key: 'kapadokya-guvercinlik', tag: 'Nevşehir', caption: 'Pigeon Valley (Güvercinlik Vadisi)' },
      { key: 'yerebatan', tag: 'İstanbul', caption: 'Basilica Cistern columns' },
      { key: 'amasya-kral-mezarlari', tag: 'Amasya', caption: 'Pontic King Rock Tombs in the mist' },
      { key: 'erzurum-cifte-minareli', tag: 'Erzurum', caption: 'Twin Minaret Madrasa stone portal' },
    ],
  },
  offclock: {
    label: 'Off the clock',
    quote: 'On stage, on a boat deck or in a museum hall, the job is the same: make people feel the story.',
    by: 'Mert',
  },
  places: {
    label: 'Places',
    title: 'Cities on my map',
    hint: 'Select a city to view photos from that stop.',
    next: 'Next on the route: the world.',
  },
  footer: {
    cta1: 'Work with me',
    cta2: 'Download CV',
    lead: "Planning a tour, an internship or a project? Let's talk.",
    back: 'Back to top',
    index: 'Site index',
    rights: 'Mustafa Mert Atıcı. All rights reserved.',
  },
  gallery: {
    title: 'Gallery',
    lead: 'Palaces, museum collections, Cappadocia valleys, wax sculptures and Mediterranean coastlines from the road.',
    clearCity: 'Show all cities',
    filters: {
      all: 'All',
      museum: 'Museums & Heritage',
      landscape: 'Landscapes & Valleys',
      wax: 'Wax & Exhibitions',
      coast: 'Coast & Coves',
    },
  },
  aboutPage: {
    title: 'About me',
    body: [
      "I'm Mustafa Mert Atıcı, a third-year Tourism Guidance student at Gümüşhane University, expected to graduate in 2028.",
      'My first real classroom was the Antalya coast. Working for a travel agency as a transfer host and tour guide, I met guests at the airport, took them to their hotels and led day trips and boat tours to places like Adrasan and Suluada.',
      "Outside tourism I act in theatre, write poetry and take part in social responsibility projects. They all feed the same skill: telling a story so people remember it.",
      'Next, I want to go deeper, either through academic work in tourism or by building trips as a tour operator.',
    ],
  },
};

const tr: typeof en = {
  meta: {
    title: 'Mustafa Mert Atıcı · Turizm Rehberliği',
    description:
      'Gümüşhane Üniversitesi Turizm Rehberliği öğrencisi Mustafa Mert Atıcı\'nın portfolyosu. Antalya kıyısında rehberlik, transfer ve misafir deneyimi.',
  },
  nav: { home: 'Ana sayfa', about: 'Hakkımda', gallery: 'Galeri', suggest: 'Öneri', panel: 'Panel', contact: 'İletişim', switchLabel: 'EN', switchTitle: 'English' },
  workMenu: {
    emailLabel: 'E-posta gönder',
  },
  hero: {
    kicker: 'Portfolyo',
    name: 'Mustafa Mert Atıcı',
    role: 'Turizm Rehberliği öğrencisi',
    place: 'Gümüşhane Üniversitesi, Türkiye',
    year: '(©26)',
    tagline: 'İnsanlara sadece yerleri göstermiyorum. Eve götürecekleri bir hikâye veriyorum.',
    scroll: 'Kaydır, havalanalım',
    flight: {
      skip: 'Geç', city: 'şehir', cities: 'şehir', km: 'km kuş uçuşu', first: 'İlk durak',
      tags: { work: 'iş', school: 'okul' },
      mapAlt: 'Mert\'in gezdiği 12 şehrin bir uçuş rotasıyla birleştirildiği Türkiye haritası.',
      clickHint: 'Gezilen yerlerin fotoğrafları için haritadaki veya listedeki bir şehre tıkla',
    },
  },
  cityModal: {
    kicker: 'Rota durağı',
    photosUnit: 'fotoğraf',
    openGallery: 'Galeride gör',
    emptyTitle: 'Bu durağın fotoğraf albümü yakında eklenecek.',
    emptySub: 'Fotoğrafları yüklenmiş diğer şehir duraklarına göz at:',
    close: 'Kapat',
    notes: {
      Antalya: 'Akdeniz koyları, Adrasan ve Suluada tekne turları, The Land of Legends, Bal Mumu ve Kar-Buz Müzeleri.',
      İstanbul: 'Topkapı Sarayı, Yerebatan Sarnıcı, Ayasofya, Aya İrini, Sultanahmet Camii, Gülhane ve Boğaz.',
      Ankara: 'Anıtkabir, I. ve II. TBMM Müzeleri, Etnografya ve Resim-Heykel Müzeleri, Augustus Tapınağı, Hacı Bayram, Hamamönü, Beypazarı, Atakule ve Eymir Gölü.',
      Trabzon: 'Sümela Manastırı ve freskleri, Altındere Vadisi, Trabzon Ayasofya, Trabzon Kalesi, Kostaki Konağı (Trabzon Müzesi), Kızlar, Vazelon ve Kuştul Manastırları, Çal Mağarası, Sera Gölü, Uzungöl ve Uzun Sokak.',
      Rize: 'Zilkale, Fırtına Vadisi taş köprüleri, Pokut, Ayder ve Anzer yaylaları, Palovit ve Ağaran şelaleleri, Kaçkar Dağları Milli Parkı, Pazar Kız Kalesi ve çay bahçeleri.',
      Gümüşhane: 'Karaca Mağarası, Limni Gölü, Artabel Gölleri ve Şelalesi, Tomara Şelalesi, Canca Kalesi, Satala Antik Kenti mirası ve Zigana Geçidi.',
      Erzurum: 'Çifte Minareli Medrese, Yakutiye, Üç Kümbetler, Taşhan, Atatürk Evi, Kongre ve Erzurum Müzesi.',
      Kayseri: 'Erciyes Dağı, Kapuzbaşı Şelaleleri, Sultan Sazlığı, Soğanlı Vadisi, Kültepe Kaniş-Karum, Hunat Hatun, Döner Kümbet, Saat Kulesi ve Milli Mücadele Müzesi.',
      Nevşehir: 'Kapadokya balonları, Güvercinlik Vadisi, Göreme, Paşabağ, Zelve, Uçhisar, Ortahisar, Çavuşin, Avanos ve Kaymaklı–Derinkuyu Yeraltı Şehirleri.',
      Amasya: 'Kral Kaya Mezarları, Yalıboyu konakları, Harşena Kalesi, II. Bayezid Külliyesi ve Amasya Müzesi.',
      Gaziantep: 'Zeugma Mozaik Müzesi, Gaziantep Kalesi, Rumkale, Yesemek Açık Hava Müzesi, Dülük, Kurtuluş ve Şirvani Camileri, Mutfak ve Arkeoloji Müzeleri.',
      Aydın: 'UNESCO mirası Afrodisias, Didyma Apollon Tapınağı, Milet, Priene, Nysa, Tralleis, Alinda, Dilek Yarımadası Milli Parkı, Bafa Gölü ve Kuşadası Güvercinada.',
    } as Record<CityName, string>,
  },
  intro: {
    line: 'Rehber, bir yer ile onu görmeye gelen insanlar arasındaki köprüdür.',
    shareLabel: 'Paylaş',
    shareCopied: 'Bağlantı kopyalandı ✓',
    shareToast: 'Site bağlantısı panoya kopyalandı',
    suggestLabel: 'Öneri bırak',
  },
  suggestModal: {
    kicker: 'Öneri & Özel Mesaj',
    title: 'Bir öneri veya görüş bırakın',
    subtitle: 'Yeni bir şehir, müze, rota önerinizi veya site hakkındaki düşüncelerinizi yazabilirsiniz. Gönderilen öneriler herkese açık yayınlanmaz; yalnızca site sahibinin özel paneline düşer. İsterseniz doğrudan e-posta ile özel mesaj olarak da gönderebilirsiniz.',
    nameLabel: 'Adınız veya Rumuz (isteğe bağlı)',
    namePlaceholder: 'Örn. Ahmet Y.',
    topicLabel: 'Konu veya Şehir (isteğe bağlı)',
    topicPlaceholder: 'Örn. Rota önerisi, Site görüşü',
    messageLabel: 'Öneriniz veya mesajınız',
    messagePlaceholder: 'Önerinizi veya mesajınızı buraya yazın...',
    submitPanel: 'Öneriyi Gönder',
    sendEmail: 'E-posta ile Özel Gönder',
    privacyNote: '🔒 Gizli gönderim: Yazdıklarınız sitede herkese açık görünmez, yalnızca Mustafa Mert Atıcı tarafından görüntülenir.',
    close: 'Kapat',
  },
  panel: {
    kicker: 'Yalnızca Site Sahibi · Özel Panel',
    title: 'Ziyaretçi Önerileri Paneli',
    subtitle: 'Ziyaretçilerin portfolyo üzerinden bıraktığı öneri ve görüşleri yalnızca bu şifreli panelden okuyup yönetebilirsiniz.',
    loginTitle: 'Yönetici Girişi',
    loginDesc: 'Gelen önerileri görüntülemek için yönetici şifrenizi girin.',
    passwordLabel: 'Yönetici şifresi',
    unlockBtn: 'Paneli Aç',
    totalLabel: 'Toplam',
    unreadLabel: 'Okunmamış',
    refreshBtn: 'Yenile',
    lockBtn: 'Kilitle',
    filterAll: 'Tümü',
    filterUnread: 'Okunmamış',
    filterRead: 'Okunmuş',
    emptyList: 'Bu filtrede henüz görüntülenecek bir öneri bulunmuyor.',
    cloudTitle: '☁ Bulut Senkronizasyonu (Farklı cihazlardan gelen önerileri bağla)',
    cloudDesc: 'Farklı telefon ve bilgisayarlardan yazılan önerilerin bu panele düşmesi için 1 dakikalık ücretsiz Google Apps Script bağlantınızı aşağıya kaydedebilirsiniz.',
    saveUrlBtn: 'Bağlantıyı Kaydet',
    copyCodeBtn: 'Kodu Kopyala',
  },
  journey: {
    number: '12',
    unit: 'şehir',
    title: 'Şimdiye kadarki yol',
    body: [
      'Turizme sahada başladım: Antalya\'da bir acentada, misafirleri havalimanında karşılayan transfer görevlisi ve kıyı boyunca günübirlik turlar yapan rehber olarak.',
      'Geliş salonlarıyla tekne güverteleri arasında şunu öğrendim: iyi bir gezi çoğunlukla insanlarla ilgilidir. Grubu okumak, günü zamanlamak, doğru durakta doğru hikâyeyi anlatmak.',
      'Şimdi Turizm Rehberliği\'nde üçüncü yılımdayım. Sahadaki deneyimi daha derin bir bilgiye dönüştürüyorum; aklımda iki yol var: akademi ve tur operatörlüğü.',
    ],
  },
  about: {
    title: 'Ben kimim',
    facts: [
      ['Üniversite', 'Gümüşhane Üniversitesi'],
      ['Bölüm', 'Turizm Rehberliği'],
      ['Sınıf', '3. sınıf'],
      ['Mezuniyet', '2028 (tahmini)'],
      ['Diller', 'Türkçe (ana dil), İngilizce (B1)'],
      ['Hedef', 'Akademi ya da tur operatörlüğü'],
    ],
    photoAlt: 'Mert · Adrasan, Suluada',
    stickers: ['Biniş kartı', 'Rehber', 'Antalya'],
  },
  manifesto: {
    label: 'Manifesto',
    text: [
      'Seyahat, yavaş öğrenilen bir bilgidir.',
      'Her kıyının, kalenin ve sokağın hikâyesini yaşamış biri vardır. Benim işim önce dinlemek, sonra bunu doğrulukla, sıcaklıkla ve doğru zamanlamayla aktarmak.',
      'İyi misafirperverlik görünmezdir. Misafir yalnızca her şeyin kolay geçtiğini hatırlar.',
    ],
  },
  circles: {
    title: 'Her tura getirdiğim üç şey',
    items: [
      { name: 'Misafirperverlik', text: 'Misafir havalimanından son durağa kadar kendini emin ellerde hisseder.', photo: 'cliffs-sea-2' },
      { name: 'Kültür', text: 'Tarih ve yerel yaşam, akılda kalacak şekilde anlatılır.', photo: 'yerebatan' },
      { name: 'Hikâye anlatımı', text: 'Tiyatro ve şiir bana bir kalabalığı tutmayı öğretti.', photo: 'mert-stage' },
    ],
  },
  skills: {
    title: 'Neler yapıyorum',
    lead: 'Rehberlikten fazlası. Turizmin tek bir kökü var: kendini hoş karşılanmış hissetmek isteyen insanlar.',
    tags: [
      'Tur rehberliği', 'Havalimanı transferi', 'Misafir ilişkileri', 'Grup koordinasyonu', 'Rota planlama',
      'Tekne ve günübirlik turlar', 'Kültürel miras', 'Topluluk önünde konuşma', 'Tiyatro', 'Şiir',
      'Sosyal sorumluluk', 'İngilizce (B1)',
    ],
    motto: 'Tek ihtiyacın merak.',
    ctaGallery: 'Galeriyi gez',
    ctaAbout: 'Hakkımda',
  },
  route: {
    label: 'Rota',
    title: '(04) durak',
    stops: [
      {
        when: 'Sezonluk',
        where: 'Seyahat acentası, Antalya',
        role: 'Transfer görevlisi ve gezi rehberi',
        points: [
          'Misafirleri havalimanında karşıladım, havalimanı–otel transferlerinde eşlik ettim.',
          'Adrasan ve Suluada dahil Antalya kıyısında günübirlik ve tekne turları yönettim.',
          'Grupları bilgilendirdim, programa uydurdum, rahat ettirdim.',
        ],
      },
      {
        when: '2024 – 2028',
        where: 'Gümüşhane Üniversitesi',
        role: 'Turizm Rehberliği lisans (3. sınıf)',
        points: [
          'Kültürel miras, sanat tarihi ve rehberlik teknikleri.',
          'Akademik bir yola ya da tur operatörlüğüne hazırlanıyorum.',
        ],
      },
      {
        when: 'Aralık 2026 · Devam ediyor',
        where: 'Gümüşhane · Topluluk',
        role: 'Sosyal sorumluluk projeleri',
        points: [
          'Gümüşhane\'de yalnız yaşayan büyüklere vefa ziyaretleri: ev temizliği, çay sohbeti ve kuşaklar arası dayanışma.',
          'Üniversiteli gönüllü gençlerle yerel toplum ve sosyal sorumluluk çalışmalarında aktif görev.',
        ],
      },
      {
        when: 'Devam ediyor',
        where: 'Sahne ve kâğıt',
        role: 'Tiyatro ve şiir',
        points: [
          'Sahnede oyunculuk ve şiir yazmak.',
          'Rehberin kullandığı zanaatin aynısı: dikkati tutmak ve hikâyeyi iyi anlatmak.',
        ],
      },
    ],
  },
  projects: {
    label: 'Rotalar & Araştırmalar',
    title: 'Örnek tur planları ve kültürel çalışmalar',
    lead: 'Tur operatörlüğü ile akademik araştırmayı buluşturan çalışmalarım: grup paket tur maliyet analizi, somut olmayan kültürel miras saha incelemesi ve müze araştırmaları.',
    readMore: 'Çalışma özetini incele',
    ethicsNotice: '© Mustafa Mert Atıcı — Bu bölümdeki sunum ve çalışmaların izinsiz paylaşılması ve kullanılması etik değildir.',
    items: [
      {
        badge: 'Tur Operasyonu · 40 PAX',
        meta: '7 Gün / 6 Gece · Brezilya & Arjantin',
        title: 'Güney Amerika Özel Grup Paket Tur Planlaması ve Maliyet Analizi',
        summary: 'Rio de Janeiro, Iguazú Şelaleleri ve Buenos Aires\'i kapsayan 40 kişilik tam pansiyon kültür ve gastronomi turunun uçtan uca operasyon kurgusu ve finansal analizi.',
        highlights: ['THY + 3 İç Hat Uçuşu', '5★ Oteller & 12 Öğün', '34 PAX Başa Baş Analizi'],
        docs: [
          { label: 'Sunumu Aç (PDF)', href: '/calismalar/guney-amerika-sunum.pdf' },
          { label: 'Detaylı Rapor (PDF)', href: '/calismalar/guney-amerika-rapor.pdf' },
        ],
        details: [
          'Rio de Janeiro, UNESCO mirası Iguazú Şelaleleri (Brezilya ve Arjantin yakaları) ve Buenos Aires\'i tek seyahatte birleştiren 7 Gün / 6 Gece üst segment bir paket tur kurgusudur.',
          'Güney Amerika\'daki binlerce kilometrelik kara mesafelerinde misafir yorgunluğunu önlemek için THY kıtalararası uçuşlarına ek olarak 3 bölgesel iç hat uçuşu (GRU–GIG, GIG–IGU, IGR–AEP), 46+1 VIP tur otobüsü ve çift kademeli rehberlik (Türkiye çıkışlı rehber + yerel lisanslı rehberler) planlanmıştır.',
        ],
        bullets: [
          'Konaklama & Gastronomi: 5★ oteller (Hilton Copacabana, Wish Resort Iguazú, NH City Buenos Aires) ve Churrascaria Palace, Tango Porteño Galası ve Cabaña Las Lilas dahil 12 öğün tam pansiyon menü.',
          'Maliyet Mühendisliği: Ulaştırma (%51,48), konaklama (%23,04), yeme-içme (%14,12), milli park girişleri ve rehberlik kalemlerinin 3065 Sayılı KDV Özel Matrah uygulamasına göre fiyatlandırılması.',
          'Kârlılık & Risk Kontrolü: Başa baş noktasının 34 katılımcı olarak tespiti, 40 PAX tam dolulukta %20 net acente kârı ve vize muafiyeti avantajı.',
        ],
      },
      {
        badge: 'Akademik Araştırma',
        meta: 'Karma Yöntem · SPSS & Nitel Görüşme',
        title: 'Turizm Rehberliği Öğrencileri Üzerinde Yapay Zekânın Etkileri',
        summary: 'Üretken yapay zekâ araçlarının turizm rehberliği eğitiminde yabancı dil pratiği, eleştirel düşünme ve çalışma alışkanlıklarına etkisini inceleyen araştırma tasarımı.',
        highlights: ['100–150 Öğrenci Anketi', 'Yarı Yapılandırılmış Görüşme', 'Etik & Eleştirel Düşünme'],
        docs: [
          { label: 'Araştırma Önerisi (PDF)', href: '/calismalar/yapay-zeka-arastirma.pdf' },
        ],
        details: [
          'Yapay zekânın zaman tasarrufu ve dil öğrenimine katkısı ile aşırı bağımlılık, bilgi doğrulama ve eleştirel düşünme risklerini öğrenci gözünden birlikte ele alan karma yöntem araştırma önerisidir.',
        ],
        bullets: [
          'Nicel Boyut: 100–150 Turizm Rehberliği öğrencisine uygulanacak 5\'li Likert ölçekli anketin SPSS üzerinden betimsel istatistikler, t-testi ve ANOVA ile analizi.',
          'Nitel Boyut: Farklı sınıflardan 8–10 öğrenciyle yapılacak yarı yapılandırılmış görüşmelerle rehberlik mesleğinin geleceğine dair içerik analizi.',
        ],
      },
      {
        badge: 'Saha İncelemesi · Miras',
        meta: 'Trabzon, Sürmene · Zanaat Araştırması',
        title: 'Somut Olmayan Kültürel Miras: Sürmene Bıçak Zanaatkârlığı',
        summary: 'Trabzon Sürmene\'de bıçak ustalarıyla yerinde yapılan görüşmelerle geleneksel çelik dövme aşamalarını ve usta-çırak aktarımının geleceğini belgeleyen saha çalışması.',
        highlights: ['Yerinde Usta Görüşmesi', '7 Aşamalı Üretim Süreci', 'Kültürel Sürdürülebilirlik'],
        docs: [
          { label: 'Sunumu Aç (PDF)', href: '/calismalar/surmene-bicak-sunum.pdf' },
        ],
        details: [
          'Trabzon Sürmene\'de Teknik Bıçakçılık ustası Hüseyin Kol ile gerçekleştirilen yerinde atölye ziyareti ve sözlü tarih/zanaat incelemesidir.',
        ],
        bullets: [
          'Çelik seçimi, ocakta ısıtma, örste dövme, taşlama, su verme/sertleştirme, kabza yapımı ve bilemeden oluşan 7 geleneksel yapım aşamasının belgelenmesi.',
          'Seri üretim karşısında azalan çırak yetişme sorununun tespiti ve yaşayan zanaat atölyelerinin kültür turlarında deneyim durağı olarak korunması önerisi.',
        ],
      },
      {
        badge: 'Müze İncelemesi',
        meta: 'Kayseri · Kent Belleği & Anlatı',
        title: 'Kent Belleği ve Müzecilik: Kayseri Milli Mücadele Müzesi',
        summary: 'Kayseri Lisesi\'nin cepheye gidip şehit düşen öğrencilerinin alınamayan diplomaları ve yerel direniş envanteri üzerinden müze anlatımı incelemesi.',
        highlights: ['Arşiv & Savunma Envanteri', 'Kayseri Lisesi Hikâyesi', 'Ziyaretçi Farkındalığı'],
        docs: [
          { label: 'Müze İncelemesi (PDF)', href: '/calismalar/kayseri-milli-mucadele-muzesi.pdf' },
        ],
        details: [
          'Tarihi binasında hizmet veren Kayseri Milli Mücadele Müzesi\'nin koleksiyon yapısını, kişisel eşyaları ve ziyaretçide uyandırdığı tarihsel empatiyi inceleyen saha çalışmasıdır.',
        ],
        bullets: [
          'Kurtuluş Savaşı\'nda cepheye giderek şehit düşen Kayseri Lisesi son sınıf öğrencilerinin sahiplerine verilemeyen diplomalarının hikâye anlatıcılığı açısından analizi.',
          'Yerel müzelerdeki düşük ziyaretçi yoğunluğuna dikkat çekerek tur rehberlerinin kent belleğini canlı tutmadaki köprü rolünün değerlendirilmesi.',
        ],
      },
    ],
  },
  testimonials: {
    label: 'Misafir & Saha Notları',
    title: 'Turdan geriye akılda kalanlar',
    lead: 'Günübirlik kıyı turları, acenta operasyonları ve proje sunumlarından değerlendirmeler.',
    items: [
      {
        quote: 'Sabah otelden alınışımızdan Suluada dönüşüne kadar tüm tekneyi hem dakik hem çok keyifli yönetti. Koyları sadece isim olarak geçmedi; anlattığı hikâyelerle herkesi gerçekten içine çekti.',
        author: 'Günübirlik Tur Misafiri',
        context: 'Adrasan & Suluada Tekne Turu · Antalya',
      },
      {
        quote: 'Yaz sezonunun yoğun havalimanı transferlerinde ve kalabalık gruplarda soğukkanlı kalmak çok önemlidir. Mert grubu hızlı okur, ufak aksaklıkları misafire hissettirmeden çözer ve iletişimi her zaman sıcaktır.',
        author: 'Operasyon Koordinasyonu',
        context: 'Seyahat Acentası Saha Ekibi · Antalya',
      },
      {
        quote: 'Tiyatro ve şiir geçmişi sunumlarına doğrudan yansıyor. Bir tur planını veya müze incelemesini anlatırken hem maliyet/operasyon detayına hâkim hem de dinleyicinin dikkatini son dakikaya kadar tutabiliyor.',
        author: 'Akademik Sunum Değerlendirmesi',
        context: 'Turizm Rehberliği · Proje & Seminer Çalışmaları',
      },
    ],
  },
  showcase: {
    label: 'Sahadan kareler',
    title: 'Saray avlularından vadilere',
    lead: 'Türkiye rotalarımdan seçkiler: müze salonları, Anadolu vadileri, bal mumu sergileri ve tarihi duraklar.',
    cta: 'Tüm galeriyi gör',
    fixedItem: {
      key: 'balmumu-ataturk',
      tag: 'Ankara · I. TBMM',
      caption: 'Mustafa Kemal Atatürk bal mumu heykeli',
    },
    initialItems: [
      { key: 'topkapi-bogaz-manzara', tag: 'İstanbul', caption: 'Topkapı Sarayı\'ndan Boğaz manzarası' },
      { key: 'kapadokya-guvercinlik', tag: 'Nevşehir', caption: 'Güvercinlik Vadisi, Uçhisar' },
      { key: 'yerebatan', tag: 'İstanbul', caption: 'Yerebatan Sarnıcı sütunları' },
      { key: 'amasya-kral-mezarlari', tag: 'Amasya', caption: 'Sisler içinde Kral Kaya Mezarları' },
      { key: 'erzurum-cifte-minareli', tag: 'Erzurum', caption: 'Çifte Minareli Medrese taç kapısı' },
    ],
  },
  offclock: {
    label: 'Mesai dışında',
    quote: 'Sahnede, tekne güvertesinde ya da bir müze salonunda iş aynıdır: insanlara hikâyeyi hissettirmek.',
    by: 'Mert',
  },
  places: {
    label: 'Yerler',
    title: 'Haritamdaki şehirler',
    hint: 'O durakta gezilen yerlerin fotoğraflarını görmek için bir şehre tıkla.',
    next: 'Rotanın devamı: dünya.',
  },
  footer: {
    cta1: 'Birlikte çalışalım',
    cta2: 'CV indir',
    lead: 'Bir tur, staj ya da proje mi planlıyorsun? Konuşalım.',
    back: 'Başa dön',
    index: 'Site haritası',
    rights: 'Mustafa Mert Atıcı. Tüm hakları saklıdır.',
  },
  gallery: {
    title: 'Galeri',
    lead: 'Saraylar, müze koleksiyonları, Kapadokya vadileri, bal mumu heykelleri ve Akdeniz kıyılarından kareler.',
    clearCity: 'Tüm şehirleri göster',
    filters: {
      all: 'Tümü',
      museum: 'Müzeler & Tarih',
      landscape: 'Manzara & Vadiler',
      wax: 'Bal Mumu & Sergiler',
      coast: 'Kıyı & Koylar',
    },
  },
  aboutPage: {
    title: 'Hakkımda',
    body: [
      'Ben Mustafa Mert Atıcı. Gümüşhane Üniversitesi Turizm Rehberliği bölümünde üçüncü sınıf öğrencisiyim, 2028\'de mezun olmayı planlıyorum.',
      'İlk gerçek sınıfım Antalya kıyısıydı. Bir seyahat acentasında transfer görevlisi ve gezi rehberi olarak misafirleri havalimanında karşıladım, otellerine götürdüm; Adrasan ve Suluada gibi yerlere günübirlik ve tekne turları yaptım.',
      'Turizm dışında tiyatroda oynuyor, şiir yazıyor ve sosyal sorumluluk projelerinde yer alıyorum. Hepsi aynı beceriyi besliyor: bir hikâyeyi insanların aklında kalacak şekilde anlatmak.',
      'Sıradaki hedefim derinleşmek: ya turizm alanında akademik çalışma ya da tur operatörü olarak geziler kurmak.',
    ],
  },
};

export const content = { en, tr };
export type Content = typeof en;

export type GalleryCat = 'museum' | 'landscape' | 'wax' | 'coast';

export interface GalleryItem {
  key: string;
  cat: GalleryCat;
  city: CityName;
  featured?: boolean;
  en: string;
  tr: string;
}

// 136 unique, non-repeating place, museum, monument, wax & landscape photos (no personal portraits).
// Ordered in curated interleaved chapters so scrolling feels varied across regions.
export const galleryItems: GalleryItem[] = [
  // Highlight opening spread across regions
  { key: 'topkapi-bogaz-manzara', cat: 'landscape', city: 'İstanbul', featured: true, en: 'Bosphorus view from Topkapı Palace, İstanbul', tr: 'Topkapı Sarayı terasından Boğaz manzarası, İstanbul' },
  { key: 'kapadokya-guvercinlik', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Pigeon Valley (Güvercinlik Vadisi), Nevşehir', tr: 'Güvercinlik Vadisi, Nevşehir' },
  { key: 'yerebatan', cat: 'museum', city: 'İstanbul', featured: true, en: 'Basilica Cistern reflections, İstanbul', tr: 'Yerebatan Sarnıcı sütun yansımaları, İstanbul' },
  { key: 'amasya-kral-mezarlari', cat: 'museum', city: 'Amasya', featured: true, en: 'Pontic King Rock Tombs in the mist, Amasya', tr: 'Sisler içinde Kral Kaya Mezarları ve Yalıboyu, Amasya' },
  { key: 'erzurum-cifte-minareli', cat: 'museum', city: 'Erzurum', featured: true, en: 'Twin Minaret Madrasa carved stone portal, Erzurum', tr: 'Çifte Minareli Medrese taş işlemeli taç kapısı, Erzurum' },
  { key: 'balmumu-ataturk', cat: 'wax', city: 'Ankara', en: 'Mustafa Kemal Atatürk in front of the First Parliament', tr: 'Birinci TBMM önünde Mustafa Kemal Atatürk bal mumu heykeli' },
  { key: 'ankara-anitkabir', cat: 'museum', city: 'Ankara', featured: true, en: 'Anıtkabir Mausoleum, Ankara', tr: 'Anıtkabir Mozolesi, Ankara' },
  { key: 'rize-zilkale', cat: 'landscape', city: 'Rize', featured: true, en: 'Medieval Zilkale Castle in Fırtına Valley, Rize', tr: 'Fırtına Vadisi\'nde tarihi Zilkale, Çamlıhemşin / Rize' },
  { key: 'kayseri-erciyes-yilki', cat: 'landscape', city: 'Kayseri', featured: true, en: 'Wild horses beneath Mount Erciyes, Kayseri', tr: 'Erciyes Dağı eteklerinde yılkı atları, Kayseri' },
  { key: 'gaziantep-zeugma', cat: 'museum', city: 'Gaziantep', featured: true, en: 'Gypsy Girl Mosaic, Zeugma Mosaic Museum, Gaziantep', tr: 'Çingene Kızı Mozaiği · Zeugma Mozaik Müzesi, Gaziantep' },
  { key: 'aydin-afrodisias', cat: 'museum', city: 'Aydın', featured: true, en: 'Temple of Aphrodite at Aphrodisias (UNESCO), Aydın', tr: 'Afrodisias Antik Kenti Afrodit Tapınağı (UNESCO), Aydın' },
  { key: 'gumushane-karaca-magara', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Dripstone formations of Karaca Cave, Torul / Gümüşhane', tr: 'Karaca Mağarası sarkıt ve dikitleri, Torul / Gümüşhane' },
  { key: 'kapadokya-pasabag', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Paşabağ Fairy Chimneys, Cappadocia', tr: 'Paşabağ Peribacaları, Kapadokya' },
  { key: 'antalya-kayaliklar', cat: 'landscape', city: 'Antalya', featured: true, en: 'Sea cave & limestone cliffs, Antalya', tr: 'Deniz mağarası ve dik falezler, Antalya' },
  { key: 'amasya-panorama', cat: 'landscape', city: 'Amasya', featured: true, en: 'Yeşilırmak valley panorama from Harşena Castle, Amasya', tr: 'Harşena Kalesi\'nden Yeşilırmak ve şehir panoraması, Amasya' },
  { key: 'ayasofya-ic', cat: 'museum', city: 'İstanbul', featured: true, en: 'Hagia Sophia marble urn & chandeliers, İstanbul', tr: 'Ayasofya mermer küp ve avizeler, İstanbul' },
  { key: 'trabzon-sumela', cat: 'museum', city: 'Trabzon', featured: true, en: 'Frescoed rock church of Sümela Monastery, Trabzon', tr: 'Sümela Manastırı freskli kaya kilisesi, Maçka / Trabzon' },
  { key: 'trabzon-uzungol', cat: 'landscape', city: 'Trabzon', featured: true, en: 'Uzungöl lake & snow-dusted valley reflections, Trabzon', tr: 'Uzungöl ve karlı dağ yansımaları, Çaykara / Trabzon' },
  { key: 'gumushane-zigana-orman', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Mountain waterfall stream through pine forests, Gümüşhane', tr: 'Çam ormanları ve dağ şelalesi yatağı, Gümüşhane' },
  { key: 'gumushane-sehir-sis', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Gümüşhane valley beneath morning mist', tr: 'Sisler altında Gümüşhane vadisi ve şehir panoraması' },
  { key: 'erzurum-yakutiye', cat: 'museum', city: 'Erzurum', featured: true, en: 'Yakutiye Madrasa tiled minaret, Erzurum', tr: 'Yakutiye Medresesi çinili minaresi, Erzurum' },
  { key: 'kapadokya-goreme', cat: 'museum', city: 'Nevşehir', featured: true, en: 'Göreme Open-Air Museum rock churches, Nevşehir', tr: 'Göreme Açık Hava Müzesi kaya kiliseleri, Nevşehir' },

  // Nevşehir & Cappadocia chapter
  { key: 'nevsehir-balonlar', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Sunrise hot-air balloons over Uçhisar Castle, Cappadocia', tr: 'Uçhisar Kalesi semalarında gün doğumu sıcak hava balonları, Kapadokya' },
  { key: 'kapadokya-uchisar', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Uçhisar trail & valley panorama, Nevşehir', tr: 'Uçhisar yürüyüş yolu ve vadi manzarası, Nevşehir' },
  { key: 'kapadokya-kaymakli', cat: 'museum', city: 'Nevşehir', featured: true, en: 'Kaymaklı Underground City rock passages, Nevşehir', tr: 'Kaymaklı Yeraltı Şehri kaya koridorları, Nevşehir' },
  { key: 'nevsehir-derinkuyu', cat: 'museum', city: 'Nevşehir', en: 'Carved subterranean chambers of Derinkuyu Underground City, Nevşehir', tr: 'Derinkuyu Yeraltı Şehri kaya oyma yaşam galerileri, Nevşehir' },
  { key: 'nevsehir-zelve', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Zelve Open-Air Museum monastic valley, Avanos / Nevşehir', tr: 'Zelve Açık Hava Müzesi peribacalı manastır vadisi, Avanos / Nevşehir' },
  { key: 'nevsehir-cavusin', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Aerial panorama of Çavuşin Village & Cappadocia valleys, Nevşehir', tr: 'Çavuşin Köyü ve Kapadokya vadileri kuşbakışı görünümü, Nevşehir' },
  { key: 'kapadokya-nazar-agaci', cat: 'landscape', city: 'Nevşehir', en: 'Evil-eye tree at Pigeon Valley, Nevşehir', tr: 'Güvercinlik Vadisi nazar boncuklu ağaç, Nevşehir' },
  { key: 'nevsehir-goreme-vadi', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Göreme valley & fairy chimneys panorama, Nevşehir', tr: 'Göreme vadisi ve peribacaları panoraması, Nevşehir' },
  { key: 'nevsehir-ortahisar', cat: 'landscape', city: 'Nevşehir', en: 'Ortahisar rock castle viewpoint, Cappadocia / Nevşehir', tr: 'Ortahisar Kalesi seyir noktası, Kapadokya / Nevşehir' },
  { key: 'nevsehir-uchisar-vadi', cat: 'landscape', city: 'Nevşehir', en: 'Hiking trail toward Uçhisar fairy chimneys, Nevşehir', tr: 'Uçhisar vadisi yürüyüş patikası ve peribacaları, Nevşehir' },
  { key: 'nevsehir-avanos', cat: 'landscape', city: 'Nevşehir', en: 'Historic Avanos stone townscape along the Kızılırmak, Nevşehir', tr: 'Kızılırmak kıyısında tarihi Avanos taş evleri panoraması, Nevşehir' },
  { key: 'nevsehir-kalesi-panorama', cat: 'landscape', city: 'Nevşehir', en: 'Nevşehir city & plateau panorama from Nevşehir Castle', tr: 'Nevşehir Kalesi\'nden şehir ve plato panoraması' },

  // Rize, Kaçkar Mountains & Fırtına Valley chapter
  { key: 'rize-pokut-yaylasi', cat: 'landscape', city: 'Rize', featured: true, en: 'Pokut Highland wooden chalets above a sea of clouds, Rize', tr: 'Bulut denizi üzerinde Pokut Yaylası ahşap evleri, Çamlıhemşin / Rize' },
  { key: 'rize-ayder-yaylasi', cat: 'landscape', city: 'Rize', en: 'Ayder Highland & Kaçkar slopes, Çamlıhemşin / Rize', tr: 'Ayder Yaylası ve Kaçkar yamaçları, Çamlıhemşin / Rize' },
  { key: 'rize-anzer-yaylasi', cat: 'landscape', city: 'Rize', featured: true, en: 'Alpine wildflowers of Anzer Highland, İkizdere / Rize', tr: 'Anzer Yaylası çiçekli yamaçları ve yüksek zirveler, İkizdere / Rize' },
  { key: 'rize-firtina-deresi', cat: 'landscape', city: 'Rize', featured: true, en: 'Ottoman stone arch bridge over Fırtına River, Çamlıhemşin / Rize', tr: 'Fırtına Deresi üzerinde tarihi kemer taş köprü, Çamlıhemşin / Rize' },
  { key: 'rize-mikron-koprusu', cat: 'landscape', city: 'Rize', featured: true, en: 'Historic Mikron stone arch bridge in Fırtına Valley, Rize', tr: 'Fırtına Vadisi\'nde tarihi Mikron Taş Köprüsü, Çamlıhemşin / Rize' },
  { key: 'rize-senyuva-koprusu', cat: 'landscape', city: 'Rize', en: 'Rushing waters of Fırtına River & Şenyuva Valley bridge, Rize', tr: 'Coşkun Fırtına Deresi ve tarihi Şenyuva Vadisi köprüsü, Rize' },
  { key: 'rize-palovit-selalesi', cat: 'landscape', city: 'Rize', featured: true, en: 'Palovit Waterfall in Kaçkar Mountains National Park, Rize', tr: 'Kaçkar Dağları Milli Parkı\'nda Palovit Şelalesi, Çamlıhemşin / Rize' },
  { key: 'rize-agaran-selalesi', cat: 'landscape', city: 'Rize', en: 'Cascading Ağaran Waterfall in Çayeli, Rize', tr: 'Çayeli\'nde yemyeşil yamaçlardan dökülen Ağaran Şelalesi, Rize' },
  { key: 'rize-pazar-kiz-kalesi', cat: 'coast', city: 'Rize', featured: true, en: 'Medieval Kız Kalesi islet fortress on the Black Sea coast, Pazar / Rize', tr: 'Karadeniz kıyısında kayalık ada üzerinde tarihi Kız Kalesi, Pazar / Rize' },
  { key: 'rize-kackar-milli-park', cat: 'landscape', city: 'Rize', en: 'Snow-covered ridges of Kaçkar Mountains National Park, Rize', tr: 'Karlarla kaplı Kaçkar Dağları Milli Parkı zirveleri, Rize' },
  { key: 'rize-kalesi', cat: 'museum', city: 'Rize', en: 'Stone ramparts & arched gate of historic Rize Castle', tr: 'Tarihi Rize Kalesi taş surları ve kemerli giriş kapısı' },
  { key: 'rize-cay-bahcesi', cat: 'landscape', city: 'Rize', en: 'Steep terraced tea gardens & traditional cableway in Çayeli, Rize', tr: 'Dik yamaçlı geleneksel Rize çay bahçesi terasları, Çayeli / Rize' },

  // Gümüşhane mountains, glacial lakes & heritage chapter
  { key: 'gumushane-tomara-selale', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Tomara Waterfall Nature Park, Şiran / Gümüşhane', tr: 'Tomara Şelalesi Tabiat Parkı, Şiran / Gümüşhane' },
  { key: 'gumushane-limni-golu', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Limni Crater Lake Nature Park among pine forests, Torul / Gümüşhane', tr: 'Çam ormanları arasında Limni Gölü Tabiat Parkı, Torul / Gümüşhane' },
  { key: 'gumushane-artabel-golleri', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Glacial lakes of Artabel Lakes Nature Park, Torul / Gümüşhane', tr: 'Artabel Gölleri Tabiat Parkı yüksek rakımlı buzul gölleri, Gümüşhane' },
  { key: 'gumushane-artabel-selalesi', cat: 'landscape', city: 'Gümüşhane', en: 'Alpine stream & waterfall in Artabel Nature Park, Gümüşhane', tr: 'Artabel Gölleri Tabiat Parkı dağ şelalesi, Gümüşhane' },
  { key: 'gumushane-canca-kalesi', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Craggy rock citadel of medieval Canca Castle, Gümüşhane', tr: 'Sarp kayalıklar üzerinde tarihi Canca Kalesi, Gümüşhane' },
  { key: 'gumushane-zigana-gecidi', cat: 'landscape', city: 'Gümüşhane', en: 'Historic Silk Road mountain corridor at Zigana Pass, Gümüşhane', tr: 'Tarihi İpek Yolu güzergâhında Zigana Geçidi ve dağları, Gümüşhane' },
  { key: 'gumushane-imera-vadisi', cat: 'landscape', city: 'Gümüşhane', en: 'Highland ridges & İmera valley panorama, Olucak / Gümüşhane', tr: 'Yüksek dağ sırtları ve tarihi İmera vadisi panoraması, Gümüşhane' },
  { key: 'gumushane-harsit-kanyonu', cat: 'landscape', city: 'Gümüşhane', en: 'Deep mountain gorges of Cebeli & Harşit Valley, Torul / Gümüşhane', tr: 'Cebeli ve Harşit Vadisi derin dağ kanyonları, Torul / Gümüşhane' },
  { key: 'gumushane-yayla-sirtlari', cat: 'landscape', city: 'Gümüşhane', en: 'Autumn highland pastures of Gümüşhane plateau', tr: 'Gümüşhane yüksek yayla sırtları ve sonbahar doğası' },
  { key: 'gumushane-satala-afrodit', cat: 'museum', city: 'Gümüşhane', en: 'Hellenistic bronze head of Aphrodite found at Satala (Sadak, Kelkit)', tr: 'Satala Antik Kenti (Sadak / Kelkit) kökenli bronz Afrodit büstü mirası, Gümüşhane' },

  // Kayseri Seljuk heritage, Mount Erciyes & National Struggle Museum chapter
  { key: 'kayseri-kapuzbasi', cat: 'landscape', city: 'Kayseri', featured: true, en: 'Cliff-fed cascades of Kapuzbaşı Waterfalls, Yahyalı / Kayseri', tr: 'Kayalık yamaçtan fışkıran Kapuzbaşı Şelaleleri, Yahyalı / Kayseri' },
  { key: 'kayseri-sultan-sazligi', cat: 'landscape', city: 'Kayseri', featured: true, en: 'Wooden boardwalk across Sultan Marshes National Park, Kayseri', tr: 'Sultan Sazlığı Milli Parkı sazlıkları ve ahşap yürüyüş yolu, Kayseri' },
  { key: 'kayseri-erciyes-gece', cat: 'landscape', city: 'Kayseri', featured: true, en: 'Mount Erciyes summit beneath a starry night sky, Kayseri', tr: 'Yıldızlı gece göğü altında Erciyes Dağı zirvesi, Kayseri' },
  { key: 'kayseri-hunat-hatun', cat: 'museum', city: 'Kayseri', featured: true, en: 'Seljuk Hunat Hatun Mosque & Tomb Complex, Kayseri', tr: 'Selçuklu mirası Hunat Hatun Külliyesi, Kayseri' },
  { key: 'kayseri-doner-kumbet', cat: 'museum', city: 'Kayseri', featured: true, en: '13th-century Seljuk Döner Kümbet (Revolving Tomb), Kayseri', tr: '13. yüzyıl Selçuklu taş işçiliğiyle Döner Kümbet, Kayseri' },
  { key: 'kayseri-soganli-vadisi', cat: 'landscape', city: 'Kayseri', featured: true, en: 'Rock-cut churches & fairy chimneys of Soğanlı Valley, Yeşilhisar / Kayseri', tr: 'Soğanlı Vadisi kaya kiliseleri ve peribacaları, Yeşilhisar / Kayseri' },
  { key: 'kayseri-kalesi', cat: 'museum', city: 'Kayseri', en: 'Historic black-basalt ramparts of Kayseri Castle', tr: 'Tarihi Kayseri Kalesi burç ve surları, Kayseri' },
  { key: 'kayseri-saat-kulesi', cat: 'museum', city: 'Kayseri', en: 'Ottoman-era Kayseri Clock Tower on Republic Square', tr: 'Cumhuriyet Meydanı\'nda tarihi Kayseri Saat Kulesi' },
  { key: 'kayseri-ulu-camii', cat: 'museum', city: 'Kayseri', en: '12th-century Danishmendid Grand Mosque (Cami-i Kebir), Kayseri', tr: '12. yüzyıl Danişmendliler mirası Cami-i Kebir (Kayseri Ulu Camii)' },
  { key: 'kayseri-kapalicarsi', cat: 'museum', city: 'Kayseri', en: 'Arcaded stone courtyard of historic Kayseri Bazaar & Vezirhan', tr: 'Tarihi Kayseri Kapalıçarşısı ve Vezirhanı taş kemerli avlusu' },
  { key: 'kayseri-kultepe-kanis', cat: 'landscape', city: 'Kayseri', en: 'Assyrian trading colony mound of Kültepe Kaniş-Karum & Erciyes skyline', tr: 'Asur ticaret kolonileri merkezi Kültepe Kaniş-Karum Höyüğü, Kayseri' },
  { key: 'kayseri-milli-mucadele', cat: 'museum', city: 'Kayseri', featured: true, en: 'Historic stone building of Kayseri High School National Struggle Museum', tr: 'Tarihi Kayseri Lisesi Milli Mücadele Müzesi taş binası, Kayseri' },
  { key: 'kayseri-tas-mektep', cat: 'museum', city: 'Kayseri', en: 'Fallen senior students memorial hall at Kayseri National Struggle Museum', tr: 'Kayseri Milli Mücadele Müzesi Taş Mektep Şehit Öğrenciler Salonu' },
  { key: 'kayseri-kurtulus-vitrini', cat: 'museum', city: 'Kayseri', en: 'War of Independence weaponry showcase, Kayseri National Struggle Museum', tr: 'Kayseri Milli Mücadele Müzesi Kurtuluş Savaşı koleksiyonu vitrini' },

  // Ankara Republic heritage, museums & historic districts chapter
  { key: 'ankara-kalesi', cat: 'landscape', city: 'Ankara', featured: true, en: 'Historic Ankara Citadel & hillside ramparts', tr: 'Tarihi Ankara Kalesi ve surları, Ankara' },
  { key: 'ankara-kurtulus-muzesi', cat: 'museum', city: 'Ankara', featured: true, en: 'First Grand National Assembly (War of Independence Museum), Ulus / Ankara', tr: 'I. TBMM Kurtuluş Savaşı Müzesi tarihi binası, Ulus / Ankara' },
  { key: 'ankara-cumhuriyet-muzesi', cat: 'museum', city: 'Ankara', featured: true, en: 'Second Grand National Assembly (Republic Museum), Ulus / Ankara', tr: 'II. TBMM Cumhuriyet Müzesi tarihi binası, Ulus / Ankara' },
  { key: 'ankara-etnografya', cat: 'museum', city: 'Ankara', featured: true, en: 'Ethnography Museum of Ankara & equestrian Atatürk monument', tr: 'Ankara Etnografya Müzesi ve Atlı Atatürk Anıtı' },
  { key: 'ankara-resim-heykel', cat: 'museum', city: 'Ankara', en: 'First National Architectural Style facade of Ankara Painting & Sculpture Museum', tr: 'Birinci Ulusal Mimarlık dönemi eseri Ankara Devlet Resim ve Heykel Müzesi' },
  { key: 'ankara-rahmi-koc', cat: 'museum', city: 'Ankara', en: '16th-century Ottoman Çengelhan housing Rahmi M. Koç Museum, Ankara', tr: 'Tarihi Çengelhan Rahmi M. Koç Müzesi giriş avlusu, Altındağ / Ankara' },
  { key: 'ankara-augustus-tapinagi', cat: 'museum', city: 'Ankara', en: 'Roman Temple of Augustus (Monumentum Ancyranum) in Ulus, Ankara', tr: 'Ulus\'ta Roma dönemi Augustus Tapınağı kalıntıları, Ankara' },
  { key: 'ankara-haci-bayram', cat: 'museum', city: 'Ankara', en: '15th-century Hacı Bayram-ı Veli Mosque & plaza, Ulus / Ankara', tr: 'Hacı Bayram-ı Veli Camii ve tarihi meydanı, Ulus / Ankara' },
  { key: 'ankara-hamamonu', cat: 'landscape', city: 'Ankara', featured: true, en: 'Restored late-Ottoman timber-framed houses of Hamamönü, Ankara', tr: 'Restore edilmiş tarihi Hamamönü konakları ve sokak dokusu, Ankara' },
  { key: 'ankara-beypazari', cat: 'landscape', city: 'Ankara', featured: true, en: 'Ottoman hillside mansions of Beypazarı from Hıdırlık Hill, Ankara', tr: 'Hıdırlık Tepesi\'nden tarihi Beypazarı konakları panoraması, Ankara' },
  { key: 'ankara-kocatepe-camii', cat: 'museum', city: 'Ankara', en: 'Marble portico & calligraphic medallions of Kocatepe Mosque, Ankara', tr: 'Kocatepe Camii mermer revakları ve hat madalyonları, Ankara' },
  { key: 'ankara-eymir-golu', cat: 'landscape', city: 'Ankara', en: 'Wooded hills & calm waters of Lake Eymir, Gölbaşı / Ankara', tr: 'Eymir Gölü ve çevresindeki ağaçlıklı yürüyüş tepeleri, Ankara' },
  { key: 'ankara-genclik-parki', cat: 'landscape', city: 'Ankara', en: 'Fountain lagoon & arched footbridge at Gençlik Park, Ankara', tr: 'Cumhuriyet dönemi simge parklarından Gençlik Parkı havuzu ve köprüsü, Ankara' },
  { key: 'ankara-atakule', cat: 'landscape', city: 'Ankara', en: 'Atakule observation tower illuminated at dusk, Çankaya / Ankara', tr: 'Gün batımında Ankara\'nın simge kulesi Atakule, Çankaya / Ankara' },

  // Aydın ancient Ionian & Carian cities & Aegean coast chapter
  { key: 'aydin-didyma-apollon', cat: 'museum', city: 'Aydın', featured: true, en: 'Monumental Ionic columns of the Temple of Apollo at Didyma, Aydın', tr: 'Didyma Apollon Tapınağı anıtsal İyon sütunları, Didim / Aydın' },
  { key: 'aydin-guvercinada', cat: 'coast', city: 'Aydın', featured: true, en: 'Güvercinada Castle & marina at sunset, Kuşadası / Aydın', tr: 'Kuşadası Güvercinada Kalesi ve marina gün batımı, Aydın' },
  { key: 'aydin-dilek-milli-park', cat: 'coast', city: 'Aydın', featured: true, en: 'Pine-framed Aegean coves of Dilek Peninsula National Park, Kuşadası / Aydın', tr: 'Dilek Yarımadası Büyük Menderes Deltası Milli Parkı turkuaz koyları, Aydın' },
  { key: 'aydin-milet-liman', cat: 'museum', city: 'Aydın', featured: true, en: 'Sacred Way colonnade reflected in water at ancient Miletus, Aydın', tr: 'Milet Antik Kenti Tören Yolu sütunları ve su yansımaları, Didim / Aydın' },
  { key: 'aydin-priene-athena', cat: 'museum', city: 'Aydın', en: 'Sanctuary terrace of the Temple of Athena Polias at Priene, Söke / Aydın', tr: 'Samsun Dağı yamacında Priene Antik Kenti Athena Tapınağı terası, Aydın' },
  { key: 'aydin-nysa-antik', cat: 'museum', city: 'Aydın', featured: true, en: 'Roman Bouleuterion (Council House) at Nysa on the Maeander, Sultanhisar / Aydın', tr: 'Nysa Antik Kenti Roma dönemi Bouleuterion (Yaşlılar Meclisi), Sultanhisar / Aydın' },
  { key: 'aydin-afrodisias-stadyum', cat: 'museum', city: 'Aydın', en: 'Ancient stadium of Aphrodisias & Mount Babadağ horizon, Karacasu / Aydın', tr: 'Afrodisias Antik Kenti antik stadyumu ve Babadağ ufku, Karacasu / Aydın' },
  { key: 'aydin-tralleis', cat: 'museum', city: 'Aydın', en: 'Roman gymnasium arches ("Üç Gözler") at ancient Tralleis, Aydın', tr: 'Tralleis Antik Kenti Roma gymnasion kemerleri ("Üç Gözler"), Aydın' },
  { key: 'aydin-alinda-antik', cat: 'museum', city: 'Aydın', en: 'Hellenistic market stoa & aqueduct of ancient Alinda, Karpuzlu / Aydın', tr: 'Alinda Antik Kenti Helenistik çarşı yapısı ve su kemeri, Karpuzlu / Aydın' },
  { key: 'aydin-okuz-mehmet-pasa', cat: 'museum', city: 'Aydın', en: '17th-century Ottoman Öküz Mehmed Pasha Caravanserai, Kuşadası / Aydın', tr: '17. yüzyıl Osmanlı mirası Öküz Mehmet Paşa Kervansarayı, Kuşadası / Aydın' },
  { key: 'aydin-kusadasi-kervansaray', cat: 'museum', city: 'Aydın', en: 'Marble fountain courtyard inside Kuşadası historic caravanserai, Aydın', tr: 'Kuşadası tarihi kervansaray avlusunda mermer şadırvan, Aydın' },
  { key: 'aydin-bafa-golu', cat: 'coast', city: 'Aydın', en: 'Wooden fishing boats on serene Lake Bafa Nature Park, Söke / Aydın', tr: 'Bafa Gölü Tabiat Parkı kıyısında ahşap balıkçı tekneleri, Söke / Aydın' },

  // Gaziantep Zeugma, Euphrates & Southeastern heritage chapter
  { key: 'gaziantep-kalesi', cat: 'museum', city: 'Gaziantep', featured: true, en: 'Historic hilltop citadel of Gaziantep Castle', tr: 'Tarihi Gaziantep Kalesi, Gaziantep' },
  { key: 'gaziantep-rumkale', cat: 'landscape', city: 'Gaziantep', featured: true, en: 'Historic Rumkale fortress on the Euphrates, Gaziantep', tr: 'Fırat Nehri kıyısında tarihi Rumkale, Gaziantep' },
  { key: 'gaziantep-zeugma-sutunlar', cat: 'museum', city: 'Gaziantep', featured: true, en: 'Roman villa peristyle columns & floor mosaics at Zeugma Mosaic Museum, Gaziantep', tr: 'Zeugma Mozaik Müzesi Roma villası sütunları ve taban mozaikleri, Gaziantep' },
  { key: 'gaziantep-zeugma-yerleske', cat: 'museum', city: 'Gaziantep', en: 'Modern exhibition wings of Zeugma Mosaic Museum complex, Gaziantep', tr: 'Dünyanın en büyük mozaik müzelerinden Zeugma Mozaik Müzesi yerleşkesi, Gaziantep' },
  { key: 'gaziantep-yesemek', cat: 'museum', city: 'Gaziantep', featured: true, en: 'Late-Hittite basalt sphinx & lion quarry at Yesemek Open-Air Museum, Gaziantep', tr: 'Hitit dönemi Yesemek Açık Hava Müzesi ve Bazalt Heykel Atölyesi, İslahiye / Gaziantep' },
  { key: 'gaziantep-kurtulus-camii', cat: 'museum', city: 'Gaziantep', featured: true, en: 'Banded black-and-white stone masonry of historic Kurtuluş Mosque, Gaziantep', tr: 'Siyah-beyaz kesme taş işçiliğiyle tarihi Kurtuluş Camii, Gaziantep' },
  { key: 'gaziantep-sirvani-camii', cat: 'museum', city: 'Gaziantep', en: 'Two-balcony minaret & stone courtyard of historic Şirvani Mosque, Gaziantep', tr: 'İki şerefeli minaresi ve kesme taş avlusuyla tarihi Şirvani Camii, Gaziantep' },
  { key: 'gaziantep-tarihi-siluet', cat: 'landscape', city: 'Gaziantep', en: 'Sunburst sky over Gaziantep\'s historic stone inns & minarets', tr: 'Gün ışığı altında tarihi Gaziantep taş hanları ve minare silüeti' },
  { key: 'gaziantep-arkeoloji-muzesi', cat: 'museum', city: 'Gaziantep', en: 'Roman & Commagene sculpture gallery at Gaziantep Archaeology Museum', tr: 'Gaziantep Arkeoloji Müzesi Roma ve Kommagene dönemi heykel galerisi' },
  { key: 'gaziantep-mutfak-muzesi', cat: 'wax', city: 'Gaziantep', en: 'Traditional hearth & hospitality diorama at Emine Göğüş Culinary Museum, Gaziantep', tr: 'Emine Göğüş Gaziantep Mutfak Müzesi geleneksel kahve ve sofra canlandırması' },
  { key: 'gaziantep-duluk-muhurler', cat: 'museum', city: 'Gaziantep', en: 'Roman clay bullae (seal impressions) unearthed at ancient Doliche (Dülük), Gaziantep', tr: 'Dülük (Doliche) Antik Kenti kazılarında bulunan Roma dönemi mühür baskıları, Gaziantep' },
  { key: 'gaziantep-hayvanat-bahcesi', cat: 'landscape', city: 'Gaziantep', en: 'Entrance plaza of Gaziantep Wildlife Park & Botanical Reserve', tr: 'Türkiye\'nin en büyük doğal yaşam parklarından Gaziantep Hayvanat Bahçesi girişi' },

  // Trabzon & Black Sea / Zigana heritage chapter
  { key: 'trabzon-sumela-dis', cat: 'museum', city: 'Trabzon', featured: true, en: 'Cliffside facade of Sümela Monastery in Altındere Valley, Maçka / Trabzon', tr: 'Altındere Vadisi sarp kayalıklarında Sümela Manastırı dış görünümü, Maçka / Trabzon' },
  { key: 'trabzon-ayasofya', cat: 'museum', city: 'Trabzon', featured: true, en: '13th-century stone architecture & gardens of Hagia Sophia Mosque, Trabzon', tr: '13. yüzyıl taş mimarisi ve bahçesiyle Trabzon Ayasofya Camii, Ortahisar / Trabzon' },
  { key: 'trabzon-kalesi', cat: 'museum', city: 'Trabzon', featured: true, en: 'Historic ramparts & citadel walls of Trabzon Castle, Ortahisar', tr: 'Tarihi Trabzon Kalesi surları ve burçları, Ortahisar / Trabzon' },
  { key: 'trabzon-kostaki-muzesi', cat: 'museum', city: 'Trabzon', featured: true, en: 'Historic Kostaki Mansion housing Trabzon Museum, Ortahisar', tr: 'Tarihi Kostaki Konağı (Trabzon Müzesi) cephesi ve bahçesi, Ortahisar / Trabzon' },
  { key: 'trabzon-kizlar-manastiri', cat: 'museum', city: 'Trabzon', en: 'Rock-cut courtyard of historic Girls\' Monastery (Panagia Theoskepastos) on Boztepe, Trabzon', tr: 'Boztepe yamacında tarihi Kızlar Manastırı taş kemerli avlusu, Trabzon' },
  { key: 'trabzon-fatih-camii', cat: 'museum', city: 'Trabzon', en: 'Historic stone dome & masonry of Ortahisar Fatih Mosque, Trabzon', tr: 'Tarihi Ortahisar Fatih Camii taş işçiliği ve kubbesi, Trabzon' },
  { key: 'trabzon-sera-golu', cat: 'landscape', city: 'Trabzon', featured: true, en: 'Emerald waters & forested hills of Lake Sera Nature Park, Akçaabat / Trabzon', tr: 'Yeşil tepeler arasında Sera Gölü Tabiat Parkı, Akçaabat / Trabzon' },
  { key: 'trabzon-cal-magarasi', cat: 'landscape', city: 'Trabzon', featured: true, en: 'Entrance waterfall & wooden walkway of Çal Cave, Düzköy / Trabzon', tr: 'Çal Mağarası giriş şelalesi ve ahşap yürüyüş yolu, Düzköy / Trabzon' },
  { key: 'trabzon-altindere', cat: 'landscape', city: 'Trabzon', en: 'Spruce & pine forests of Altındere Valley National Park, Maçka / Trabzon', tr: 'Altındere Vadisi Milli Parkı ladin ve çam ormanları, Maçka / Trabzon' },
  { key: 'trabzon-vazelon', cat: 'museum', city: 'Trabzon', en: 'Historic Vazelon Monastery nestled in Maçka pine forests, Trabzon', tr: 'Maçka çam ormanları içinde tarihi Vazelon Manastırı, Trabzon' },
  { key: 'trabzon-kustul', cat: 'museum', city: 'Trabzon', en: 'Craggy mountaintop ruins of Kuştul (Peristera) Monastery, Maçka / Trabzon', tr: 'Sarp kayalık zirvede tarihi Kuştul (Peristera) Manastırı, Maçka / Trabzon' },
  { key: 'trabzon-uzungol-kiyi', cat: 'landscape', city: 'Trabzon', featured: true, en: 'Winter shoreline & calm waters at Uzungöl, Trabzon', tr: 'Uzungöl kıyı yürüyüş hattı ve durgun su, Trabzon' },
  { key: 'trabzon-uzungol-daglar', cat: 'landscape', city: 'Trabzon', en: 'Snow-capped peaks above Uzungöl valley, Trabzon', tr: 'Uzungöl vadisi üzerinde karlı zirveler, Trabzon' },
  { key: 'trabzon-uzungol-hatira', cat: 'landscape', city: 'Trabzon', en: 'Field excursion group at Uzungöl landmark sign, Trabzon', tr: 'Uzungöl gezi grubu hatırası, Trabzon' },
  { key: 'gumushane-vadi-akarsu', cat: 'landscape', city: 'Gümüşhane', en: 'Rushing mountain stream along the valley, Gümüşhane', tr: 'Yeşil vadide coşkun dağ akarsuyu, Gümüşhane' },
  { key: 'trabzon-uzun-sokak', cat: 'landscape', city: 'Trabzon', en: 'Evening walk along Uzun Sokak, Ortahisar / Trabzon', tr: 'Uzun Sokak akşam yürüyüşü, Ortahisar / Trabzon' },
  { key: 'trabzon-forum-isiklar', cat: 'landscape', city: 'Trabzon', en: 'Festive evening lights at Forum Trabzon', tr: 'Forum Trabzon akşam ışıklandırması, Trabzon' },

  // Topkapı Palace architecture & Bosphorus chapter
  { key: 'topkapi-avlu', cat: 'museum', city: 'İstanbul', featured: true, en: 'Fourth Courtyard of Topkapı Palace, İstanbul', tr: 'Topkapı Sarayı dördüncü avlusu, İstanbul' },
  { key: 'topkapi-adalet-kulesi', cat: 'museum', city: 'İstanbul', featured: true, en: 'Tower of Justice, Topkapı Palace', tr: 'Adalet Kulesi, Topkapı Sarayı' },
  { key: 'topkapi-kubbe', cat: 'museum', city: 'İstanbul', featured: true, en: 'Hand-painted dome ornament, Topkapı Palace', tr: 'Kalemişi kubbe süslemesi, Topkapı Sarayı' },
  { key: 'istanbul-bogaz', cat: 'landscape', city: 'İstanbul', featured: true, en: 'Bosphorus shoreline from the water, İstanbul', tr: 'Denizden İstanbul Boğazı kıyısı' },
  { key: 'istanbul-vapur', cat: 'landscape', city: 'İstanbul', en: 'Ferry crossing the Bosphorus, İstanbul', tr: 'İstanbul Boğazı\'nda vapur' },

  // Amasya valley, castles & monuments
  { key: 'amasya-yaliboyu', cat: 'landscape', city: 'Amasya', featured: true, en: 'Historic bridge & Yalıboyu mansions, Amasya', tr: 'Tarihi köprü ve Yalıboyu konakları, Amasya' },
  { key: 'amasya-harsena', cat: 'landscape', city: 'Amasya', featured: true, en: 'Harşena Castle stone ramparts, Amasya', tr: 'Harşena Kalesi surları, Amasya' },
  { key: 'amasya-yesilirmak-kiyi', cat: 'landscape', city: 'Amasya', en: 'Yeşilırmak riverside promenade, Amasya', tr: 'Yeşilırmak kıyısı yürüyüş yolu, Amasya' },
  { key: 'amasya-bayezid-camii', cat: 'museum', city: 'Amasya', featured: true, en: 'Sultan Bayezid II Mosque dome & chandelier, Amasya', tr: 'Sultan II. Bayezid Camii kubbe ve avizesi, Amasya' },
  { key: 'amasya-strabon-heykeli', cat: 'landscape', city: 'Amasya', en: 'Statue of ancient geographer Strabo by the river, Amasya', tr: 'Yeşilırmak kıyısında Antik Coğrafyacı Strabon heykeli, Amasya' },
  { key: 'amasya-sehzade-bustu', cat: 'landscape', city: 'Amasya', en: 'Princes Promenade royal bust, Amasya', tr: 'Şehzadeler Gezi Yolu padişah büstü, Amasya' },
  { key: 'amasya-ferhat-heykeli', cat: 'landscape', city: 'Amasya', en: 'Ferhat monument along the Yeşilırmak, Amasya', tr: 'Yeşilırmak kenarında Ferhat heykeli, Amasya' },
  { key: 'amasya-asiklar-muzesi', cat: 'landscape', city: 'Amasya', en: 'Path to Ferhat & Şirin Lovers Museum, Amasya', tr: 'Ferhat ile Şirin Aşıklar Müzesi yolu, Amasya' },
  { key: 'amasya-ferhat-sirin', cat: 'museum', city: 'Amasya', en: 'Ferhat & Şirin memorial, Amasya', tr: 'Ferhat ile Şirin anıtı, Amasya' },

  // Erzurum landmarks & architecture
  { key: 'erzurum-cifte-minareler', cat: 'landscape', city: 'Erzurum', featured: true, en: 'Twin Minaret Madrasa silhouette, Erzurum', tr: 'Çifte Minareli Medrese silüeti, Erzurum' },
  { key: 'erzurum-uc-kumbetler', cat: 'landscape', city: 'Erzurum', featured: true, en: 'Three Tombs (Üç Kümbetler) in snow, Erzurum', tr: 'Kış örtüsünde Üç Kümbetler, Erzurum' },
  { key: 'erzurum-kalesi', cat: 'landscape', city: 'Erzurum', featured: true, en: 'Erzurum Citadel & Clock Tower (Tepsi Minare)', tr: 'Erzurum Kalesi ve Saat Kulesi (Tepsi Minare)' },
  { key: 'erzurum-emir-saltuk', cat: 'museum', city: 'Erzurum', en: 'Tomb of Emir Saltuk, Erzurum', tr: 'Emir Saltuk Kümbeti, Erzurum' },
  { key: 'erzurum-ulu-camii', cat: 'museum', city: 'Erzurum', en: 'Grand Mosque (Ulu Camii) interior, Erzurum', tr: 'Erzurum Ulu Camii iç mekânı' },
  { key: 'erzurum-tashan', cat: 'museum', city: 'Erzurum', en: 'Taşhan (Rüstem Pasha Caravanserai), Erzurum', tr: 'Taşhan (Rüstem Paşa Bedesteni), Erzurum' },
  { key: 'erzurum-oltu-tasi', cat: 'museum', city: 'Erzurum', en: 'Oltu stone prayer beads in Taşhan, Erzurum', tr: 'Taşhan\'da Oltu taşı tesbih vitrini, Erzurum' },

  // Sultanahmet, Hagia Sophia, Basilica Cistern & Hagia Irene
  { key: 'ayasofya-galeri', cat: 'museum', city: 'İstanbul', featured: true, en: 'Hagia Sophia upper gallery & sunlit windows', tr: 'Ayasofya üst galeri ve kubbe ışığı, İstanbul' },
  { key: 'ayasofya-mihrap', cat: 'museum', city: 'İstanbul', en: 'Hagia Sophia calligraphic medallions & apse', tr: 'Ayasofya hat levhaları ve mihrap yönü, İstanbul' },
  { key: 'ayasofya-dis', cat: 'landscape', city: 'İstanbul', en: 'Hagia Sophia exterior from Sultanahmet', tr: 'Sultanahmet\'ten Ayasofya dış görünümü' },
  { key: 'sultanahmet-avlu', cat: 'museum', city: 'İstanbul', featured: true, en: 'Blue Mosque arcaded courtyard, İstanbul', tr: 'Sultanahmet Camii revaklı iç avlusu, İstanbul' },
  { key: 'sultanahmet-kubbe', cat: 'museum', city: 'İstanbul', featured: true, en: 'Blue Mosque cascading domes & stained glass', tr: 'Sultanahmet Camii kubbeleri ve vitrayları' },
  { key: 'sultanahmet-dis', cat: 'landscape', city: 'İstanbul', en: 'Blue Mosque exterior & minaret, Sultanahmet', tr: 'Sultanahmet Camii dış cephe ve minaresi' },
  { key: 'dikilitas', cat: 'museum', city: 'İstanbul', en: 'Obelisk of Theodosius, Hippodrome of Constantinople', tr: 'Theodosius Dikilitaşı, Sultanahmet Meydanı' },
  { key: 'yerebatan-medusa', cat: 'museum', city: 'İstanbul', featured: true, en: 'Inverted Medusa column base, Basilica Cistern', tr: 'Ters Medusa sütun kaidesi, Yerebatan Sarnıcı' },
  { key: 'yerebatan-gozyasi', cat: 'museum', city: 'İstanbul', en: 'Hen\'s Eye (Tear) Column, Basilica Cistern', tr: 'Gözyaşı Sütunu, Yerebatan Sarnıcı' },
  { key: 'yerebatan-kemerler', cat: 'museum', city: 'İstanbul', en: 'Brick vaults & marble columns, Basilica Cistern', tr: 'Tuğla tonozlar ve mermer sütunlar, Yerebatan Sarnıcı' },
  { key: 'aya-irini', cat: 'museum', city: 'İstanbul', featured: true, en: 'Hagia Irene Monument Museum exterior, İstanbul', tr: 'Aya İrini Anıt Müzesi dış cephesi, İstanbul' },
  { key: 'aya-irini-kemerler', cat: 'museum', city: 'İstanbul', en: 'Byzantine brick arches inside Hagia Irene', tr: 'Aya İrini iç mekân kemer ve sütunları, İstanbul' },
  { key: 'gulhane-asik-veysel', cat: 'landscape', city: 'İstanbul', en: 'Âşık Veysel statue in Gülhane Park, İstanbul', tr: 'Gülhane Parkı Âşık Veysel heykeli, İstanbul' },
  { key: 'gulhane-aniti', cat: 'landscape', city: 'İstanbul', en: 'Historic monument courtyard at Gülhane, İstanbul', tr: 'Gülhane tarihi anıt alanı, İstanbul' },
  { key: 'gulhane-heykeli', cat: 'landscape', city: 'İstanbul', en: 'Tree-lined sculpture garden in Gülhane Park', tr: 'Gülhane Parkı ağaçlıklı heykel alanı, İstanbul' },

  // Mediterranean coast & coves (Antalya)
  { key: 'antalya-turkuaz-koy', cat: 'landscape', city: 'Antalya', featured: true, en: 'Turquoise cove boat stop, Adrasan', tr: 'Turkuaz koyda tekne molası, Adrasan' },
  { key: 'antalya-falez-yelkenli', cat: 'landscape', city: 'Antalya', featured: true, en: 'Tour boat beneath coastal cliffs, Antalya', tr: 'Falezler önünde gezi teknesi, Antalya' },
  { key: 'antalya-tekne-burun', cat: 'landscape', city: 'Antalya', en: 'Rocky headland along the Antalya coast', tr: 'Tekneden Akdeniz kayalık burun, Antalya' },
  { key: 'antalya-ada-ufuk', cat: 'landscape', city: 'Antalya', en: 'Suluada island on the Mediterranean horizon', tr: 'Akdeniz ufkunda Suluada, Antalya' },
  { key: 'antalya-acik-deniz-tekne', cat: 'coast', city: 'Antalya', en: 'Day-trip boat cruising open blue water, Antalya', tr: 'Açık denizde günübirlik tur teknesi, Antalya' },
  { key: 'cliffs-sea-2', cat: 'landscape', city: 'Antalya', featured: true, en: 'Limestone cliffs & deep blue sea, Antalya', tr: 'Akdeniz falezleri ve derin mavi, Antalya' },
  { key: 'boat-cove', cat: 'coast', city: 'Antalya', en: 'Anchored in a sheltered cove, Adrasan', tr: 'Korunaklı koyda tekne turu, Adrasan' },
  { key: 'sea-bay', cat: 'landscape', city: 'Antalya', en: 'Taurus Mountains meeting the Mediterranean', tr: 'Toroslar ve zümrüt Akdeniz koyu, Antalya' },
  { key: 'beach-flag', cat: 'coast', city: 'Antalya', en: 'Suluada white-sand swim stop, Antalya', tr: 'Suluada yüzme molası, Antalya' },
  { key: 'sunset-pier', cat: 'landscape', city: 'Antalya', en: 'Sunset pier on the Mediterranean coast', tr: 'Akdeniz kıyısında gün batımı iskelesi, Antalya' },

  // Wax sculptures & Snow-Ice Museum exhibitions
  { key: 'balmumu-napolyon', cat: 'wax', city: 'Antalya', en: 'Napoleon Bonaparte wax sculpture', tr: 'Napolyon Bonapart bal mumu heykeli' },
  { key: 'balmumu-michael-jackson', cat: 'wax', city: 'Antalya', en: 'Michael Jackson gravity-lean wax figure', tr: 'Michael Jackson bal mumu heykeli' },
  { key: 'balmumu-will-smith', cat: 'wax', city: 'Antalya', en: 'Will Smith wax sculpture', tr: 'Will Smith bal mumu heykeli' },
  { key: 'balmumu-messi', cat: 'wax', city: 'Antalya', en: 'Lionel Messi wax sculpture', tr: 'Lionel Messi bal mumu heykeli' },
  { key: 'balmumu-mr-bean', cat: 'wax', city: 'Antalya', en: 'Mr. Bean wax figure on bicycle', tr: 'Mr. Bean bal mumu heykeli' },
  { key: 'balmumu-rambo', cat: 'wax', city: 'Antalya', en: 'Action cinema character wax sculpture', tr: 'Sinema karakteri Rambo bal mumu heykeli' },
  { key: 'balmumu-boks', cat: 'wax', city: 'Antalya', en: 'Muay Thai ring wax figure', tr: 'Boks ringi bal mumu figürü' },
  { key: 'balmumu-putin', cat: 'wax', city: 'Antalya', en: 'World leaders hall wax figure', tr: 'Dünya liderleri salonu bal mumu figürü' },
  { key: 'buz-muzesi-mamut', cat: 'wax', city: 'Antalya', featured: true, en: 'Mammoth & polar bear sculptures, Snow & Ice Museum', tr: 'Kar ve Buz Müzesi mamut ve kutup ayısı heykelleri' },
  { key: 'buz-muzesi-iglo', cat: 'wax', city: 'Antalya', en: 'Igloo sculpture, Snow World & Ice Museum', tr: 'Kar ve Buz Müzesi iglo heykeli, Antalya' },
  { key: 'buz-muzesi-balina', cat: 'wax', city: 'Antalya', en: 'Breaching whale ice sculpture, Antalya', tr: 'Kar ve Buz Müzesi balina heykeli, Antalya' },
  { key: 'buz-muzesi-geyik', cat: 'wax', city: 'Antalya', en: 'Reindeer snow sculpture, Ice Museum', tr: 'Kar ve Buz Müzesi geyik heykeli, Antalya' },
  { key: 'akvaryum-batik-ucak', cat: 'coast', city: 'Antalya', en: 'Sunken aircraft reef, Antalya Aquarium', tr: 'Antalya Akvaryum batık uçak resifi' },

  // Topkapı Imperial Treasury, Kaftans & Palace Kitchens collection
  { key: 'topkapi-taht', cat: 'museum', city: 'İstanbul', featured: true, en: 'Jeweled imperial throne, Topkapı Palace Treasury', tr: 'Mücevherli saltanat tahtı, Topkapı Sarayı Hazinesi' },
  { key: 'topkapi-bayram-tahti', cat: 'museum', city: 'İstanbul', en: 'Ceremonial Bayram Throne, Topkapı Palace', tr: 'Altın Bayramlaşma Tahtı, Topkapı Sarayı' },
  { key: 'topkapi-altin-besik', cat: 'museum', city: 'İstanbul', en: 'Golden royal cradle, Imperial Treasury', tr: 'Altın şehzade beşiği, Topkapı Sarayı Hazinesi' },
  { key: 'topkapi-hancer', cat: 'museum', city: 'İstanbul', featured: true, en: 'Emerald-hilted Topkapı Dagger, Imperial Treasury', tr: 'Zümrüt kabzalı Topkapı Hançeri, Hazine Dairesi' },
  { key: 'topkapi-nisanlar', cat: 'museum', city: 'İstanbul', en: 'Ottoman imperial orders & medallions, Topkapı', tr: 'Osmanlı devlet nişan ve madalyaları, Topkapı Sarayı' },
  { key: 'topkapi-mushaf', cat: 'museum', city: 'İstanbul', en: 'Illuminated manuscript Qur\'an, Topkapı Palace', tr: 'Tezhipli Kur\'an-ı Kerim nüshası, Topkapı Sarayı' },
  { key: 'topkapi-tesbihler', cat: 'museum', city: 'İstanbul', en: 'Amber & coral prayer beads collection, Topkapı', tr: 'Kehribar ve mercan tesbih koleksiyonu, Topkapı Sarayı' },
  { key: 'topkapi-silahlar', cat: 'museum', city: 'İstanbul', en: 'Ottoman ceremonial arms & shield, Topkapı Palace', tr: 'Osmanlı merasim silahları ve kalkan, Topkapı Sarayı' },
  { key: 'topkapi-kiliclar', cat: 'museum', city: 'İstanbul', en: 'Sultans\' swords showcase, Topkapı Palace', tr: 'Padişah kılıçları vitrini, Topkapı Sarayı' },
  { key: 'topkapi-kirmizi-kaftan', cat: 'museum', city: 'İstanbul', en: 'Crimson imperial kaftan, Topkapı Palace', tr: 'Kırmızı padişah kaftanı, Topkapı Sarayı' },
  { key: 'topkapi-kurklu-kaftan', cat: 'museum', city: 'İstanbul', en: 'Fur-lined ceremonial kaftan, Topkapı Palace', tr: 'Kürklü merasim kaftanı, Topkapı Sarayı' },
  { key: 'topkapi-desenli-kaftan', cat: 'museum', city: 'İstanbul', en: 'Silk brocade royal kaftan, Topkapı Palace', tr: 'İpek işlemeli kaftan, Topkapı Sarayı' },
  { key: 'topkapi-tilisimli-gomlek', cat: 'museum', city: 'İstanbul', en: 'Inscribed talismanic sultan shirt, Topkapı Palace', tr: 'Tılsımlı padişah gömleği, Topkapı Sarayı' },
  { key: 'topkapi-uniformalar', cat: 'museum', city: 'İstanbul', en: '19th-century Ottoman ceremonial uniforms, Topkapı', tr: '19. yüzyıl Osmanlı merasim üniformaları, Topkapı' },
  { key: 'topkapi-muhafizlar', cat: 'wax', city: 'İstanbul', en: 'Ottoman palace guards wax display, Topkapı', tr: 'Saray muhafızları bal mumu canlandırması, Topkapı' },
  { key: 'topkapi-asci-balmumu', cat: 'wax', city: 'İstanbul', en: 'Palace chef wax diorama in the imperial kitchens', tr: 'Saray mutfağı aşçı bal mumu canlandırması, Topkapı' },
  { key: 'topkapi-helvahane', cat: 'museum', city: 'İstanbul', en: 'Domed gallery of the Palace Kitchens, Topkapı', tr: 'Saray mutfakları kubbeli galeri (Helvahane), Topkapı' },
  { key: 'topkapi-mutfak-porselen', cat: 'museum', city: 'İstanbul', en: 'Chinese & European porcelain service, Topkapı Kitchens', tr: 'Saray mutfakları porselen yemek takımları, Topkapı' },
  { key: 'topkapi-cicek-vazolari', cat: 'museum', city: 'İstanbul', en: 'Yıldız porcelain floral vases, Topkapı Palace', tr: 'Yıldız porseleni çiçekli vazolar, Topkapı Sarayı' },
  { key: 'topkapi-serbetlikler', cat: 'museum', city: 'İstanbul', en: 'Gilded glass & porcelain sherbet ewers, Topkapı', tr: 'Yaldızlı şerbetlik ve sürahiler, Topkapı Sarayı' },
  { key: 'topkapi-bakir-sahanlar', cat: 'museum', city: 'İstanbul', en: 'Tinned copper banquet dishes, Palace Kitchens', tr: 'Saray mutfağı bakır sahan koleksiyonu, Topkapı' },
  { key: 'topkapi-mutfak-gerecleri', cat: 'museum', city: 'İstanbul', en: 'Brass ladles & bellows, Topkapı Palace Kitchens', tr: 'Saray mutfağı kepçe ve körük takımı, Topkapı' },
  { key: 'topkapi-kahve-takimi', cat: 'museum', city: 'İstanbul', en: 'Ottoman coffee & tray service, Topkapı Palace', tr: 'Osmanlı kahve ikram takımı, Topkapı Sarayı' },
  { key: 'topkapi-hat-takimi', cat: 'museum', city: 'İstanbul', en: 'Mother-of-pearl calligraphy tools, Topkapı Palace', tr: 'Sedef kakmalı hat ve yazı takımı, Topkapı Sarayı' },

  // Erzurum Congress, Atatürk House & Archaeological-Ethnographic Museum dioramas
  { key: 'erzurum-kongre-heyeti', cat: 'wax', city: 'Erzurum', featured: true, en: 'Erzurum Congress delegates wax diorama', tr: 'Erzurum Kongresi heyeti bal mumu canlandırması' },
  { key: 'erzurum-muze-figur', cat: 'wax', city: 'Erzurum', en: 'Kazım Karabekir Pasha wax figure, Erzurum', tr: 'Kazım Karabekir Paşa bal mumu figürü, Erzurum' },
  { key: 'erzurum-nene-hatun', cat: 'wax', city: 'Erzurum', en: 'Nene Hatun & Aziziye Redoubt wax diorama, Erzurum', tr: 'Nene Hatun ve Aziziye Tabyası bal mumu canlandırması, Erzurum' },
  { key: 'erzurum-muze-ev', cat: 'wax', city: 'Erzurum', en: 'National Struggle meeting room & wax figures, Erzurum', tr: 'Milli Mücadele toplantı odası ve bal mumu figürler, Erzurum' },
  { key: 'erzurum-ataturk-odasi', cat: 'museum', city: 'Erzurum', en: 'Atatürk\'s bedroom at Atatürk House Museum, Erzurum', tr: 'Erzurum Atatürk Evi Müzesi yatak odası' },
  { key: 'erzurum-kabul-salonu', cat: 'museum', city: 'Erzurum', en: 'Reception room at Atatürk House Museum, Erzurum', tr: 'Erzurum Atatürk Evi tarihi kabul salonu' },
  { key: 'erzurum-ataturk-portre', cat: 'museum', city: 'Erzurum', en: 'Atatürk portrait corner, Erzurum Museum', tr: 'Atatürk portresi köşesi, Erzurum Atatürk Evi' },
  { key: 'erzurum-belgeler', cat: 'museum', city: 'Erzurum', en: 'Archival frames & Atatürk portrait, Erzurum', tr: 'Milli Mücadele belgeleri ve Atatürk portresi, Erzurum' },
  { key: 'erzurum-matbaa', cat: 'museum', city: 'Erzurum', en: 'Historic printing press of the National Struggle era', tr: 'Milli Mücadele dönemi tarihi matbaa makinesi, Erzurum' },
  { key: 'erzurum-sancak', cat: 'museum', city: 'Erzurum', en: 'Historic banner showcase, Erzurum', tr: 'Tarihi sancak panosu ve vitrini, Erzurum' },
  { key: 'erzurum-mamut-fosili', cat: 'museum', city: 'Erzurum', featured: true, en: 'Mammoth fossil skeleton, Erzurum Museum', tr: 'Erzurum Müzesi mamut fosili iskeleti' },
  { key: 'erzurum-dede-korkut', cat: 'wax', city: 'Erzurum', en: 'Dede Korkut wax figure, Erzurum Museum', tr: 'Dede Korkut bal mumu heykeli, Erzurum Müzesi' },
  { key: 'erzurum-otag-balmumu', cat: 'wax', city: 'Erzurum', en: 'Turkic ruler tent wax diorama, Erzurum Museum', tr: 'Türk beyi otağı bal mumu canlandırması, Erzurum Müzesi' },
  { key: 'erzurum-bar-ekibi', cat: 'wax', city: 'Erzurum', en: 'Traditional Erzurum Bar folk dancers wax figures', tr: 'Erzurum Barı halk oyunu bal mumu figürleri' },
  { key: 'erzurum-demirci', cat: 'wax', city: 'Erzurum', en: 'Traditional blacksmith workshop wax diorama, Erzurum', tr: 'Geleneksel demirci atölyesi bal mumu canlandırması, Erzurum' },
  { key: 'erzurum-zirh', cat: 'museum', city: 'Erzurum', en: 'Chainmail armour & helmet, Erzurum Museum', tr: 'Tarihi örme zırh ve miğfer, Erzurum Müzesi' },
  { key: 'erzurum-ok-yay', cat: 'museum', city: 'Erzurum', en: 'Composite bow & quiver display, Erzurum Museum', tr: 'Tarihi ok ve yay vitrini, Erzurum Müzesi' },
  { key: 'erzurum-etnografya-saat', cat: 'museum', city: 'Erzurum', en: 'Painted grandfather clock, Yakutiye Ethnography Museum', tr: 'Yakutiye Etnografya Müzesi işlemeli boy saati, Erzurum' },
  { key: 'erzurum-el-yazmasi', cat: 'museum', city: 'Erzurum', en: 'Arabic & Ottoman manuscript, Yakutiye Museum', tr: 'Tarihi el yazması eser, Yakutiye Müzesi, Erzurum' },
  { key: 'erzurum-tarihi-hali', cat: 'museum', city: 'Erzurum', en: 'Antique Anatolian figurative rug, Erzurum', tr: 'Tarihi figürlü Anadolu halısı, Erzurum' },
  { key: 'erzurum-kitabe', cat: 'museum', city: 'Erzurum', en: 'Carved Seljuk tombstone inscription, Erzurum Museum', tr: 'Selçuklu dönemi taş kitabe, Erzurum Müzesi' },
  { key: 'erzurum-gumus-kemer', cat: 'museum', city: 'Erzurum', en: 'Niello-inlaid silver belts, Erzurum Ethnography Museum', tr: 'Geleneksel savatlı gümüş kemerler, Erzurum' },

  // Amasya Archaeological & Mummy Museum collection
  { key: 'amasya-muze-mumya', cat: 'museum', city: 'Amasya', featured: true, en: 'Ilkhanid period statesman mummy, Amasya Museum', tr: 'İlhanlı dönemi mumyalar salonu, Amasya Müzesi' },
  { key: 'amasya-mumya-cocuk', cat: 'museum', city: 'Amasya', en: '14th-century Ilkhanid mummy showcase, Amasya Museum', tr: '14. yüzyıl İlhanlı dönemi mumyası, Amasya Müzesi' },
  { key: 'amasya-firtina-tanrisi', cat: 'museum', city: 'Amasya', featured: true, en: 'Bronze Hittite Storm God Teşup statuette, Amasya Museum', tr: 'Hitit Fırtına Tanrısı Teşup bronz heykelciği, Amasya Müzesi' },
  { key: 'amasya-roma-heykelleri', cat: 'museum', city: 'Amasya', en: 'Roman marble sculptures, Amasya Archaeological Museum', tr: 'Roma dönemi mermer heykeller, Amasya Arkeoloji Müzesi' },
  { key: 'amasya-meryem-heykeli', cat: 'museum', city: 'Amasya', en: 'Polychrome wooden Virgin Mary figure, Amasya Museum', tr: 'Tarihi ahşap Meryem Ana figürü ve haçlar, Amasya Müzesi' },
  { key: 'amasya-kilic-koleksiyonu', cat: 'museum', city: 'Amasya', en: 'Curved Ottoman sabres & mace, Amasya Museum', tr: 'Osmanlı kılıç, topuz ve zırh vitrini, Amasya Müzesi' },
  { key: 'amasya-tufekler', cat: 'museum', city: 'Amasya', en: 'Flintlock rifles & pistols collection, Amasya Museum', tr: 'Tarihi çakmaklı tüfek ve tabancalar, Amasya Müzesi' },
  { key: 'amasya-sancak-teber', cat: 'museum', city: 'Amasya', en: 'Inscribed green banner & dervish halberds, Amasya Museum', tr: 'Hat yazılı yeşil sancak ve teberler, Amasya Müzesi' },
  { key: 'amasya-sikkeler', cat: 'museum', city: 'Amasya', en: 'Ancient & Islamic numismatic wall, Amasya Museum', tr: 'Antik ve İslami dönem sikke koleksiyonu, Amasya Müzesi' },

  // Belek & evening atmosphere (Antalya)
  { key: 'legends-castle', cat: 'coast', city: 'Antalya', featured: true, en: 'Illuminated castle at The Land of Legends, Belek', tr: 'The Land of Legends ışıklandırılmış şato, Belek' },
  { key: 'legends-kanal', cat: 'coast', city: 'Antalya', en: 'Canal & gondola promenade, The Land of Legends, Belek', tr: 'The Land of Legends kanal ve gondol turu, Belek' },
  { key: 'legends-meydan', cat: 'coast', city: 'Antalya', en: 'Fountain lagoon at The Land of Legends, Belek', tr: 'The Land of Legends su meydanı, Belek' },
  { key: 'legends-night', cat: 'coast', city: 'Antalya', en: 'Night light show over the canal, Belek', tr: 'Gece ışık ve su gösterisi, Belek' },
  { key: 'legends-horses', cat: 'coast', city: 'Antalya', en: 'Sculpted horses fountain, Belek', tr: 'The Land of Legends atlı çeşme, Belek' },
  { key: 'legends-plaza', cat: 'coast', city: 'Antalya', en: 'Evening square atmosphere, Belek', tr: 'Akşam atmosferi, Belek' },
  { key: 'city-lights', cat: 'landscape', city: 'Antalya', en: 'Starlit avenue canopy at night, Belek', tr: 'Işıklı yürüyüş caddesi, Belek' },
];
