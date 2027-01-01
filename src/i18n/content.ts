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
  nav: { home: 'Home', about: 'About', gallery: 'Gallery', contact: 'Contact', switchLabel: 'TR', switchTitle: 'Türkçe' },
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
      Ankara: 'Anıtkabir, historic Ankara Castle & First Grand National Assembly (I. TBMM) Republic heritage route.',
      Trabzon: 'Sümela Monastery frescoes, Uzungöl lake & snow-capped valleys, Uzun Sokak and Ortahisar city center.',
      Rize: 'Historic Zilkale in Fırtına Valley, Ayder Highland & Kaçkar foothills.',
      Gümüşhane: 'Karaca Cave dripstones, Tomara Waterfall, Zigana pine forests, misty valley panoramas & Gümüşhane University.',
      Erzurum: 'Twin Minaret Madrasa, Yakutiye, Three Tombs, Taşhan, Atatürk House & Erzurum Congress.',
      Kayseri: 'Mount Erciyes & wild horses, Seljuk Hunat Hatun Complex, Kayseri Castle & National Struggle heritage.',
      Nevşehir: 'Pigeon Valley, Göreme valleys, Ortahisar Castle, Paşabağ, Uçhisar & Kaymaklı Underground City.',
      Amasya: 'Pontic King Rock Tombs, Yalıboyu Ottoman houses, Harşena Castle, Bayezid II & Amasya Museum.',
      Gaziantep: 'Zeugma Mosaic Museum (Gypsy Girl), historic Gaziantep Castle & Rumkale on the Euphrates.',
      Aydın: 'UNESCO-listed Aphrodisias Ancient City & Kuşadası Güvercinada Castle on the Aegean coast.',
    } as Record<CityName, string>,
  },
  intro: {
    line: 'A guide is the bridge between a place and the people who came to see it.',
    tags: ['Listen & share', 'Show (the way)'],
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
  nav: { home: 'Ana sayfa', about: 'Hakkımda', gallery: 'Galeri', contact: 'İletişim', switchLabel: 'EN', switchTitle: 'English' },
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
      Ankara: 'Anıtkabir, tarihi Ankara Kalesi ve Birinci TBMM Cumhuriyet mirası rotası.',
      Trabzon: 'Sümela Manastırı freskleri, Uzungöl ve karlı vadi yansımaları, Uzun Sokak ve şehir merkezi.',
      Rize: 'Fırtına Vadisi\'nde tarihi Zilkale, Ayder Yaylası ve Kaçkar etekleri.',
      Gümüşhane: 'Karaca Mağarası, Tomara Şelalesi, Zigana çam ormanları, sisli şehir vadisi ve Gümüşhane Üniversitesi.',
      Erzurum: 'Çifte Minareli Medrese, Yakutiye, Üç Kümbetler, Taşhan, Atatürk Evi, Kongre ve Erzurum Müzesi.',
      Kayseri: 'Erciyes Dağı ve yılkı atları, Selçuklu Hunat Hatun Külliyesi, Kayseri Kalesi ve Milli Mücadele mirası.',
      Nevşehir: 'Güvercinlik Vadisi, Göreme vadileri, Ortahisar Kalesi, Paşabağ, Uçhisar ve Kaymaklı Yeraltı Şehri.',
      Amasya: 'Kral Kaya Mezarları, Yalıboyu konakları, Harşena Kalesi, II. Bayezid Külliyesi ve Amasya Müzesi.',
      Gaziantep: 'Zeugma Mozaik Müzesi (Çingene Kızı), tarihi Gaziantep Kalesi ve Fırat kıyısında Rumkale.',
      Aydın: 'UNESCO mirası Afrodisias Antik Kenti ve Kuşadası Güvercinada Kalesi.',
    } as Record<CityName, string>,
  },
  intro: {
    line: 'Rehber, bir yer ile onu görmeye gelen insanlar arasındaki köprüdür.',
    tags: ['Dinle & paylaş', 'Göster (yolu)'],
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
  { key: 'kapadokya-uchisar', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Uçhisar trail & valley panorama, Nevşehir', tr: 'Uçhisar yürüyüş yolu ve vadi manzarası, Nevşehir' },
  { key: 'kapadokya-kaymakli', cat: 'museum', city: 'Nevşehir', featured: true, en: 'Kaymaklı Underground City rock passages, Nevşehir', tr: 'Kaymaklı Yeraltı Şehri kaya koridorları, Nevşehir' },
  { key: 'kapadokya-nazar-agaci', cat: 'landscape', city: 'Nevşehir', en: 'Evil-eye tree at Pigeon Valley, Nevşehir', tr: 'Güvercinlik Vadisi nazar boncuklu ağaç, Nevşehir' },
  { key: 'nevsehir-goreme-vadi', cat: 'landscape', city: 'Nevşehir', featured: true, en: 'Göreme valley & fairy chimneys panorama, Nevşehir', tr: 'Göreme vadisi ve peribacaları panoraması, Nevşehir' },
  { key: 'nevsehir-ortahisar', cat: 'landscape', city: 'Nevşehir', en: 'Ortahisar rock castle viewpoint, Cappadocia / Nevşehir', tr: 'Ortahisar Kalesi seyir noktası, Kapadokya / Nevşehir' },

  // Rize, Kayseri, Ankara, Aydın, Gümüşhane & Gaziantep landmarks chapter
  { key: 'rize-ayder-yaylasi', cat: 'landscape', city: 'Rize', en: 'Ayder Highland & Kaçkar slopes, Çamlıhemşin / Rize', tr: 'Ayder Yaylası ve Kaçkar yamaçları, Çamlıhemşin / Rize' },
  { key: 'gumushane-tomara-selale', cat: 'landscape', city: 'Gümüşhane', featured: true, en: 'Tomara Waterfall Nature Park, Şiran / Gümüşhane', tr: 'Tomara Şelalesi Tabiat Parkı, Şiran / Gümüşhane' },
  { key: 'kayseri-hunat-hatun', cat: 'museum', city: 'Kayseri', featured: true, en: 'Seljuk Hunat Hatun Mosque & Tomb Complex, Kayseri', tr: 'Selçuklu mirası Hunat Hatun Külliyesi, Kayseri' },
  { key: 'kayseri-kalesi', cat: 'museum', city: 'Kayseri', en: 'Historic black-basalt ramparts of Kayseri Castle', tr: 'Tarihi Kayseri Kalesi burç ve surları, Kayseri' },
  { key: 'ankara-kalesi', cat: 'landscape', city: 'Ankara', featured: true, en: 'Historic Ankara Citadel & hillside ramparts', tr: 'Tarihi Ankara Kalesi ve surları, Ankara' },
  { key: 'aydin-guvercinada', cat: 'coast', city: 'Aydın', featured: true, en: 'Güvercinada Castle & marina at sunset, Kuşadası / Aydın', tr: 'Kuşadası Güvercinada Kalesi ve marina gün batımı, Aydın' },
  { key: 'gaziantep-kalesi', cat: 'museum', city: 'Gaziantep', featured: true, en: 'Historic hilltop citadel of Gaziantep Castle', tr: 'Tarihi Gaziantep Kalesi, Gaziantep' },
  { key: 'gaziantep-rumkale', cat: 'landscape', city: 'Gaziantep', featured: true, en: 'Historic Rumkale fortress on the Euphrates, Gaziantep', tr: 'Fırat Nehri kıyısında tarihi Rumkale, Gaziantep' },

  // Trabzon & Gümüşhane Black Sea / Zigana chapter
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
