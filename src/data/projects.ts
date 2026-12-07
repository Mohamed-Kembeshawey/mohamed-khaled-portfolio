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
      "Core mobile engineering for a multi-app digital addressing ecosystem—create shareable place identities, control guest access, and support delivery workflows with custom map layers and road snapping.",
    problem:
      "Users and drivers needed reliable digital addresses with clear map context, controlled sharing, and accurate placement on the road network—not just a raw GPS pin.",
    approach: [
      "Built core mobile flows for address registration, guest sharing, and approval-based driver access across a multi-application ecosystem.",
      "Implemented Esri/ArcGIS point, polyline, and polygon layers for addresses, coverage, and delivery areas.",
      "Added road snapping, road drawing, and road tracking for field capture and real-time route visualization.",
      "Supported production releases on the Apple App Store and Google Play Store.",
    ],
    outcome:
      "Wenak is live for users on iOS and Android with a public product presence at wenak.app.",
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
    subtitle: "Government vegetation + enterprise field operations",
    period: "Tec Solution Group · 2022 – Present",
    tags: ["Offline-first", "ArcGIS", "Firestore", "Clean Architecture"],
    summary:
      "Field-ready Flutter systems for vegetation initiatives and multi-site operations—offline storage, GIS layers, analytics, and conflict-aware real-time sync.",
    problem:
      "Field teams work in low-connectivity conditions and need trustworthy maps, durable local data, and safe multi-user updates.",
    approach: [
      "Delivered offline-first architecture with Hive for vegetation program workflows across Saudi regions.",
      "Integrated ArcGIS Maps SDK with custom polygon and point layers for zones and planting sites.",
      "Designed Firestore synchronization with conflict-resolution strategies for concurrent edits.",
      "Added GraphQL fetching, report export, Crashlytics, and Analytics for production health.",
    ],
    outcome:
      "Modular Clean Architecture / MVVM codebases suitable for government and enterprise field use.",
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
    subtitle: "National Center for Vegetation Development",
    period: "Tec Solution Group · 2022 – Present",
    tags: ["Flutter", "BLoC", "FCM", "CI/CD"],
    summary:
      "Conference mobile experience for sessions, registration, and push notifications—shipped through Azure DevOps pipelines for iOS and Android.",
    problem:
      "Attendees needed a reliable mobile companion for schedules and timely updates during a high-visibility event.",
    approach: [
      "Architected Flutter + BLoC app for browsing sessions and registering for events.",
      "Integrated REST APIs (ABP .NET) with Firebase Auth and role-based access.",
      "Used FCM for real-time notifications.",
      "Improved launch performance and automated store-ready builds with Azure DevOps CI/CD.",
    ],
    outcome:
      "Production conference app with secure auth, notifications, and a repeatable release pipeline.",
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
      "End-to-end Flutter product work for roadside assistance, rental, and car wash booking—with real-time trip updates and Arabic/English RTL support.",
    problem:
      "Customers needed a trustworthy way to book car services and track roadside assistance in real time across Egypt.",
    approach: [
      "Owned winch/roadside flow: booking UI, GPS pickup, Google Maps, Socket.IO + FCM status updates.",
      "Built rental and car-wash modules with filters, GeoJSON coverage validation, and scheduling.",
      "Owned release configuration, wallet/payment flows, OTP auth, and in-app support chat.",
    ],
    outcome:
      "Shipped bilingual production marketplace features on Flutter with Clean Architecture and BLoC.",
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
