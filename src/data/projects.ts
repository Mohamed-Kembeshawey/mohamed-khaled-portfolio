export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  tags: string[];
  summary: string;
  problem: string;
  approach: string[];
  outcome: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "wenak",
    title: "Wenak",
    subtitle: "Digital addressing platform (formerly MAKANI)",
    period: "Tec Solution Group · 2022 – Present",
    tags: ["Flutter", "ArcGIS", "Maps", "iOS", "Android"],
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
    links: [
      { label: "Website", href: "https://wenak.app" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/wenak/id6812230791",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=app.wenak.user",
      },
    ],
  },
  {
    slug: "tashjeer-mms",
    title: "Tashjeer & MMS",
    subtitle: "National vegetation programs and enterprise field operations",
    period: "Tec Solution Group · 2022 – Present",
    tags: ["Offline-first", "ArcGIS", "Firestore", "Clean Architecture"],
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
    links: [
      {
        label: "App Store (Tashjeer)",
        href: "https://apps.apple.com/us/app/tashjeer/id6751226648",
      },
      {
        label: "Google Play (Tashjeer)",
        href: "https://play.google.com/store/apps/details?id=com.ncvc.tashjeer",
      },
    ],
  },
  {
    slug: "cop16",
    title: "COP16 Conference App",
    subtitle: "National Center for Vegetation Cover",
    period: "Tec Solution Group · 2022 – Present",
    tags: ["Flutter", "BLoC", "FCM", "CI/CD"],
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
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/cop16-riyadh/id6717609196",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=org.unccdcop16",
      },
    ],
  },
  {
    slug: "engz",
    title: "Engz",
    subtitle: "Bilingual car-care marketplace",
    period: "BMG · 2020 – 2022",
    tags: ["Flutter", "Socket.IO", "Maps", "Payments"],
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
    links: [
      { label: "Website", href: "https://engzserviceseg.com/" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/engz-services-rental-more/id6756385458",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.engzserviceseg.app",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
