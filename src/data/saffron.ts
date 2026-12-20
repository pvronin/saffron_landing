export const MEDIA_ASSETS = {
  heroMacro: '/src/assets/images/hero_saffron_macro_1797790521701.jpg',
  harvestDawn: '/src/assets/images/harvest_dawn_qaenat_1797790522073.jpg',
  harvestHands: '/src/assets/images/harvest_hand_picking_1797790521933.jpg',
  harvestDrying: '/src/assets/images/harvest_shade_drying_1797790523116.jpg',
  gradeBowl: '/src/assets/images/grade_super_negin_bowl_1797790524579.jpg',
  infusionGlass: '/src/assets/images/infusion_glass_ritual_1797790524076.jpg',
} as const;

export interface HarvestChapter {
  id: string;
  number: string;
  kicker: string;
  title: string;
  description: string;
  detail: string;
  image?: string;
  alt?: string;
  isLabVisual?: boolean;
}

export const HARVEST_CHAPTERS: HarvestChapter[] = [
  {
    id: 'dawn',
    number: '۰۱',
    kicker: 'ساعت ۵:۳۰ بامداد · ارتفاع ۱۴۸۰ متر',
    title: 'چیدن پیش از تابش آفتاب',
    description:
      'در دامنه‌های سرد و خشک قائنات، شکوفه‌های بنفش زعفران تنها در گرگ‌ومیش پاییز غنچه‌بسته چیده می‌شوند تا عطر فرار سافرانال در دل گلبرگ محفوظ بماند.',
    detail: 'برداشت دستی در ۲۰ روز طلایی آبان‌ماه',
    image: MEDIA_ASSETS.harvestDawn,
    alt: 'برداشت شکوفه‌های زعفران در مزارع پلکانی قائنات هنگام طلوع آفتاب',
  },
  {
    id: 'separation',
    number: '۰۲',
    kicker: 'کارگاه سنتی · همان روز برداشت',
    title: 'جداسازی دقیق کلاله‌های سه شاخه',
    description:
      'کمتر از ۶ ساعت پس از چیدن گل، سه رشته تمام‌قرمز از خامه سفید جدا می‌شوند. برای به دست آوردن یک کیلوگرم زعفران خالص، حدود ۱۷۰ هزار گل با دست پاک‌سازی می‌گردد.',
    detail: 'برش تمیز بدون ریشه و شکستگی',
    image: MEDIA_ASSETS.harvestHands,
    alt: 'دستان استادکار در حال جداسازی کلاله‌های سرخ زعفران از گلبرگ بنفش',
  },
  {
    id: 'drying',
    number: '۰۳',
    kicker: 'سینی چوب سدر · رطوبت زیر ۱۰ درصد',
    title: 'خشک‌کردن آرام در سایه و جریان هوا',
    description:
      'به جای حرارت تند صنعتی، رشته‌ها روی تخته‌های چوبی تاریک با گردش هوای کنترل‌شده خشک می‌شوند تا براقیت مخملی و رنگ‌دهی عمیق خود را تا دو سال حفظ کنند.',
    detail: 'فرایند آرام ۳۶ ساعته بدون افت عطر',
    image: MEDIA_ASSETS.harvestDrying,
    alt: 'رشته‌های زعفران سوپرنگین پهن‌شده روی سینی چوب سدر تیره',
  },
  {
    id: 'lab',
    number: '۰۴',
    kicker: 'استاندارد بین‌المللی · ISO 3632',
    title: 'سنجش طیف‌سنجی در آزمایشگاه مرجع',
    description:
      'هر محموله پیش از بسته‌بندی شیشه‌ای در طول‌موج‌های ۴۴۰، ۳۳۰ و ۲۵۷ نانومتر آزموده می‌شود تا قدرت رنگ‌دهی کروسین، رایحه سافرانال و تلخی اصیل پیکروکروسین تضمین شود.',
    detail: 'درجه یک صادراتی با برگه آنالیز اختصاصی',
    isLabVisual: true,
  },
];

export interface SaffronGrade {
  id: 'super-negin' | 'negin' | 'sargol';
  name: string;
  subtitle: string;
  summary: string;
  origin: string;
  crocin: number; // Max 300 reference
  safranal: number; // Max 50 reference
  picrocrocin: number; // Max 120 reference
  moisture: string;
  filamentLength: string;
  aromaNotes: string;
  pricePerGramLabel: string;
  accentHex: string;
}

export const SAFFRON_GRADES: SaffronGrade[] = [
  {
    id: 'super-negin',
    name: 'سوپرنگین اتویی',
    subtitle: 'بالاترین عیار ظاهری و رنگ‌دهی صادراتی',
    summary:
      'رشته‌های بلند، صاف، جدا از هم و تماماً سرخ با سرپهن شیپوری؛ انتخاب نخست رستوران‌های لوکس، سرآشپزان و هدیه‌های رسمی.',
    origin: 'مزارع کوهستانی قائن',
    crocin: 274,
    safranal: 41,
    picrocrocin: 102,
    moisture: '۸.۴٪',
    filamentLength: '۲۱ تا ۲۶ میلی‌متر',
    aromaNotes: 'عسل جنگلی · یونجه خشک · گلاب ملایم',
    pricePerGramLabel: 'مناسب صادرات و هدایای ویژه',
    accentHex: '#e8aa3d',
  },
  {
    id: 'negin',
    name: 'نگین پرسی',
    subtitle: 'تعادل ایده‌آل میان حجم عطر و استحکام رشته',
    summary:
      'کلاله‌های سه‌شاخه متصل با بافت فشرده و حداقل شکستگی که هنگام ساییدن در هاون، بیشترین عصاره طلایی را آزاد می‌کنند.',
    origin: 'باغ‌های فردوس و سرایان',
    crocin: 256,
    safranal: 38,
    picrocrocin: 96,
    moisture: '۹.۱٪',
    filamentLength: '۱۷ تا ۲۲ میلی‌متر',
    aromaNotes: 'آویشن کوهی · پوست پرتقال خشک · چوب سدر',
    pricePerGramLabel: 'انتخاب محبوب مصارف خانگی ممتاز',
    accentHex: '#d87a31',
  },
  {
    id: 'sargol',
    name: 'سرگل ممتاز',
    subtitle: 'خالص‌ترین بخش سرخی برای آشپزی روزمره',
    summary:
      'زعفران کلاسیک ایرانی بدون هیچ‌گونه ریشه زرد؛ با رنگ‌دهی سریع و طعم گرم و آشنا برای ته‌چین، شربت و دمنوش‌های عصرانه.',
    origin: 'بخش مرکزی گناباد',
    crocin: 238,
    safranal: 35,
    picrocrocin: 91,
    moisture: '۹.۶٪',
    filamentLength: '۱۲ تا ۱۷ میلی‌متر',
    aromaNotes: 'ادویه گرم · خاک باران‌خورده · شهد خرما',
    pricePerGramLabel: 'اقتصادی و پرقدرت برای مصرف مداوم',
    accentHex: '#b81d2c',
  },
];

export interface InfusionStage {
  id: '1m' | '5m' | '15m';
  durationLabel: string;
  title: string;
  description: string;
  tempLabel: string;
  liquidLevelPercent: number;
  colorFrom: string;
  colorTo: string;
  intensityPercent: number;
  aromaCue: string;
}

export const INFUSION_STAGES: InfusionStage[] = [
  {
    id: '1m',
    durationLabel: '۱ دقیقه',
    title: 'گشوده‌شدن نخستین رگه‌های طلا',
    description:
      'پودر تازه زعفران در تماس با آب ۷۸ درجه یا دو تکه یخ، فوری شروع به رهاسازی رشته‌های باریک زرد کهربایی می‌کند.',
    tempLabel: '۷۸ درجه سانتی‌گراد',
    liquidLevelPercent: 42,
    colorFrom: '#f7d57e',
    colorTo: '#e3a734',
    intensityPercent: 34,
    aromaCue: 'رایحه سبک عسل و گل‌برگ تازه',
  },
  {
    id: '5m',
    durationLabel: '۵ دقیقه',
    title: 'تعادل عطر سافرانال و رنگ گرم',
    description:
      'آب شفاف به طلایی درخشان تبدیل می‌شود. در این لحظه شیرینی ملایم پیکروکروسین به اوج رسیده و برای دمنوش نوشیدنی آماده است.',
    tempLabel: '۷۵ درجه سانتی‌گراد',
    liquidLevelPercent: 64,
    colorFrom: '#f2b749',
    colorTo: '#c85a17',
    intensityPercent: 71,
    aromaCue: 'رایحه عمیق ادویه گرم و پوست مرکبات',
  },
  {
    id: '15m',
    durationLabel: '۱۵ دقیقه',
    title: 'عصاره مخملی و کهربایی غلیظ',
    description:
      'تمامی سلول‌های کلاله کاملاً باز شده‌اند و مایعی غلیظ، براق و خوش‌عطر آماده آغشتن برنج ایرانی، شیرینی یا دسرهای سنتی است.',
    tempLabel: '۶۸ درجه سانتی‌گراد (درب بسته)',
    liquidLevelPercent: 82,
    colorFrom: '#e59429',
    colorTo: '#9e1922',
    intensityPercent: 96,
    aromaCue: 'عطر تمام‌عیار و ماندگار زعفران قائنات',
  },
];

export const MARQUEE_PHRASES = [
  'برداشت پاییزی قائنات',
  'کلاله سوپرنگین تمام‌قرمز',
  'عیار آزمایشگاهی ایزو ۳۶۳۲',
  'خشک‌سازی آرام در سایه',
  'بسته‌بندی شیشه‌ای ضدنور',
  'میراث اصیل خراسان جنوبی',
];

export const LAB_SPECTRUM_POINTS = [
  { wavelength: '۲۵۷', compound: 'پیکروکروسین', role: 'طعم اصیل', peakValue: 102 },
  { wavelength: '۳۳۰', compound: 'سافرانال', role: 'عطر فرار', peakValue: 41 },
  { wavelength: '۴۴۰', compound: 'کروسین', role: 'قدرت رنگ', peakValue: 274 },
];
