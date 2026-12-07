export const en = {
  meta: {
    title: "Mohamed Khaled — Senior Mobile Engineer",
    titleTemplate: "%s · Mohamed Khaled",
    description:
      "Senior Mobile Engineer focused on Flutter, GIS mapping, offline-first apps, and production releases on iOS and Android. Based in Riyadh. Open to roles in KSA, the GCC, Europe, and remote.",
  },
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
    hire: "Get in touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    langEn: "EN",
    langAr: "AR",
  },
  hero: {
    firstName: "Mohamed",
    lastName: "Khaled",
    fullName: "Mohamed Khaled",
    eyebrow: "Senior Mobile Engineer",
    role: "Mobile App Developer",
    blurb:
      "I build Flutter apps for public-sector and enterprise teams—GIS maps, offline-first field systems, and production releases on iOS and Android.",
    viewWork: "View selected work",
    contact: "Contact",
    downloadCv: "Download CV",
    photoAlt: "Mohamed Khaled",
  },
  work: {
    eyebrow: "Selected work",
    title: "Flutter products with maps, sync, and full release ownership.",
    caseStudy: "Case study",
  },
  about: {
    eyebrow: "About",
    title: "6+ years shipping mobile products used in real field conditions.",
    p1: "Based in Riyadh. I help public-sector, enterprise, and consumer teams ship Flutter apps—especially when the hard parts are maps, offline work, real-time updates, and clean App Store and Google Play releases.",
    p2: "I am currently deepening advanced Flutter practice and expanding into native Android with Kotlin and Jetpack Compose.",
    focusTitle: "Focus areas",
    focus: [
      "Flutter and Dart architecture for production apps",
      "ArcGIS, Google Maps, and GeoJSON field systems",
      "Offline-first storage and conflict-aware sync",
      "Firebase, REST, GraphQL, and Socket.IO",
      "CI/CD with App Store and Google Play releases",
    ],
  },
  contact: {
    eyebrow: "Contact",
    title:
      "Open to Senior Flutter and Mobile roles in KSA, the GCC, Europe, and remote.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    phone: "Phone",
    cv: "CV",
    downloadPdf: "Download PDF",
  },
  footer: {
    rights: "© 2026 Mohamed Khaled Farouk Hussein",
    location: "Riyadh · Mobile App Developer",
  },
  caseStudy: {
    back: "All work",
    eyebrow: "Case study",
    problem: "Problem",
    approach: "Approach",
    outcome: "Outcome",
    cta: "Want a short architecture walkthrough? Email",
  },
  projects: {
    wenak: {
      title: "Wenak",
      subtitle: "Digital addressing platform (formerly MAKANI)",
      period: "Tec Solution Group · 2022 – Present",
      summary:
        "Core mobile engineering for a multi-app digital addressing platform—shareable place identities, guest access controls, delivery workflows, custom map layers, and road snapping.",
      problem:
        "Users and drivers needed reliable digital addresses with clear map context, controlled sharing, and accurate placement on the road network—not just a raw GPS pin.",
      approach: [
        "Built core mobile flows for address registration, guest sharing, and approval-based driver access.",
        "Implemented Esri ArcGIS point, polyline, and polygon layers for addresses, coverage, and delivery areas.",
        "Added road snapping, road drawing, and road tracking for field capture and live route visualization.",
        "Supported production releases on the App Store and Google Play.",
      ],
      outcome:
        "Wenak is live on iOS and Android, with a public product presence at wenak.app.",
      linkLabels: {
        "https://wenak.app": "Website",
        "https://apps.apple.com/us/app/wenak/id6812230791": "App Store",
        "https://play.google.com/store/apps/details?id=app.wenak.user":
          "Google Play",
      },
    },
    "tashjeer-mms": {
      title: "Tashjeer & MMS",
      subtitle: "National vegetation programs and enterprise field operations",
      period: "Tec Solution Group · 2022 – Present",
      summary:
        "Field-ready Flutter systems for vegetation initiatives and multi-site operations—offline storage, GIS layers, analytics, and conflict-aware real-time sync.",
      problem:
        "Field teams often work with weak connectivity and need trustworthy maps, durable local data, and safe multi-user updates.",
      approach: [
        "Delivered offline-first architecture with Hive for vegetation program workflows across Saudi regions.",
        "Integrated ArcGIS Maps SDK with custom polygon and point layers for zones and planting sites.",
        "Designed Firestore sync with conflict-resolution strategies for concurrent edits.",
        "Added GraphQL fetching, report export, Crashlytics, and Analytics for production monitoring.",
      ],
      outcome:
        "Modular Clean Architecture and MVVM codebases suited to public-sector and enterprise field use.",
      linkLabels: {
        "https://apps.apple.com/us/app/tashjeer/id6751226648":
          "App Store (Tashjeer)",
        "https://play.google.com/store/apps/details?id=com.ncvc.tashjeer":
          "Google Play (Tashjeer)",
      },
    },
    cop16: {
      title: "COP16 Conference App",
      subtitle: "National Center for Vegetation Cover",
      period: "Tec Solution Group · 2022 – Present",
      summary:
        "Conference mobile experience for sessions, registration, and push notifications—shipped through Azure DevOps pipelines for iOS and Android.",
      problem:
        "Attendees needed a reliable mobile companion for schedules and timely updates during a high-visibility event.",
      approach: [
        "Architected a Flutter and BLoC app for browsing sessions and event registration.",
        "Integrated REST APIs with an ABP .NET backend and Firebase Authentication with role-based access.",
        "Used Firebase Cloud Messaging for real-time notifications.",
        "Improved launch performance and automated store-ready builds with Azure DevOps CI/CD.",
      ],
      outcome:
        "A production conference app with secure auth, notifications, and a repeatable release pipeline.",
      linkLabels: {
        "https://apps.apple.com/us/app/cop16-riyadh/id6717609196": "App Store",
        "https://play.google.com/store/apps/details?id=org.unccdcop16":
          "Google Play",
      },
    },
    engz: {
      title: "Engz",
      subtitle: "Bilingual car-care marketplace",
      period: "BMG · 2020 – 2022",
      summary:
        "End-to-end Flutter work for roadside assistance, car rental, and car wash booking—with live trip updates and Arabic/English RTL support.",
      problem:
        "Customers needed a trustworthy way to book car services and track roadside assistance in real time across Egypt.",
      approach: [
        "Built the roadside assistance flow end to end: booking UI, GPS pickup, Google Maps, and live status via Socket.IO and FCM.",
        "Developed rental and car-wash modules with filters, GeoJSON coverage checks, and scheduling.",
        "Owned release setup, wallet and payment flows, OTP authentication, and in-app support chat.",
      ],
      outcome:
        "Shipped bilingual marketplace features on Flutter with Clean Architecture and BLoC.",
      linkLabels: {
        "https://engzserviceseg.com/": "Website",
        "https://apps.apple.com/us/app/engz-services-rental-more/id6756385458":
          "App Store",
        "https://play.google.com/store/apps/details?id=com.engzserviceseg.app":
          "Google Play",
      },
    },
  },
};

export type Dictionary = typeof en;
export type ProjectSlug = keyof Dictionary["projects"];

export function getProjectCopy(dict: Dictionary, slug: string) {
  if (slug in dict.projects) {
    return dict.projects[slug as ProjectSlug];
  }
  return undefined;
}
