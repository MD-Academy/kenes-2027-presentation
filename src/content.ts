export type Lang = 'en' | 'he'

export const photos = {
  logos: {
    mda: '/images/logo-mda.png',
    debrecen: '/images/logo-debrecen.png',
    eilat: '/images/logo-eilat-new-transparent.png',
    eilatNew: '/images/logo-eilat-new-transparent.png',
  },
  marina: '/images/eilat-marina.jpg',
  faculty: '/images/pyramid-full-wide.jpg',
  classroom: '/images/classroom-lab-students.jpg',
  coverClassroom: '/images/classroom-premed-students.jpg',
  alonTower: '/images/alon-tower-brochure.jpg',
  graduatesLab: '/images/graduates-lab.jpg',
  studentsSlide2: '/images/students-slide2.jpg',
  manhattan: '/images/manhattan-skyline.jpg',
  stockholm: '/images/stockholm-students.jpg',
  stageWide: '/images/eilat-event-42-stage-wide.jpg',
  tapestry: '/images/tapestry.jpg',
  studentsClosing: '/images/students-smiling-lecture-hall.jpg',
  signing: '/images/signing-ceremony-01-seven-men-at-signing-table.jpg',
  signingWide: '/images/signing-ceremony-04-signing-table-wide-declaration-screen.jpg',
  kirya: '/images/kirya-lecture-classroom.jpg',
  kiryaEntrance: '/images/kirya-entrance.jpg',
  charlesFirst: '/images/campus-charles-first.jpg',
  charlesSecond: '/images/campus-charles-second.jpg',
  palacky: '/images/campus-palacky.jpg',
  zagreb: '/images/campus-zagreb.jpg',
  debrecenCampus: '/images/campus-debrecen.jpg',
  lsmu: '/images/campus-lsmu.jpg',
  humanitas: '/images/campus-humanitas.jpg',
  cattolica: '/images/campus-cattolica.jpg',
  unicamillus: '/images/campus-unicamillus.jpg',
  campusExteriorA: '/images/slide9-01-exterior.jpg',
  campusExteriorB: '/images/slide9-02-exterior.jpg',
  campusLobbyA: '/images/slide9-03-lobby.jpg',
  campusLobbyB: '/images/slide9-04-lobby.jpg',
  campusLabA: '/images/slide9-05-lab.jpg',
  campusLabB: '/images/slide9-06-lab.jpg',
} as const

export const coverPhotos = [
  { src: photos.coverClassroom, kind: 'people' },
  { src: photos.alonTower, kind: 'tower' },
] as const

export const partnerLogos = [
  { src: '/images/logo-charles-first.png', alt: 'Charles University, First Faculty of Medicine' },
  { src: '/images/logo-charles-second.png', alt: 'Charles University, Second Faculty of Medicine' },
  { src: '/images/logo-palacky.png', alt: 'Palacký University Olomouc' },
  { src: '/images/logo-partner-debrecen.png', alt: 'University of Debrecen' },
  { src: '/images/logo-zagreb.png', alt: 'University of Zagreb' },
  { src: '/images/logo-humanitas.png', alt: 'Humanitas University' },
  { src: '/images/logo-unicamillus.png', alt: 'UniCamillus' },
  { src: '/images/logo-cattolica.png', alt: 'Università Cattolica del Sacro Cuore' },
  { src: '/images/logo-lsmu.png', alt: 'Lithuanian University of Health Sciences' },
] as const

export const campusGallery = [
  photos.campusExteriorA,
  photos.campusExteriorB,
  photos.campusLobbyA,
  photos.campusLobbyB,
  photos.campusLabA,
  photos.campusLabB,
] as const

export const overviewThumbs = [
  photos.coverClassroom,
  photos.studentsSlide2,
  photos.stockholm,
  photos.debrecenCampus,
  photos.faculty,
  photos.stageWide,
  photos.tapestry,
  photos.marina,
  photos.campusExteriorA,
  photos.charlesFirst,
  photos.studentsClosing,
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
      '21 Years',
      'About Us',
      'Partner Universities',
      'Eilat Campus',
      'The Road Ahead',
      'Declaration Signing',
      'Eilat',
      'Campus',
      'Partner Universities',
      'Closing',
    ],
    cover: {
      brand: 'Medical Doctor Academy',
      conference: '20th Annual Conference',
      welcome: 'Welcome',
    },
    academy: {
      kicker: 'Medical Doctor Academy',
      title: '21 Years',
      founder: 'Founded by Dr. Moshe Cohen',
      figures: [
        { value: '2006', label: 'Founded in Tel Aviv' },
        { value: '21', label: 'Years of education' },
        { value: '6,000+', label: 'Alumni' },
        { value: '2,000+', label: 'Senior physicians' },
      ],
    },
    about: {
      kicker: 'Medical Doctor Academy',
      title: 'About Us',
      points: [
        'International branches and activity',
        'Student support and guidance throughout the years',
        'Rated 5 out of 5 on Google for academic excellence',
      ],
    },
    partners: {
      kicker: 'Partner Universities',
      title: 'Across Europe',
      credit: 'Campus photos: Wikimedia Commons',
      universities: [
        {
          name: 'Charles University, First Faculty',
          country: 'Czech Republic',
          photo: photos.charlesFirst,
        },
        {
          name: 'Charles University, Second Faculty',
          country: 'Czech Republic',
          photo: photos.charlesSecond,
        },
        {
          name: 'Palacký University',
          country: 'Czech Republic',
          photo: photos.palacky,
        },
        {
          name: 'University of Zagreb',
          country: 'Croatia',
          photo: photos.zagreb,
        },
        {
          name: 'University of Debrecen',
          country: 'Hungary',
          photo: photos.debrecenCampus,
        },
        {
          name: 'Lithuanian University of Health Sciences',
          country: 'Lithuania',
          photo: photos.lsmu,
        },
        {
          name: 'Humanitas University',
          country: 'Italy',
          photo: photos.humanitas,
        },
        {
          name: 'Unicamillus University',
          country: 'Italy',
          photo: photos.unicamillus,
        },
        {
          name: 'Università Cattolica del Sacro Cuore',
          country: 'Italy',
          photo: photos.cattolica,
        },
      ],
    },
    vision: {
      kicker: 'The Vision',
      title: 'University of Debrecen Faculty of Medicine, Eilat Campus',
      facts: [
        'A project started five years ago',
        'Addressing the shortage of doctors in the South',
        'A new path to begin medical studies in Israel',
        'Partner Universities',
        'Study · Work · Live',
      ],
      faculty: 'Projected Faculty of Medicine in Eilat',
    },
    timeline: {
      kicker: 'The Road Ahead',
      title: 'Toward September 2027',
      items: [
        { date: '2006', label: 'Medical Doctor Academy founded in Tel Aviv' },
        { date: '', label: 'Partner universities across Europe' },
        { date: '2021', label: 'Eilat project begins' },
        { date: 'September 2026', label: 'Declaration signing in Eilat' },
        { date: 'September 2027', label: 'Campus opening' },
      ],
    },
    cornerstone: {
      kicker: '9 September 2026',
      title: 'Declaration Signing Ceremony',
    },
    why: {
      title: 'Eilat',
      points: [
        'Strengthen the South',
        'Abraham Accords bridge',
        'Attract international students',
        'Year-round student life',
      ],
    },
    logos: {
      title: 'Partner Universities',
    },
    closing: {
      kicker: 'Medical Doctor Academy',
      title: 'The Next Chapter',
      points: ['20+ years of guidance', 'Partners across Europe', 'Eilat, September 2027'],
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
      '21 שנה',
      'אודותינו',
      'אוניברסיטאות שותפות',
      'קמפוס אילת',
      'הדרך קדימה',
      'חתימת ההצהרה',
      'אילת',
      'הקמפוס',
      'אוניברסיטאות שותפות',
      'סיום',
    ],
    cover: {
      brand: 'אקדמיית מדיקל דוקטור',
      conference: 'הכנס השנתי ה-20',
      welcome: 'ברוכים הבאים',
    },
    academy: {
      kicker: 'מדיקל דוקטור',
      title: '21 שנה',
      founder: 'נוסדה על ידי ד״ר משה כהן',
      figures: [
        { value: '2006', label: 'נוסדה בתל אביב' },
        { value: '21', label: 'שנות חינוך' },
        { value: '6,000+', label: 'בוגרים' },
        { value: '2,000+', label: 'רופאים בכירים' },
      ],
    },
    about: {
      kicker: 'מדיקל דוקטור',
      title: 'אודותינו',
      points: [
        'סניפים ופעילות בינלאומית',
        'ליווי ותמיכה בסטודנטים לאורך השנים',
        'דירוג 5 מתוך 5 בגוגל על מצוינות אקדמית',
      ],
    },
    partners: {
      kicker: 'אוניברסיטאות שותפות',
      title: 'ברחבי אירופה',
      credit: 'צילומי קמפוס: ויקישיתוף',
      universities: [
        {
          name: 'אוניברסיטת צ’ארלס, הפקולטה הראשונה',
          country: 'צ׳כיה',
          photo: photos.charlesFirst,
        },
        {
          name: 'אוניברסיטת צ’ארלס, הפקולטה השנייה',
          country: 'צ׳כיה',
          photo: photos.charlesSecond,
        },
        {
          name: 'אוניברסיטת פאלצקי',
          country: 'צ׳כיה',
          photo: photos.palacky,
        },
        {
          name: 'אוניברסיטת זאגרב',
          country: 'קרואטיה',
          photo: photos.zagreb,
        },
        {
          name: 'אוניברסיטת דברצן',
          country: 'הונגריה',
          photo: photos.debrecenCampus,
        },
        {
          name: 'האוניברסיטה הליטאית למדעי הבריאות',
          country: 'ליטא',
          photo: photos.lsmu,
        },
        {
          name: 'אוניברסיטת הומניטאס',
          country: 'איטליה',
          photo: photos.humanitas,
        },
        {
          name: 'אוניברסיטת Unicamillus',
          country: 'איטליה',
          photo: photos.unicamillus,
        },
        {
          name: 'האוניברסיטה הקתולית של הלב הקדוש',
          country: 'איטליה',
          photo: photos.cattolica,
        },
      ],
    },
    vision: {
      kicker: 'החזון',
      title: 'הפקולטה לרפואה של אוניברסיטת דברצן, קמפוס אילת',
      facts: [
        'פרויקט שהחל לפני חמש שנים',
        'מענה למחסור ברופאים בדרום',
        'דרך חדשה להתחיל לימודי רפואה בישראל',
        'אוניברסיטאות שותפות',
        'ללמוד · לעבוד · לחיות',
      ],
      faculty: 'הפקולטה לרפואה המתוכננת באילת',
    },
    timeline: {
      kicker: 'הדרך קדימה',
      title: 'לקראת ספטמבר 2027',
      items: [
        { date: '2006', label: 'אקדמיית מדיקל דוקטור נוסדה בתל אביב' },
        { date: '', label: 'אוניברסיטאות שותפות ברחבי אירופה' },
        { date: '2021', label: 'תחילת פרויקט אילת' },
        { date: 'ספטמבר 2026', label: 'חתימת ההצהרה באילת' },
        { date: 'ספטמבר 2027', label: 'פתיחת הקמפוס' },
      ],
    },
    cornerstone: {
      kicker: '9 בספטמבר 2026',
      title: 'טקס חתימת ההצהרה',
    },
    why: {
      title: 'אילת',
      points: ['חיזוק הדרום', 'גשר הסכמי אברהם', 'משיכת סטודנטים בינלאומיים', 'חיי סטודנטים לאורך השנה'],
    },
    logos: {
      title: 'אוניברסיטאות שותפות',
    },
    closing: {
      kicker: 'מדיקל דוקטור',
      title: 'הפרק הבא',
      points: ['יותר מ-20 שנות ליווי', 'שותפים ברחבי אירופה', 'אילת, ספטמבר 2027'],
      thanks: 'תודה',
    },
  },
} as const
