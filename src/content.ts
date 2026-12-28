export type Lang = 'en' | 'he'

export type Photo = {
  src: string
  caption: Record<Lang, string>
}

export const photos = {
  logos: {
    mda: '/images/logo-mda.png',
    mdaWide: '/images/logo-mda-horizontal.png',
    debrecen: '/images/logo-debrecen-crest.png',
    eilat: '/images/logo-eilat.png',
  },
  cover: '/images/campus-pyramid-render.jpg',
  stage: '/images/eilat-event-08-stage-wide-with-flags.jpg',
  moshe: '/images/eilat-event-41-dr-moshe-cohen-at-podium.jpg',
  marina: '/images/eilat-marina.jpg',
  faculty: '/images/campus-projected-faculty-eilat.jpg',
  kirya: '/images/kirya-lecture-classroom.jpg',
  audience: '/images/eilat-event-17-audience-wide.jpg',
  declaration: '/images/signed-declaration-of-understanding.jpg',
  pyramid: '/images/campus-pyramid-render.jpg',
  lobby: '/images/lobby-mockup.jpg',
} as const

export const eventGallery: Photo[] = [
  {
    src: '/images/signing-ceremony-01-seven-men-at-signing-table.jpg',
    caption: {
      en: 'Signing ceremony, 9 September 2026 — seven signatories at the table',
      he: 'טקס החתימה, 9 בספטמבר 2026 — שבעת החותמים סביב השולחן',
    },
  },
  {
    src: '/images/signing-ceremony-03-close-signing-at-table.jpg',
    caption: {
      en: 'Close view of the signing at the table',
      he: 'מבט מקרוב על החתימה ליד השולחן',
    },
  },
  {
    src: '/images/signing-ceremony-04-signing-table-wide-declaration-screen.jpg',
    caption: {
      en: 'Signing table with the Declaration of Understanding on screen',
      he: 'שולחן החתימה ומסך הצהרת ההבנות',
    },
  },
  {
    src: '/images/signing-ceremony-02-two-men-at-table-holding-document.jpg',
    caption: {
      en: 'After the signing — holding the declaration',
      he: 'לאחר החתימה — מחזיקים בהצהרה',
    },
  },
  {
    src: '/images/eilat-event-41-dr-moshe-cohen-at-podium.jpg',
    caption: {
      en: 'Dr. Moshe Cohen speaking at the Eilat podium',
      he: 'ד״ר משה כהן נואם בדוכן באילת',
    },
  },
  {
    src: '/images/eilat-event-01-mayor-eli-lankri-at-podium.jpg',
    caption: {
      en: 'Mayor Eli Lankri at the podium',
      he: 'ראש העיר אלי לנקרי בדוכן',
    },
  },
  {
    src: '/images/eilat-event-07-prof-norbert-nemeth-at-podium.jpg',
    caption: {
      en: 'Prof. Norbert Nemeth at the podium',
      he: 'פרופ׳ נורברט נמת בדוכן',
    },
  },
  {
    src: '/images/eilat-event-09-education-minister-yoav-kish-at-podium.jpg',
    caption: {
      en: 'Education Minister Yoav Kish at the podium',
      he: 'שר החינוך יואב קיש בדוכן',
    },
  },
  {
    src: '/images/eilat-event-44-group-with-framed-documents-pyramid-screen.jpg',
    caption: {
      en: 'Group with framed documents before the campus pyramid screen',
      he: 'הקבוצה עם המסמכים הממוסגרים מול מסך הפירמידה',
    },
  },
  {
    src: '/images/signed-declaration-of-understanding.jpg',
    caption: {
      en: 'Signed Declaration of Understanding, 9 September 2026',
      he: 'הצהרת ההבנות החתומה, 9 בספטמבר 2026',
    },
  },
  {
    src: '/images/eilat-event-08-stage-wide-with-flags.jpg',
    caption: {
      en: 'Wide view of the Eilat cornerstone stage',
      he: 'מבט רחב על במת אירוע אבן הפינה באילת',
    },
  },
  {
    src: '/images/eilat-event-21-panel-on-stage.jpg',
    caption: {
      en: 'Panel on stage during the cornerstone event',
      he: 'הפאנל על הבמה באירוע אבן הפינה',
    },
  },
  {
    src: '/images/eilat-event-17-audience-wide.jpg',
    caption: {
      en: 'Audience at the Eilat cornerstone event',
      he: 'הקהל באירוע אבן הפינה באילת',
    },
  },
]

export const debrecenGallery: Photo[] = [
  {
    src: '/images/debrecen-visit-2026-11-19-podium.jpg',
    caption: {
      en: 'Debrecen visit, 19 November 2026 — at the podium',
      he: 'ביקור בדברצן, 19 בנובמבר 2026 — ליד הדוכן',
    },
  },
  {
    src: '/images/debrecen-visit-2026-11-20-lecture-room.jpg',
    caption: {
      en: 'Debrecen visit, 20 November 2026 — lecture room',
      he: 'ביקור בדברצן, 20 בנובמבר 2026 — חדר ההרצאות',
    },
  },
]

export const overviewThumbs = [
  '/images/campus-pyramid-render.jpg',
  '/images/eilat-event-41-dr-moshe-cohen-at-podium.jpg',
  '/images/kirya-lecture-classroom.jpg',
  '/images/debrecen-visit-2026-11-20-lecture-room.jpg',
  '/images/eilat-marina.jpg',
  '/images/eilat-event-08-stage-wide-with-flags.jpg',
  '/images/signing-ceremony-01-seven-men-at-signing-table.jpg',
  '/images/eilat-event-17-audience-wide.jpg',
  '/images/lobby-mockup.jpg',
  '/images/campus-lecture-hall.jpg',
  '/images/eilat-marina.jpg',
] as const

export const benefitPhotos = [
  '/images/eilat-marina.jpg',
  '/images/eilat-event-08-stage-wide-with-flags.jpg',
  '/images/eilat-event-17-audience-wide.jpg',
  '/images/campus-pyramid-render.jpg',
] as const

export const campusGallery: Photo[] = [
  {
    src: '/images/campus-pyramid-render.jpg',
    caption: {
      en: 'Campus pyramid render',
      he: 'הדמיית פירמידת הקמפוס',
    },
  },
  {
    src: '/images/lobby-mockup.jpg',
    caption: {
      en: 'Lobby wall · 8.10 m × 2.10 m',
      he: 'קיר הלובי · 8.10 מ׳ × 2.10 מ׳',
    },
  },
  {
    src: '/images/histology-lab.jpg',
    caption: {
      en: 'Histology laboratory',
      he: 'מעבדת היסטולוגיה',
    },
  },
  {
    src: '/images/campus-lecture-hall.jpg',
    caption: {
      en: 'Campus lecture hall',
      he: 'אולם ההרצאות בקמפוס',
    },
  },
  {
    src: '/images/campus-clinical-simulation-room.jpg',
    caption: {
      en: 'Clinical simulation room',
      he: 'חדר סימולציה קלינית',
    },
  },
  {
    src: '/images/campus-teaching-laboratory.jpg',
    caption: {
      en: 'Teaching laboratory',
      he: 'מעבדת הוראה',
    },
  },
  {
    src: '/images/campus-library-study-area.jpg',
    caption: {
      en: 'Library and study area',
      he: 'ספרייה ומרחב למידה',
    },
  },
  {
    src: '/images/campus-rooftop-terrace.jpg',
    caption: {
      en: 'Rooftop terrace',
      he: 'מרפסת הגג',
    },
  },
]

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
      'Medicine in Europe',
      'Partner Universities',
      'The Vision',
      'Timeline',
      'Cornerstone',
      'Benefits',
      'Campus',
      'Growth',
      'Closing',
    ],
    cover: {
      kicker: 'Annual Kenes 2027',
      brand: 'Medical Doctor Academy',
      title: '20 Years & The University of Debrecen Faculty of Medicine, Eilat Campus',
      lede: 'Annual Kenes 2027 · Herods Tel Aviv by the Beach',
      meta: ['Dr. Moshe Cohen', 'Friday, January 8, 2027'],
      debrecen: 'University of Debrecen',
    },
    academy: {
      kicker: 'Medical Doctor Academy',
      title: '20 Years of Excellence',
      founderTitle: 'Founded in Tel Aviv in 2006 by Dr. Moshe Cohen',
      lead:
        'Dr. Moshe Cohen earned his M.D. with distinction from Semmelweis University in 2006, completing his internship at Beilinson Medical Center before specializing in internal medicine and cardiology at Ichilov (Tel Aviv Sourasky Medical Center).',
      narrative:
        'Immediately upon graduating in 2006 — recognizing firsthand the admissions hurdles and preparation gap facing aspiring physicians applying to leading European faculties — he founded Medical Doctor International Studies (Medical Doctor Academy) in Tel Aviv. Over two decades, the academy has expanded internationally (including its nonprofit arm in 2019, King Charles Medical College in 2020, and global online programs), guiding thousands of graduates (over 4,000 alumni) into premier European medical faculties including Charles University (1st & 2nd Faculties), Palacký, Debrecen, Zagreb, Humanitas, and UniCamillus.',
      academyName: 'Medical Doctor International Studies (Medical Doctor Academy)',
      milestones: [
        { year: '2019', text: 'Nonprofit arm established' },
        { year: '2020', text: 'King Charles Medical College' },
        { year: '4,000+', text: 'Alumni guided into European medical faculties' },
      ],
      caption: 'Dr. Moshe Cohen at the Eilat podium, 9 September 2026',
    },
    europe: {
      kicker: 'Medical Doctor Academy',
      title: 'Studying Medicine in Europe',
      lede: 'Medical Doctor International Academy was founded in 2006 by Dr. Moshe Cohen, a physician and educator, to prepare students for entrance exams to European medical schools and facilitate their admissions to prestigious universities.',
      items: [
        {
          title: 'Premedical Courses',
          text: 'Prepare for Medical Admission Exams with a 16 week course, as well as get guidance with applications and join exams organized by us.',
        },
        {
          title: 'Admission Exam Preparation',
          text: 'We provide comprehensive preparation for admission exams to top medical universities, ensuring students are well-equipped for success.',
        },
        {
          title: 'Official Representative',
          text: 'As an official representative of top European medical schools, we provide direct pathways to admissions, making the journey to becoming a doctor more accessible and achievable.',
        },
        {
          title: 'Medical English Courses',
          text: 'Improve your English Language Skills towards your medical degree and exams.',
        },
      ],
      formats: ['Morning and Evening Classes', 'Online (Learn From Anywhere)'],
    },
    partners: {
      kicker: 'Partner Universities',
      title: 'Partner Universities Across Europe',
      lede: 'We are proud to partner with these institutions.',
      note: 'We are proud to collaborate with prestigious medical universities, but our courses prepare students for admission to any medical school of their choice, regardless of an official partnership.',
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
        },
        {
          country: 'Lithuania',
          universities: ['Lithuanian University of Health Sciences'],
        },
        {
          country: 'Italy',
          universities: [
            'Humanitas University',
            'Unicamillus University, Rome',
            'Università Cattolica del Sacro Cuore',
          ],
        },
      ],
    },
    vision: {
      kicker: 'The Vision',
      title: 'Bringing European Medical Education Home to Eilat',
      third: 'The Third Way',
      launch: 'Expected launch: September 2027 — welcoming the first year of Medical Studies in Eilat.',
      steps: [
        'Begin medical studies in Israel, in Eilat.',
        'Earn a full European MD degree from the University of Debrecen.',
        'Continue with Israeli clinical rotation pathways.',
      ],
      live: 'Study · Work · Live',
      liveSub: 'in English in Eilat',
      marina: 'Eilat marina',
      faculty: 'Projected Faculty of Medicine in Eilat',
      kirya: 'Lecture classroom at HaKirya HaAcademit',
    },
    timeline: {
      kicker: 'Historic Development',
      title: 'Timeline 2025–2027',
      now: 'Final regulatory step now',
      nowText:
        'Malag conditional approval is secured. Right now only the Hungarian Council of Higher Education (MAB / HAC) & Educational Authority approval is awaited, ahead of the September 2027 opening.',
      items: [
        { date: '9 Sep 2025', text: 'Council for Higher Education (Malag) principle approval.' },
        {
          date: '19–21 Oct 2025',
          text: 'Formal Malag application & University of Debrecen Rector Prof. Zoltán Szilvásy declaration.',
        },
        {
          date: '20 Jan 2026',
          text: 'Malag decision advancing the 3-year Eilat track & Ariel University collaboration.',
        },
        { date: '5 Mar 2026', text: 'Signed Eilat Municipality lease for Floor 3 at HaKirya HaAcademit.' },
        { date: '19 Mar 2026', text: 'University of Debrecen Senate Resolution 18/2026 (passed 58–0–1).' },
        { date: '10 Apr 2026', text: 'Official support letter from Hungarian Minister Hankó Balázs.' },
        { date: '10 May 2026', text: 'Clalit Health Services Letter of Intent for Yoseftal Medical Center.' },
        { date: '9 Sep 2026', text: 'Historic Eilat Cornerstone Event & Declaration of Understanding signed.' },
        {
          date: '21 Oct 2026',
          text: 'Malag letter (ref. 1793, decision 20.10.2026) granting a temporary conditional 1-year license until 20.10.2027; reviewer premises visit scheduled by April 2027.',
        },
      ],
    },
    event: {
      kicker: '9 September 2026',
      title: 'Eilat Cornerstone Event & Signing Ceremony',
      hint: 'Click any photograph to open the gallery',
      debrecen: 'November 2026 Debrecen visit',
      declaration: 'Signed Declaration of Understanding',
    },
    benefits: {
      kicker: 'Why Eilat',
      title: 'Strategic, National & Regional Benefits',
      items: [
        {
          title: 'Strengthening Israel’s South & Periphery',
          text: 'Bolstering Yoseftal Medical Center and influencing young doctors to stay and practice in Israel’s south and periphery.',
        },
        {
          title: 'Abraham Accords Bridge',
          text: 'Bringing regional neighbors together through shared medical education, science, and healthcare cooperation.',
        },
        {
          title: 'Zionism (Tzionut) Project',
          text: 'Attracting new olim and diaspora youth to study medicine in Israel and build their lives here.',
        },
        {
          title: 'Economic Impact for Eilat',
          text: '30–50 direct jobs plus dozens of indirect jobs, a year-round student economy, and an academic anchor for the city.',
        },
      ],
      survey: 'Kenes 2026 survey, n=251',
      prefer: 'prefer studying in Eilat',
      stay: 'would consider staying as doctors in the south',
    },
    campus: {
      kicker: 'Campus Vision',
      title: 'Design & Academic Facilities',
      hint: 'Click a space to view it full screen',
      lobby: 'Lobby wall 8.10 m × 2.10 m',
    },
    growth: {
      kicker: 'Business Plan · September 2027 Start',
      title: 'Growth Projections',
      intake: 'First Intake',
      intakeValue: 'September 2027',
      intakeSub: '1st Year of Medical Studies in Eilat',
      y1: 'Year 1 · 2027/28',
      y1Students: '60 students',
      y1Surplus: 'Operating surplus +€210,000',
      y2: 'Year 2 · 2028/29',
      y2Students: '131 students',
      y2Surplus: 'Operating surplus +€619,200',
      y15: 'Year 15 · 2041/42',
      y15Students: '1,626 students',
      y15Surplus: '~€85.3M cumulative operating surplus',
      chart: 'Student enrollment',
      investment: 'Total Planned Investment',
      investmentValue: '€105.5M',
      jobs: 'Direct jobs',
      jobsValue: '30–50',
      jobsSub: 'plus dozens of indirect jobs',
    },
    closing: {
      kicker: 'September 2027',
      title: 'A New Chapter for Israeli Medicine',
      lede: 'September 2027 — welcoming the first year of Medical Studies in Eilat.',
      meta: ['Medical Doctor Academy', 'University of Debrecen', 'Eilat Campus'],
      debrecen: 'University of Debrecen',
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
      'רפואה באירופה',
      'אוניברסיטאות שותפות',
      'החזון',
      'ציר זמן',
      'אבן הפינה',
      'תועלות',
      'הקמפוס',
      'צמיחה',
      'סיום',
    ],
    cover: {
      kicker: 'כנס שנתי 2027',
      brand: 'Medical Doctor Academy',
      title: '20\u00A0שנה ופקולטה לרפואה של אוניברסיטת דברצן, קמפוס אילת',
      lede: 'כנס שנתי 2027 · הרודס תל אביב על החוף',
      meta: ['ד״ר משה כהן', 'יום שישי, 8 בינואר 2027'],
      debrecen: 'אוניברסיטת דברצן',
    },
    academy: {
      kicker: 'Medical Doctor Academy',
      title: '20 שנות מצוינות',
      founderTitle: 'נוסדה בתל אביב בשנת 2006 על ידי ד״ר משה כהן',
      lead:
        'ד״ר משה כהן סיים את לימודי הרפואה (M.D.) בהצטיינות באוניברסיטת זמלווייס בשנת 2006, המשיך לסטאז׳ במרכז הרפואי בילינסון והתמחה ברפואה פנימית וקרדיולוגיה במרכז הרפואי איכילוב.',
      narrative:
        'מיד עם סיום לימודיו ב-2006 — מתוך היכרות אישית עם האתגרים והחסמים בקבלה לפקולטות המובילות לרפואה באירופה — ייסד בתל אביב את מדיקל דוקטור (Medical Doctor International Studies). לאורך 20 השנים האחרונות התפתחה האקדמיה למוסד בינלאומי מוביל להכנה קדם-רפואית (כולל העמותה ב-2019, קולג׳ קינג צ׳ארלס ב-2020 ותוכניות אונליין בעולם), וליוותה אלפי בוגרים שהתקבלו לפקולטות המובילות באירופה — ובהן אוניברסיטת צ׳ארלס בפראג, פאלאצקי, דברצן, זאגרב, הומניטס ויוניקמילוס.',
      academyName: 'מדיקל דוקטור (Medical Doctor International Studies)',
      milestones: [
        { year: '2019', text: 'הוקמה העמותה' },
        { year: '2020', text: 'קולג׳ קינג צ׳ארלס' },
        { year: 'אלפי', text: 'בוגרים בפקולטות המובילות באירופה' },
      ],
      caption: 'ד״ר משה כהן בדוכן באילת, 9 בספטמבר 2026',
    },
    europe: {
      kicker: 'Medical Doctor Academy',
      title: 'לימודי רפואה באירופה',
      lede: 'מדיקל דוקטור מלווים את הדרך ללימודי רפואה באירופה: מבחירת המסלול והאוניברסיטה, דרך הכנה למבחני קבלה וראיונות הכניסה, ועד לקבלת התואר.',
      items: [
        {
          title: 'לימודי PREMED',
          text: 'הצטרפו למכינה מרוכזת של 16 שבועות, קבלו ליווי אישי צעד-אחר-צעד מצוות המכינה וסגל ההוראה, ותיבחנו במבחנים שנארגן במיוחד עבורכם.',
        },
        {
          title: 'הכנה למבחני קבלה',
          text: 'אנו מספקים הכנה מקיפה למבחני קבלה לאוניברסיטאות הרפואיות המובילות, ומבטיחים שהסטודנטים יהיו מצוידים היטב להצלחה.',
        },
        {
          title: 'ליווי לאורך הדרך',
          text: 'לאורך השנים ליוותה מדיקל דוקטור אלפי מועמדים בתהליך ההכנה ללימודי רפואה, החל מבחירת המסלול המתאים והאוניברסיטה המתאימה, דרך הכנה למבחני קבלה וראיונות הכניסה, ועד לקבלת התואר.',
        },
        {
          title: 'אנגלית רפואית',
          text: 'הצטרפו לקורס האנגלית הרפואית שלנו, המכין אתכם למבחני הקבלה, לראיונות הפרונטליים וללימודי הרפואה עצמם.',
        },
      ],
      formats: [],
    },
    partners: {
      kicker: 'אוניברסיטאות שותפות',
      title: 'אוניברסיטאות שותפות ברחבי אירופה',
      lede: 'אנו גאים לשתף פעולה עם המוסדות האקדמיים הבאים',
      note: 'אנו גאים לשתף פעולה עם אוניברסיטאות רפואיות יוקרתיות, אך הקורסים שלנו מכינים את הסטודנטים להתקבל לכל בית ספר לרפואה לבחירתם, ללא תלות בשותפות רשמית.',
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
        },
        {
          country: 'ליטא',
          universities: ['האוניברסיטה הליטאית למדעי הבריאות (קאונס)'],
        },
        {
          country: 'איטליה',
          universities: [
            'אוניברסיטת הומניטאס',
            'אוניברסיטת Unicamillus, רומא',
            'האוניברסיטה הקתולית של הלב הקדוש',
          ],
        },
      ],
    },
    vision: {
      kicker: 'החזון',
      title: 'להביא את החינוך הרפואי האירופי הביתה לאילת',
      third: 'הדרך השלישית',
      launch: 'פתיחה צפויה: ספטמבר 2027 — קבלת השנה הראשונה ללימודי רפואה באילת.',
      steps: [
        'להתחיל את לימודי הרפואה בישראל, באילת.',
        'לקבל תואר MD אירופי מלא מאוניברסיטת דברצן.',
        'להמשיך במסלולי סבב קליני בישראל.',
      ],
      live: 'ללמוד · לעבוד · לחיות',
      liveSub: 'באנגלית באילת',
      marina: 'המרינה באילת',
      faculty: 'הפקולטה לרפואה המתוכננת באילת',
      kirya: 'כיתת הרצאות בקריה האקדמית',
    },
    timeline: {
      kicker: 'התפתחות היסטורית',
      title: 'ציר זמן 2025–2027',
      now: 'הצעד הרגולטורי האחרון כעת',
      nowText:
        'האישור המותנה של המל״ג הושג. כעת ממתינים רק לאישור המועצה ההונגרית להשכלה גבוהה (MAB / HAC) ורשות החינוך, לקראת הפתיחה בספטמבר 2027.',
      items: [
        { date: '9 בספטמבר 2025', text: 'אישור עקרוני של המועצה להשכלה גבוהה (מל״ג).' },
        {
          date: '19–21 באוקטובר 2025',
          text: 'הגשת בקשה רשמית למל״ג והצהרת רקטור אוניברסיטת דברצן פרופ׳ זולטאן סילבאשי.',
        },
        {
          date: '20 בינואר 2026',
          text: 'החלטת מל״ג המקדמת את מסלול אילת התלת-שנתי ושיתוף הפעולה עם אוניברסיטת אריאל.',
        },
        { date: '5 במרץ 2026', text: 'נחתם חוזה שכירות עם עיריית אילת לקומה 3 בקריה האקדמית.' },
        { date: '19 במרץ 2026', text: 'החלטת הסנאט של אוניברסיטת דברצן 18/2026 (אושרה 58–0–1).' },
        { date: '10 באפריל 2026', text: 'מכתב תמיכה רשמי מהשר ההונגרי הנקו באלאז׳.' },
        { date: '10 במאי 2026', text: 'מכתב כוונות של שירותי בריאות כללית למרכז הרפואי יוספטל.' },
        { date: '9 בספטמבר 2026', text: 'אירוע אבן הפינה ההיסטורי באילת וחתימת הצהרת ההבנות.' },
        {
          date: '21 באוקטובר 2026',
          text: 'מכתב מל״ג (סימוכין 1793, החלטה 20.10.2026) המעניק רישיון זמני מותנה לשנה אחת עד 20.10.2027; ביקור סוקרים במתחם מתוכנן עד אפריל 2027.',
        },
      ],
    },
    event: {
      kicker: '9 בספטמבר 2026',
      title: 'אירוע אבן הפינה וטקס החתימה באילת',
      hint: 'לחצו על כל תצלום כדי לפתוח את הגלריה',
      debrecen: 'ביקור בדברצן, נובמבר 2026',
      declaration: 'הצהרת ההבנות החתומה',
    },
    benefits: {
      kicker: 'מדוע אילת',
      title: 'תועלות אסטרטגיות, לאומיות ואזוריות',
      items: [
        {
          title: 'חיזוק הדרום והפריפריה של ישראל',
          text: 'חיזוק המרכז הרפואי יוספטל והשפעה על רופאים צעירים להישאר ולעבוד בדרום ובפריפריה של ישראל.',
        },
        {
          title: 'גשר הסכמי אברהם',
          text: 'חיבור שכנים אזוריים באמצעות חינוך רפואי משותף, מדע ושיתוף פעולה בתחום הבריאות.',
        },
        {
          title: 'פרויקט ציונות',
          text: 'משיכת עולים חדשים וצעירים מהתפוצות ללמוד רפואה בישראל ולבנות כאן את חייהם.',
        },
        {
          title: 'השפעה כלכלית על אילת',
          text: '30–50 משרות ישירות ועשרות משרות עקיפות, כלכלת סטודנטים לאורך כל השנה, ועוגן אקדמי לעיר.',
        },
      ],
      survey: 'סקר כנס 2026, n=251',
      prefer: 'מעדיפים ללמוד באילת',
      stay: 'ישקלו להישאר כרופאים בדרום',
    },
    campus: {
      kicker: 'חזון הקמפוס',
      title: 'תכנון ומתקנים אקדמיים',
      hint: 'לחצו על חלל כדי לצפות בו במסך מלא',
      lobby: 'קיר הלובי 8.10 מ׳ × 2.10 מ׳',
    },
    growth: {
      kicker: 'תוכנית עסקית · פתיחה בספטמבר 2027',
      title: 'תחזיות צמיחה',
      intake: 'מחזור ראשון',
      intakeValue: 'ספטמבר 2027',
      intakeSub: 'השנה הראשונה ללימודי רפואה באילת',
      y1: 'שנה 1 · 2027/28',
      y1Students: '60 סטודנטים',
      y1Surplus: 'עודף תפעולי +€210,000',
      y2: 'שנה 2 · 2028/29',
      y2Students: '131 סטודנטים',
      y2Surplus: 'עודף תפעולי +€619,200',
      y15: 'שנה 15 · 2041/42',
      y15Students: '1,626 סטודנטים',
      y15Surplus: 'כ-€85.3M עודף תפעולי מצטבר',
      chart: 'מספר הסטודנטים',
      investment: 'השקעה מתוכננת כוללת',
      investmentValue: '€105.5M',
      jobs: 'משרות ישירות',
      jobsValue: '30–50',
      jobsSub: 'ועשרות משרות עקיפות',
    },
    closing: {
      kicker: 'ספטמבר 2027',
      title: 'פרק חדש ברפואה הישראלית',
      lede: 'ספטמבר 2027 — קבלת השנה הראשונה ללימודי רפואה באילת.',
      meta: ['Medical Doctor Academy', 'אוניברסיטת דברצן', 'קמפוס אילת'],
      debrecen: 'אוניברסיטת דברצן',
    },
  },
} as const
