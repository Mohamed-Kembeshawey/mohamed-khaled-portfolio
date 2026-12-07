import { projects as projectData } from "@/data/projects";

export const en = {
  meta: {
    title: "Mohamed Khaled — Senior Mobile Engineer",
    titleTemplate: "%s · Mohamed Khaled",
    description:
      "Senior Mobile Engineer specializing in Flutter, GIS/maps, offline-first apps, and production iOS/Android releases. Based in Riyadh. Open to KSA, GCC, Europe, and remote.",
  },
  nav: {
    work: "Work",
    about: "About",
    contact: "Contact",
    hire: "Hire me",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    langEn: "EN",
    langAr: "AR",
  },
  hero: {
    eyebrow: "Senior Mobile Engineer",
    role: "Mobile App Developer",
    blurb:
      "Flutter specialist for government and enterprise products—GIS maps, offline-first field systems, and production releases on iOS and Android.",
    viewWork: "View selected work",
    contact: "Contact",
    downloadCv: "Download CV",
    photoAlt: "Mohamed Khaled",
  },
  work: {
    eyebrow: "Selected work",
    title:
      "Production Flutter systems with maps, sync, and release ownership.",
    caseStudy: "Case study",
  },
  about: {
    eyebrow: "About",
    title:
      "6+ years shipping mobile products people actually use in the field.",
    p1: "Based in Riyadh. I build Flutter applications for government, enterprise, and consumer teams—especially when the hard parts are maps, offline work, real-time updates, and getting builds into the stores cleanly.",
    p2: "Currently deepening advanced Flutter practice and expanding into native Android with Kotlin and Jetpack Compose.",
    focusTitle: "Focus areas",
    focus: [
      "Flutter + Dart production architecture",
      "ArcGIS / Google Maps / GeoJSON field systems",
      "Offline-first storage and conflict-aware sync",
      "Firebase, REST, GraphQL, Socket.IO",
      "CI/CD, App Store, and Google Play releases",
    ],
  },
  contact: {
    eyebrow: "Contact",
    title:
      "Open to Senior Flutter and Mobile roles in KSA, GCC, Europe, and remote.",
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
    cta: "Want the architecture walkthrough or a short Loom demo? Email",
  },
  projects: Object.fromEntries(
    projectData.map((project) => [
      project.slug,
      {
        title: project.title,
        subtitle: project.subtitle,
        period: project.period,
        summary: project.summary,
        problem: project.problem,
        approach: project.approach,
        outcome: project.outcome,
        linkLabels: Object.fromEntries(
          (project.links ?? []).map((link) => [link.href, link.label]),
        ),
      },
    ]),
  ) as Record<
    string,
    {
      title: string;
      subtitle: string;
      period: string;
      summary: string;
      problem: string;
      approach: string[];
      outcome: string;
      linkLabels: Record<string, string>;
    }
  >,
};

export type Dictionary = typeof en;
