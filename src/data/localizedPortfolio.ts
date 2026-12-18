import type { Language } from "@/types/homepage";
import type { Experience, Project, Skill } from "@/types/portfolio";

type SkillTranslation = Pick<Skill, "category" | "description" | "usageContext">;
type ProjectTranslation = Pick<Project, "category" | "summary"> & {
  caseStudy: Pick<
    Project["caseStudy"],
    "overview" | "need" | "approach" | "contribution" | "knownContext" | "featureGroups" | "gallery"
  >;
};
type ExperienceTranslation = Pick<
  Experience,
  "title" | "organization" | "description" | "period" | "status" | "details"
>;

const englishSkills: Record<string, SkillTranslation> = {
  "Next.js": {
    category: "Frontend development",
    description: "The App Router structures the portfolio homepage and application shell.",
    usageContext: "Portfolio routing and page rendering.",
  },
  React: {
    category: "Frontend development",
    description: "React components separate the Hero, About, and interactive elements.",
    usageContext: "UI composition and local interaction state.",
  },
  TypeScript: {
    category: "Frontend development",
    description: "Types define contracts for content and component props.",
    usageContext: "Portfolio data and component implementation.",
  },
  Motion: {
    category: "UI and motion",
    description: "Motion powers gestures, reveals, and spring responses.",
    usageContext: "Drag, tilt, typing, and stateful interactions.",
  },
  "Tailwind CSS": {
    category: "Styling and workflow",
    description: "Tailwind CSS is part of the styling pipeline in RW KITA and StagePass.",
    usageContext: "Base styles and frontend styling configuration.",
  },
  CSS: {
    category: "Styling and workflow",
    description: "CSS defines visual tokens, layouts, and ambient keyframes.",
    usageContext: "Sage design system and decorative animation.",
  },
  JavaScript: {
    category: "Programming languages",
    description: "JavaScript is used in the Express backend implementation.",
    usageContext: "Backend routes, services, controllers, and scripts.",
  },
  "Node.js": {
    category: "Backend development",
    description: "The Node.js runtime runs the backend REST API.",
    usageContext: "Express server and database access.",
  },
  Express: {
    category: "Backend development",
    description: "Express provides REST APIs for the web applications.",
    usageContext: "Authentication, application data, services, and frontend integration.",
  },
  MySQL: {
    category: "Databases",
    description: "MySQL stores data for database-backed web applications.",
    usageContext: "Community services, events, tickets, and orders.",
  },
  Midtrans: {
    category: "Backend integration",
    description: "Midtrans is used in the StagePass payment flow.",
    usageContext: "Snap payment initialization and payment webhooks.",
  },
  GitHub: {
    category: "Tools and workflow",
    description: "GitHub hosts and shares project repositories.",
    usageContext: "Source control and project publishing.",
  },
};

const englishProjects: Record<Project["slug"], ProjectTranslation> = {
  "rw-kita": {
    category: "Internship project · Kominfo ASTIK",
    summary:
      "A multi-community microsite for neighborhood information and administration.",
    caseStudy: {
      overview:
        "RW KITA is a multi-community microsite for neighborhood information and administration. Developed during my internship at Kominfo, it helps residents and administrators access information and manage administrative services through a more structured digital system.",
      need:
        "Bring neighborhood information and resident administrative services together in a portal that can support multiple communities.",
      approach:
        "Develop an integrated frontend and backend for public pages, resident services, and community content and data management.",
      contribution:
        "I handled end-to-end development of RW KITA during my internship, covering frontend, backend, and system integration based on the implemented project.",
      knownContext: [
        "Internship project · Kominfo ASTIK",
        "Multi-community approach",
        "End-to-end project development",
      ],
      featureGroups: [
        {
          status: "implemented",
          items: [
            "Public portal for community profiles, resident information, news, official documents, local potential, and small businesses.",
            "Resident feedback and administrative requests, including status tracking and application documents.",
            "Role-based dashboards for residents, administrators, and admins to manage content, resident data, demographics, and schedules.",
          ],
        },
      ],
      gallery: [
        {
          src: "/images/projects/rw-kita/rw-kita-01-neighborhood-microsite.png",
          alt: "RW KITA homepage showing the neighborhood identity and digital services.",
          label: "Neighborhood Microsite",
          note: "A digital platform presenting neighborhood identity and essential information in one accessible space.",
        },
        {
          src: "/images/projects/rw-kita/rw-kita-02-community-information.png",
          alt: "RW KITA community information page showing neighborhood announcements and updates.",
          label: "Community Information",
          note: "Bringing community announcements, news, and neighborhood updates together.",
        },
        {
          src: "/images/projects/rw-kita/rw-kita-03-user-authentication.png",
          alt: "RW KITA login and registration interface.",
          label: "User Authentication",
          note: "A dedicated login and registration interface for accessing RW KITA.",
        },
      ],
    },
  },
  stagepass: {
    category: "Personal project",
    summary:
      "A personal event ticketing platform exploring event management, tickets, application structure, and user experience.",
    caseStudy: {
      overview:
        "StagePass is an event ticketing platform I designed and developed independently as a personal project. It explores event and ticket management, with a focus on system functionality, application structure, and user experience.",
      need:
        "Connect event discovery, ticket booking, payment, and ticket validation in one web application flow.",
      approach:
        "A Next.js frontend communicates with an Express REST API and MySQL database. The source also includes Midtrans payment integration and ticket issuance and check-in flows.",
      contribution:
        "I designed and developed StagePass independently as a personal project.",
      knownContext: ["Personal project", "Demo available · In development"],
      featureGroups: [
        {
          status: "implemented",
          items: [
            "Event discovery and detail pages.",
            "Registration, sign-in, and customer session checks.",
            "Ticket reservations, order creation, and order history.",
            "Midtrans payment flow and ticket issuance after successful payment.",
            "Admin event and ticket-category management; staff/admin ticket check-in by QR code or manual code.",
          ],
        },
        {
          status: "in-progress",
          items: [],
          note: "The project is still in development; implementation and testing are ongoing.",
        },
        {
          status: "planned",
          items: [],
          note: "The next feature roadmap has not been confirmed.",
        },
      ],
      gallery: [
        {
          src: "/images/projects/stagepass/stagepass-01-event-discovery.png",
          alt: "StagePass homepage for discovering upcoming concerts and events.",
          label: "Event Discovery",
          note: "Discover upcoming concerts and explore events through a seamless digital experience.",
        },
        {
          src: "/images/projects/stagepass/stagepass-02-event-details-tickets.png",
          alt: "StagePass event browsing page showing event information and ticket options.",
          label: "Event & Ticket Selection",
          note: "Explore event details and available ticket options in one streamlined interface.",
        },
        {
          src: "/images/projects/stagepass/stagepass-03-login-registration.png",
          alt: "StagePass login and registration interface.",
          label: "Login & Registration",
          note: "A simple and intuitive authentication experience for StagePass users.",
        },
      ],
    },
  },
};

const englishExperience: Record<string, ExperienceTranslation> = {
  "education-rpl": {
    title: "Software Engineering (RPL)",
    organization: "SMK Taruna Bhakti",
    description: "Studying Software Engineering (RPL) at SMK Taruna Bhakti.",
    period: "Expected graduation · 2027",
    status: "Currently studying",
    details: [
      "School: SMK Taruna Bhakti.",
      "Study program: Software Engineering (RPL).",
      "Status: Currently studying.",
      "Expected graduation: 2027.",
    ],
  },
  "internship-kominfo": {
    title: "Internship",
    organization: "Kominfo · ASTIK Division",
    description:
      "Completing an internship with Kominfo’s ASTIK Division, contributing to web application development and digital service quality testing.",
    period: "27 July 2026 — 27 January 2027",
    status: "Ongoing",
    details: [
      "RW KITA development — handled end-to-end development, including frontend, backend, and system integration.",
      "Quality assurance testing — tested a government AI service and several websites.",
      "Quality assurance testing — documented bugs and prepared test reports.",
    ],
  },
  "development-rw-kita": {
    title: "RW KITA",
    organization: "RW KITA",
    description:
      "A multi-community microsite for neighborhood information and administration, developed during my Kominfo internship.",
    period: null,
    status: "Internship project · End-to-end development",
    details: [
      "Handled end-to-end development of RW KITA.",
      "Covered frontend, backend, and system integration.",
      "Developed during an internship with Kominfo’s ASTIK Division.",
    ],
  },
  "qa-testing": {
    title: "Quality assurance testing",
    organization: "Kominfo · ASTIK Division",
    description:
      "Tested a government AI service and several websites during my internship.",
    period: null,
    status: "During internship",
    details: [
      "Tested a government AI service and several websites.",
      "Documented bug findings.",
      "Prepared test reports.",
    ],
  },
  "development-stagepass": {
    title: "StagePass",
    organization: "StagePass",
    description:
      "An event ticketing platform I designed and developed independently as a personal project; a demo is available while development continues.",
    period: null,
    status: "Personal project · Demo available · In development",
    details: [
      "Designed and developed independently as a personal project.",
      "A demo is available; implementation and testing are still being refined.",
    ],
  },
  "development-my-portfolio": {
    title: "MY-PORTFOLIO",
    organization: "MY-PORTFOLIO",
    description:
      "A personal developer portfolio featuring my identity, education, experience, skills, projects, and interactive experiments.",
    period: null,
    status: "Personal project",
    details: [
      "A space to introduce my journey and projects.",
      "Built with interactive, responsive React components that support keyboard input and reduced motion.",
    ],
  },
};

export function getLocalizedSkills(skills: readonly Skill[], language: Language) {
  if (language === "id") {
    return skills;
  }

  return skills.map((skill) => ({
    ...skill,
    ...englishSkills[skill.name],
  }));
}

export function getLocalizedProjects(projects: readonly Project[], language: Language) {
  if (language === "id") {
    return projects;
  }

  return projects.map((project) => {
    const translation = englishProjects[project.slug];
    return {
      ...project,
      category: translation.category,
      summary: translation.summary,
      caseStudy: {
        ...project.caseStudy,
        ...translation.caseStudy,
      },
    };
  });
}

export function getLocalizedExperience(
  experience: readonly Experience[],
  language: Language,
) {
  if (language === "id") {
    return experience;
  }

  return experience.map((milestone) => ({
    ...milestone,
    ...englishExperience[milestone.id],
  }));
}
