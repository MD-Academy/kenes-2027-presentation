export type Lang = 'en' | 'he'

export const photos = {
  logos: {
    mda: '/images/logo-mda.png',
    debrecen: '/images/logo-debrecen.png',
    eilat: '/images/logo-eilat.png',
  },
  marina: '/images/eilat-marina.jpg',
  faculty: '/images/campus-projected-faculty-eilat.jpg',
  classroom: '/images/students-classroom.jpg',
  graduatesLab: '/images/graduates-lab.jpg',
  graduatesCoats: '/images/graduates-coats.jpg',
  manhattan: '/images/manhattan-skyline.jpg',
  stockholm: '/images/stockholm-students.jpg',
  stageWide: '/images/eilat-event-42-stage-wide.jpg',
  audience: '/images/eilat-event-17-audience-wide.jpg',
  signing: '/images/signing-ceremony-01-seven-men-at-signing-table.jpg',
  signingWide: '/images/signing-ceremony-04-signing-table-wide-declaration-screen.jpg',
  kirya: '/images/kirya-lecture-classroom.jpg',
  kiryaEntrance: '/images/kirya-entrance.jpg',
  debrecenCampus: '/images/campus-debrecen.jpg',
  cattolica: '/images/campus-cattolica.jpg',
  unicamillus: '/images/campus-unicamillus.jpg',
  lsmu: '/images/campus-lsmu.jpg',
} as const

export const overviewThumbs = [
  photos.marina,
  photos.classroom,
  photos.stockholm,
  photos.debrecenCampus,
  photos.faculty,
  photos.stageWide,
  photos.signing,
  photos.marina,
  photos.kiryaEntrance,
  photos.audience,
] as const

export const copy = {
  en: {
    brand: 'Kenes 2027',
    overview: 'Overview',
    fullscreen: 'Fullscreen',
    hint: '← → Space · G overview · F fullscreen',
    close: 'Close',
    slides: [
      'Cover',
      '20 Years',
      'What Sets Us Apart',
      'Partner Universities',
      'The Vision',
      'Timeline',
      'Cornerstone',
      'Why Eilat',
      'Home in Eilat',
      'Closing',
    ],
    cover: {
      brand: 'Medical Doctor Academy',
      conference: '20th Conference',
      welcome: 'Welcome',
    },
    academy: {
      kicker: 'Medical Doctor Academy',
      title: '20 Years',
      founder: 'Founded by Dr. Moshe Cohen',
      figures: [
        { value: '2006', label: 'Founded in Tel Aviv' },
        { value: '20', label: 'Years of guidance' },
        { value: '4,000+', label: 'Alumni' },
      ],
    },
    stand: {
      kicker: 'Medical Doctor Academy',
      title: 'What Sets Us Apart',
      points: [
        'First of its kind in Israel',
        'Stockholm and Manhattan branches',
        'Exams in Israel, examiners flown in',
        'Official university representative',
        'Home of Israeli medical students in Europe',
      ],
    },
    partners: {
      kicker: 'Partner Universities',
      title: 'Across Europe',
      groups: [
        {
          country: 'Czech Republic',
          universities: [
            'Charles University, First Faculty of Medicine',
            'Charles University, Second Faculty of Medicine',
            'Palacky University',
          ],
        },
        {
          country: 'Croatia',
          universities: ['Zagreb University'],
        },
        {
          country: 'Hungary',
          universities: ['Debrecen University'],
          photos: [photos.debrecenCampus],
        },
        {
          country: 'Lithuania',
          universities: ['Lithuanian University of Health Sciences'],
          photos: [photos.lsmu],
        },
        {
          country: 'Italy',
          universities: [
            'Humanitas University',
            'Unicamillus University, Rome',
            'Università Cattolica del Sacro Cuore',
          ],
          photos: [photos.unicamillus, photos.cattolica],
        },
      ],
    },
    vision: {
      kicker: 'The Vision',
      title: 'Medicine Begins in Eilat',
      points: ['Begin studies in Eilat', 'European MD from Debrecen', 'Study · Work · Live'],
      faculty: 'Projected Faculty of Medicine in Eilat',
    },
    timeline: {
      kicker: 'The Road Ahead',
      title: 'Toward September 2027',
      awaiting: 'Hungarian approval awaited',
      items: [
        { date: 'Sep 2025', label: 'Principle approval' },
        { date: 'Mar 2026', label: 'Campus lease signed' },
        { date: 'Mar 2026', label: 'Senate resolution' },
        { date: 'Sep 2026', label: 'Cornerstone ceremony' },
        { date: 'Oct 2026', label: 'Conditional license' },
        { date: 'Sep 2027', label: 'Expected start' },
      ],
    },
    cornerstone: {
      kicker: '9 September 2026',
      title: 'Cornerstone in Eilat',
      points: ['Historic cornerstone event', 'Declaration of Understanding'],
    },
    why: {
      kicker: 'Eilat',
      title: 'Why Eilat',
      points: [
        'Strengthen the South',
        'Abraham Accords bridge',
        'Attract new olim',
        'Year-round student life',
      ],
    },
    home: {
      kicker: 'Eilat Campus',
      title: 'A Home in Eilat',
      points: ['HaKirya HaAcademit', 'Clinical training with Clalit', 'Yoseftal Medical Center'],
    },
    closing: {
      kicker: 'Medical Doctor Academy',
      title: 'The Next Chapter',
      points: [
        'Twenty years of guidance',
        'Partners across Europe',
        'Stockholm and Manhattan',
        'Eilat, September 2027',
      ],
      thanks: 'Thank you',
    },
  },
  he: {
    brand: 'כנס 2027',
    overview: 'סקירה',
    fullscreen: 'מסך מלא',
    hint: '← → רווח · G סקירה · F מסך מלא',
    close: 'סגירה',
    slides: [
      'פתיחה',
      '20 שנה',
      'מה מייחד אותנו',
      'אוניברסיטאות שותפות',
      'החזון',
      'ציר זמן',
      'אבן הפינה',
      'מדוע אילת',
      'בית באילת',
      'סיום',
    ],
    cover: {
      brand: 'אקדמיית מדיקל דוקטור',
      conference: 'הכנס ה-20',
      welcome: 'ברוכים הבאים',
    },
    academy: {
      kicker: 'מדיקל דוקטור',
      title: '20 שנה',
      founder: 'נוסדה על ידי ד״ר משה כהן',
      figures: [
        { value: '2006', label: 'נוסדה בתל אביב' },
        { value: '20', label: 'שנות ליווי' },
        { value: '4,000+', label: 'בוגרים' },
      ],
    },
    stand: {
      kicker: 'מדיקל דוקטור',
      title: 'מה מייחד אותנו',
      points: [
        'המכינה הראשונה מסוגה בישראל',
        'סניפים בסטוקהולם ובמנהטן',
        'מבחנים בישראל, בוחנים מוטסים',
        'נציגות רשמית של האוניברסיטאות',
        'הבית של סטודנטים ישראלים באירופה',
      ],
    },
    partners: {
      kicker: 'אוניברסיטאות שותפות',
      title: 'ברחבי אירופה',
      groups: [
        {
          country: 'צ׳כיה',
          universities: [
            'אוניברסיטת צ’ארלס, הפקולטה הראשונה לרפואה',
            'אוניברסיטת צ’ארלס, הפקולטה השנייה לרפואה',
            'אוניברסיטת פאלצקי',
          ],
        },
        {
          country: 'קרואטיה',
          universities: ['אוניברסיטת זאגרב'],
        },
        {
          country: 'הונגריה',
          universities: ['אוניברסיטת דברצן'],
          photos: [photos.debrecenCampus],
        },
        {
          country: 'ליטא',
          universities: ['האוניברסיטה הליטאית למדעי הבריאות'],
          photos: [photos.lsmu],
        },
        {
          country: 'איטליה',
          universities: [
            'אוניברסיטת הומניטאס',
            'אוניברסיטת Unicamillus, רומא',
            'האוניברסיטה הקתולית של הלב הקדוש',
          ],
          photos: [photos.unicamillus, photos.cattolica],
        },
      ],
    },
    vision: {
      kicker: 'החזון',
      title: 'לימודי רפואה מתחילים באילת',
      points: ['להתחיל את הלימודים באילת', 'תואר MD אירופי מדברצן', 'ללמוד · לעבוד · לחיות'],
      faculty: 'הפקולטה לרפואה המתוכננת באילת',
    },
    timeline: {
      kicker: 'הדרך קדימה',
      title: 'לקראת ספטמבר 2027',
      awaiting: 'ממתינים לאישור ההונגרי',
      items: [
        { date: 'ספטמבר 2025', label: 'אישור עקרוני' },
        { date: 'מרץ 2026', label: 'נחתם חוזה הקמפוס' },
        { date: 'מרץ 2026', label: 'החלטת הסנאט' },
        { date: 'ספטמבר 2026', label: 'טקס אבן הפינה' },
        { date: 'אוקטובר 2026', label: 'רישיון מותנה' },
        { date: 'ספטמבר 2027', label: 'פתיחה צפויה' },
      ],
    },
    cornerstone: {
      kicker: '9 בספטמבר 2026',
      title: 'אבן הפינה באילת',
      points: ['אירוע אבן הפינה ההיסטורי', 'הצהרת ההבנות נחתמה'],
    },
    why: {
      kicker: 'אילת',
      title: 'מדוע אילת',
      points: ['חיזוק הדרום', 'גשר הסכמי אברהם', 'משיכת עולים חדשים', 'חיי סטודנטים לאורך השנה'],
    },
    home: {
      kicker: 'קמפוס אילת',
      title: 'בית באילת',
      points: ['הקריה האקדמית', 'הכשרה קלינית עם כללית', 'המרכז הרפואי יוספטל'],
    },
    closing: {
      kicker: 'מדיקל דוקטור',
      title: 'הפרק הבא',
      points: ['עשרים שנות ליווי', 'שותפים ברחבי אירופה', 'סטוקהולם ומנהטן', 'אילת, ספטמבר 2027'],
      thanks: 'תודה',
    },
  },
} as const
