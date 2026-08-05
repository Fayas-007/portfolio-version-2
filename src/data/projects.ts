export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  technologies: string[];
  description: string;
  proof: string;
  previewSrc: string;
  posterSrc?: string;
  previewAlt: string;
  githubHref?: string;
  githubLabel?: string;
  demoHref?: string;
  demoLabel?: string;
  theme: "events" | "jobs" | "gym" | "hotel" | "restaurant";
};

export const projects: Project[] = [
  {
    index: "01",
    title: "STAR EVENTS",
    category: "EVENT MANAGEMENT SYSTEM",
    year: "2026",
    technologies: ["ASP.NET Core MVC", "EF Core", "SQL Server", "QR Tickets"],
    description:
      "An event management platform for organisers, ticket booking, payments, role management and QR-based ticket validation.",
    proof: "Shows full-stack .NET MVC work, relational data modelling, payment flow planning and event-ticket operations.",
    previewSrc: "/images/projects/StarEvents.png",
    previewAlt: "Star Events event management system preview",
    githubHref: "https://github.com/mohamedfayas/StarEvents",
    githubLabel: "GitHub",
    theme: "events"
  },
  {
    index: "02",
    title: "BRIGHTPATH",
    category: "JOB FINDER APPLICATION",
    year: "2026",
    technologies: ["React", "Job Search", "Employer Portal", "Application Tracking"],
    description:
      "A job finder application with role discovery, employer job posting, applicant review and application tracking workflows.",
    proof: "Shows career-platform UX, two-sided user flows and a clean hiring workspace designed around fast decision making.",
    previewSrc: "/images/projects/BrightPath.png",
    previewAlt: "BrightPath job finder application preview",
    githubHref: "https://github.com/mohamedfayas/BrightPath",
    githubLabel: "GitHub",
    demoHref: "https://brightpath-job-finder.vercel.app/",
    demoLabel: "Live Demo",
    theme: "jobs"
  },
  {
    index: "03",
    title: "CHAMPIONSGYM",
    category: "GYM WEBSITE",
    year: "2025",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    description:
      "A gym web platform with landing content, pricing, memberships, shop pages, order flows and member account navigation.",
    proof: "Shows multi-page product thinking, ecommerce-style flows and customer-facing membership UX.",
    previewSrc: "/videos/projects/Gym-gif.gif",
    posterSrc: "/images/projects/Gym-poster.png",
    previewAlt: "ChampionsGym website preview",
    githubHref: "https://github.com/mohamedfayas/ChampionsGym",
    githubLabel: "GitHub",
    theme: "gym"
  },
  {
    index: "04",
    title: "REGION CRUST",
    category: "HOTEL BOOKING SYSTEM",
    year: "2025",
    technologies: ["PHP", "MySQL", "Reservations", "Responsive UI"],
    description:
      "A hotel reservation website for browsing room content, starting bookings, submitting feedback and navigating hotel information.",
    proof: "Shows booking UX, reservation flow planning and hospitality-focused interface design.",
    previewSrc: "/videos/projects/regio-crust.gif",
    posterSrc: "/images/projects/regio-crust-poster.png",
    previewAlt: "The Region Crust Hotels booking website preview",
    githubHref: "https://github.com/mohamedfayas/Region-Crust",
    githubLabel: "GitHub",
    theme: "hotel"
  },
  {
    index: "05",
    title: "SIGNATURE CUISINE",
    category: "RESTAURANT SYSTEM",
    year: "2025",
    technologies: ["PHP", "MySQL", "Ordering", "Reservations"],
    description:
      "A restaurant website with menu discovery, reservations, customer orders, feedback, wishlist and account actions.",
    proof: "Shows food-ordering journeys, navigation depth and customer service features in one flow.",
    previewSrc: "/videos/projects/Res-gif.gif",
    posterSrc: "/images/projects/Res-poster.png",
    previewAlt: "Signature Cuisine restaurant website preview",
    githubHref: "https://github.com/mohamedfayas/Signature-Cuisine",
    githubLabel: "GitHub",
    theme: "restaurant"
  }
];
