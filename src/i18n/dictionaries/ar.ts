import type { Dictionary } from "./en";

export const ar: Dictionary = {
  meta: {
    title: "محمد خالد — مهندس تطبيقات موبايل أول",
    titleTemplate: "%s · محمد خالد",
    description:
      "مهندس تطبيقات موبايل أول متخصص في Flutter والخرائط ونظم المعلومات الجغرافية والتطبيقات التي تعمل دون اتصال، مع إطلاقات إنتاجية على iOS وAndroid. مقيم في الرياض. منفتح على فرص في السعودية والخليج وأوروبا والعمل عن بُعد.",
  },
  nav: {
    work: "الأعمال",
    about: "نبذة",
    contact: "تواصل",
    hire: "وظّفني",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    langEn: "EN",
    langAr: "ع",
  },
  hero: {
    eyebrow: "مهندس تطبيقات موبايل أول",
    role: "مطوّر تطبيقات موبايل",
    blurb:
      "متخصص Flutter لمنتجات الجهات الحكومية والمؤسسات—خرائط GIS، أنظمة ميدانية تعمل دون اتصال، وإطلاقات إنتاجية على iOS وAndroid.",
    viewWork: "عرض الأعمال المختارة",
    contact: "تواصل",
    downloadCv: "تحميل السيرة الذاتية",
    photoAlt: "محمد خالد",
  },
  work: {
    eyebrow: "أعمال مختارة",
    title:
      "أنظمة Flutter إنتاجية تجمع بين الخرائط والمزامنة ومسؤولية الإطلاق.",
    caseStudy: "دراسة حالة",
  },
  about: {
    eyebrow: "نبذة",
    title:
      "أكثر من 6 سنوات في إطلاق منتجات موبايل يستخدمها الناس فعليًا في الميدان.",
    p1: "مقيم في الرياض. أبني تطبيقات Flutter للجهات الحكومية والمؤسسات والمنتجات الاستهلاكية—خصوصًا عندما تكون التحديات في الخرائط والعمل دون اتصال والتحديثات اللحظية وإيصال البناء إلى المتاجر بسلاسة.",
    p2: "أعمل حاليًا على تعميق ممارسات Flutter المتقدمة والتوسع في Android الأصلي عبر Kotlin وJetpack Compose.",
    focusTitle: "مجالات التركيز",
    focus: [
      "هندسة Flutter وDart للإنتاج",
      "ArcGIS / Google Maps / GeoJSON للأنظمة الميدانية",
      "تخزين يعمل دون اتصال ومزامنة تراعي التعارض",
      "Firebase وREST وGraphQL وSocket.IO",
      "CI/CD وإطلاقات App Store وGoogle Play",
    ],
  },
  contact: {
    eyebrow: "تواصل",
    title:
      "منفتح على أدوار Flutter وموبايل أول في السعودية والخليج وأوروبا وعن بُعد.",
    email: "البريد",
    linkedin: "لينكدإن",
    github: "GitHub",
    phone: "الهاتف",
    cv: "السيرة الذاتية",
    downloadPdf: "تحميل PDF",
  },
  footer: {
    rights: "© 2026 محمد خالد فاروق حسين",
    location: "الرياض · مطوّر تطبيقات موبايل",
  },
  caseStudy: {
    back: "كل الأعمال",
    eyebrow: "دراسة حالة",
    problem: "المشكلة",
    approach: "النهج",
    outcome: "النتيجة",
    cta: "تريد شرحًا معماريًا أو عرضًا قصيرًا؟ راسلني على",
  },
  projects: {
    wenak: {
      title: "وينَك",
      subtitle: "منصة عناوين رقمية (سابقًا مكاني)",
      period: "Tec Solution Group · 2022 – الآن",
      summary:
        "هندسة الموبايل الأساسية لمنظومة عناوين رقمية متعددة التطبيقات—إنشاء هويات مكانية قابلة للمشاركة، التحكم في وصول الضيوف، ودعم تدفقات التوصيل بطبقات خرائط مخصصة وربط الإحداثيات بالطريق.",
      problem:
        "احتاج المستخدمون والسائقون إلى عناوين رقمية موثوقة مع سياق خرائطي واضح ومشاركة مضبوطة ووضع دقيق على شبكة الطرق—وليس مجرد إحداثيات GPS خام.",
      approach: [
        "بناء تدفقات الموبايل الأساسية لتسجيل العنوان ومشاركة الضيوف وموافقة وصول سائق التوصيل عبر منظومة متعددة التطبيقات.",
        "تنفيذ طبقات Esri/ArcGIS للنقاط والخطوط والمضلعات للعناوين ومناطق التغطية ومناطق التوصيل.",
        "إضافة ربط الإحداثيات بالطريق ورسم وتتبع الطرق للالتقاط الميداني وتصور المسارات لحظيًا.",
        "دعم إطلاقات الإنتاج على Apple App Store وGoogle Play.",
      ],
      outcome:
        "وينَك متاح للمستخدمين على iOS وAndroid مع حضور منتج عام على wenak.app.",
      linkLabels: {
        "https://wenak.app": "الموقع",
        "https://apps.apple.com/us/app/wenak/id6812230791": "App Store",
        "https://play.google.com/store/apps/details?id=app.wenak.user":
          "Google Play",
      },
    },
    "tashjeer-mms": {
      title: "تشجير و MMS",
      subtitle: "مبادرات تشجير حكومية وعمليات ميدانية مؤسسية",
      period: "Tec Solution Group · 2022 – الآن",
      summary:
        "أنظمة Flutter جاهزة للميدان لمبادرات الغطاء النباتي والعمليات متعددة المواقع—تخزين دون اتصال، طبقات GIS، تحليلات، ومزامنة لحظية تراعي التعارض.",
      problem:
        "تعمل الفرق الميدانية في ظروف اتصال ضعيف وتحتاج خرائط موثوقة وبيانات محلية ثابتة وتحديثات آمنة متعددة المستخدمين.",
      approach: [
        "تسليم بنية تعمل دون اتصال مع Hive لتدفقات برامج التشجير عبر مناطق السعودية.",
        "دمج ArcGIS Maps SDK مع طبقات مضلعات ونقاط مخصصة للمناطق ومواقع الزراعة.",
        "تصميم مزامنة Firestore مع استراتيجيات حل التعارض للتعديلات المتزامنة.",
        "إضافة GraphQL وتصدير التقارير وCrashlytics وAnalytics لصحة الإنتاج.",
      ],
      outcome:
        "قواعد كود معيارية بـ Clean Architecture / MVVM مناسبة للاستخدام الحكومي والمؤسسي في الميدان.",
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
        "تجربة موبايل للمؤتمر تشمل الجلسات والتسجيل والإشعارات الفورية—مع إطلاق عبر خطوط Azure DevOps لـ iOS وAndroid.",
      problem:
        "احتاج الحضور إلى رفيق موبايل موثوق للجداول والتحديثات في الوقت المناسب خلال فعالية عالية الظهور.",
      approach: [
        "هندسة تطبيق Flutter + BLoC لتصفح الجلسات والتسجيل في الفعاليات.",
        "دمج REST APIs (ABP .NET) مع Firebase Auth وصلاحيات حسب الدور.",
        "استخدام FCM للإشعارات اللحظية.",
        "تحسين أداء الإطلاق وأتمتة البناء الجاهز للمتاجر عبر Azure DevOps CI/CD.",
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
      subtitle: "سوق خدمات سيارات ثنائي اللغة",
      period: "BMG · 2020 – 2022",
      summary:
        "عمل Flutter من الطرف إلى الطرف لخدمات المساعدة على الطريق والتأجير وغسيل السيارات—مع تحديثات الرحلة لحظيًا ودعم العربية/الإنجليزية وRTL.",
      problem:
        "احتاج العملاء إلى طريقة موثوقة لحجز خدمات السيارة وتتبع المساعدة على الطريق لحظيًا في مصر.",
      approach: [
        "امتلاك تدفق الونش/المساعدة على الطريق: واجهة الحجز، موقع الاستلام، Google Maps، وتحديثات Socket.IO + FCM.",
        "بناء وحدات التأجير والغسيل مع فلاتر وتحقق تغطية GeoJSON وجدولة.",
        "امتلاك إعداد الإطلاق وتدفقات المحفظة/الدفع ومصادقة OTP ودردشة الدعم داخل التطبيق.",
      ],
      outcome:
        "إطلاق ميزات سوق إنتاجية ثنائية اللغة على Flutter مع Clean Architecture وBLoC.",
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
