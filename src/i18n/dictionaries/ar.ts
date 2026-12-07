import type { Dictionary } from "./en";

export const ar: Dictionary = {
  meta: {
    title: "محمد خالد — مهندس تطبيقات جوال أول",
    titleTemplate: "%s · محمد خالد",
    description:
      "مهندس تطبيقات جوال أول متخصص في Flutter وخرائط GIS والتطبيقات التي تعمل دون اتصال، مع إطلاق تطبيقات إنتاجية على iOS وAndroid. مقيم في الرياض، ومنفتح على فرص في السعودية والخليج وأوروبا والعمل عن بُعد.",
  },
  nav: {
    work: "الأعمال",
    about: "نبذة عني",
    contact: "تواصل",
    hire: "تواصل معي",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    langEn: "EN",
    langAr: "ع",
  },
  hero: {
    firstName: "محمد",
    lastName: "خالد",
    fullName: "محمد خالد",
    eyebrow: "مهندس تطبيقات جوال أول",
    role: "مطوّر تطبيقات جوال",
    blurb:
      "أبني تطبيقات Flutter للقطاع العام والمؤسسات: خرائط GIS، وأنظمة ميدانية تعمل دون اتصال، وإطلاقات إنتاجية على iOS و Android.",
    viewWork: "عرض الأعمال المختارة",
    contact: "تواصل",
    downloadCv: "تحميل السيرة الذاتية",
    photoAlt: "محمد خالد",
  },
  work: {
    eyebrow: "أعمال مختارة",
    title: "منتجات Flutter تجمع بين الخرائط، والمزامنة، ومسؤولية الإطلاق الكاملة.",
    caseStudy: "دراسة حالة",
  },
  about: {
    eyebrow: "نبذة عني",
    title: "أكثر من 6 سنوات في إطلاق تطبيقات جوال تُستخدم فعليًا في الميدان.",
    p1: "مقيم في الرياض. أساعد فرق القطاع العام والمؤسسات والمنتجات الاستهلاكية على إطلاق تطبيقات Flutter، خصوصًا عندما تكون التحديات في الخرائط والعمل دون اتصال والتحديثات اللحظية وإطلاق التطبيقات على المتاجر بجودة عالية.",
    p2: "أعمل حاليًا على تعميق خبرتي في Flutter، والتوسع في تطوير Android الأصلي باستخدام Kotlin و Jetpack Compose.",
    focusTitle: "مجالات التركيز",
    focus: [
      "هندسة Flutter و Dart لتطبيقات الإنتاج",
      "أنظمة ميدانية بـ ArcGIS و Google Maps و GeoJSON",
      "تخزين يعمل دون اتصال ومزامنة تراعي التعارض",
      "Firebase و REST و GraphQL و Socket.IO",
      "CI/CD مع إطلاقات App Store و Google Play",
    ],
  },
  contact: {
    eyebrow: "تواصل",
    title:
      "أبحث عن فرص كمهندس أول لتطبيقات الجوال باستخدام Flutter في السعودية والخليج وأوروبا، أو عن بُعد.",
    email: "البريد الإلكتروني",
    linkedin: "LinkedIn",
    github: "GitHub",
    phone: "الهاتف",
    cv: "السيرة الذاتية",
    downloadPdf: "تحميل PDF",
  },
  footer: {
    rights: "© 2026 محمد خالد فاروق حسين",
    location: "الرياض · مطوّر تطبيقات جوال",
  },
  caseStudy: {
    back: "كل الأعمال",
    eyebrow: "دراسة حالة",
    problem: "التحدي",
    approach: "ما قمت به",
    outcome: "النتيجة",
    cta: "هل ترغب في شرح سريع للبنية التقنية؟ راسلني على",
  },
  projects: {
    wenak: {
      title: "وينك",
      subtitle: "منصة عناوين رقمية (سابقًا مكاني)",
      period: "Tec Solution Group · 2022 – الآن",
      summary:
        "تطوير تطبيقات الجوال الأساسية لمنصة عناوين رقمية متعددة التطبيقات—هويات مكانية قابلة للمشاركة، التحكم في وصول الضيوف، تدفقات التوصيل، طبقات خرائط مخصصة، وربط المواقع بشبكة الطرق.",
      problem:
        "احتاج المستخدمون والسائقون إلى عناوين رقمية موثوقة مع سياق واضح على الخريطة، ومشاركة مضبوطة، ووضع دقيق على شبكة الطرق—وليس مجرد إحداثيات GPS فقط.",
      approach: [
        "بناء تدفقات الجوال الأساسية لتسجيل العناوين ومشاركة الضيوف واعتماد وصول سائقي التوصيل.",
        "تنفيذ طبقات Esri ArcGIS للنقاط والخطوط والمضلعات للعناوين ومناطق التغطية والتوصيل.",
        "إضافة ربط الموقع بالطريق ورسم وتتبع الطرق للالتقاط الميداني وعرض المسارات مباشرة.",
        "دعم إطلاق التطبيق على App Store و Google Play.",
      ],
      outcome:
        "وينك متاح الآن على iOS و Android، مع موقع عام للمنتج على wenak.app.",
      linkLabels: {
        "https://wenak.app": "الموقع",
        "https://apps.apple.com/us/app/wenak/id6812230791": "App Store",
        "https://play.google.com/store/apps/details?id=app.wenak.user":
          "Google Play",
      },
    },
    "tashjeer-mms": {
      title: "تشجير و MMS",
      subtitle: "مبادرات غطاء نباتي وطنية وعمليات ميدانية مؤسسية",
      period: "Tec Solution Group · 2022 – الآن",
      summary:
        "أنظمة Flutter جاهزة للعمل الميداني لمبادرات الغطاء النباتي والعمليات متعددة المواقع—تخزين دون اتصال، طبقات GIS، تحليلات، ومزامنة لحظية تراعي التعارض.",
      problem:
        "تعمل الفرق الميدانية غالبًا في ظروف اتصال ضعيف، وتحتاج إلى خرائط موثوقة وبيانات محلية ثابتة وتحديثات آمنة لعدة مستخدمين.",
      approach: [
        "تسليم بنية تعمل دون اتصال باستخدام Hive لتدفقات برامج التشجير عبر مناطق المملكة.",
        "دمج ArcGIS Maps SDK مع طبقات مضلعات ونقاط مخصصة للمناطق ومواقع الزراعة.",
        "تصميم مزامنة Firestore مع استراتيجيات لحل التعارض عند التعديلات المتزامنة.",
        "إضافة GraphQL وتصدير التقارير وCrashlytics وAnalytics لمتابعة جودة الإنتاج.",
      ],
      outcome:
        "قواعد برمجية معيارية بـ Clean Architecture و MVVM مناسبة لاستخدام القطاع العام والمؤسسات في الميدان.",
      linkLabels: {
        "https://apps.apple.com/us/app/tashjeer/id6751226648":
          "App Store (تشجير)",
        "https://play.google.com/store/apps/details?id=com.ncvc.tashjeer":
          "Google Play (تشجير)",
      },
    },
    cop16: {
      title: "تطبيق مؤتمر COP16",
      subtitle: "المركز الوطني لتنمية الغطاء النباتي",
      period: "Tec Solution Group · 2022 – الآن",
      summary:
        "تطبيق جوال للمؤتمر يشمل الجلسات والتسجيل والإشعارات الفورية، مع إطلاق عبر خطوط Azure DevOps لـ iOS و Android.",
      problem:
        "احتاج الحضور إلى تطبيق موثوق لمتابعة الجداول واستلام التحديثات في الوقت المناسب خلال فعالية ذات حضور واسع.",
      approach: [
        "تصميم تطبيق Flutter و BLoC لتصفح الجلسات والتسجيل في الفعاليات.",
        "دمج واجهات REST مع خلفية ABP .NET ومصادقة Firebase مع صلاحيات حسب الدور.",
        "استخدام Firebase Cloud Messaging للإشعارات الفورية.",
        "تحسين سرعة التشغيل وأتمتة البناء الجاهز للمتاجر عبر Azure DevOps CI/CD.",
      ],
      outcome:
        "تطبيق مؤتمر إنتاجي بمصادقة آمنة وإشعارات وخط إطلاق قابل للتكرار.",
      linkLabels: {
        "https://apps.apple.com/us/app/cop16-riyadh/id6717609196": "App Store",
        "https://play.google.com/store/apps/details?id=org.unccdcop16":
          "Google Play",
      },
    },
    engz: {
      title: "إنجز",
      subtitle: "منصة خدمات سيارات ثنائية اللغة",
      period: "BMG · 2020 – 2022",
      summary:
        "تطوير Flutter شامل لخدمات المساعدة على الطريق وتأجير السيارات وغسيل السيارات—مع تحديثات مباشرة للرحلات ودعم العربية والإنجليزية وواجهة RTL.",
      problem:
        "احتاج العملاء إلى طريقة موثوقة لحجز خدمات السيارة وتتبع المساعدة على الطريق بشكل لحظي في مصر.",
      approach: [
        "بناء تدفق المساعدة على الطريق بالكامل: واجهة الحجز، موقع الاستلام، Google Maps، وحالة الرحلة عبر Socket.IO و FCM.",
        "تطوير وحدات التأجير والغسيل مع الفلاتر والتحقق من مناطق التغطية عبر GeoJSON والجدولة.",
        "إدارة إعداد الإطلاق وتدفقات المحفظة والدفع ومصادقة OTP ودردشة الدعم داخل التطبيق.",
      ],
      outcome:
        "إطلاق ميزات منصة ثنائية اللغة على Flutter باستخدام Clean Architecture و BLoC.",
      linkLabels: {
        "https://engzserviceseg.com/": "الموقع",
        "https://apps.apple.com/us/app/engz-services-rental-more/id6756385458":
          "App Store",
        "https://play.google.com/store/apps/details?id=com.engzserviceseg.app":
          "Google Play",
      },
    },
  },
};
