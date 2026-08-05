const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

const checks = [
  {
    file: "src/styles.css",
    minBytes: 90000,
    includes: [
      ".projects-flow-frame",
      ".project-panel",
      ".project-preview",
      ".project-content",
      ".site-footer",
      ".footer-marquee",
      ".footer-brand-panel",
      "transform: translateY(0) !important",
      "@keyframes footer-marquee",
      "@keyframes hero-zoom-out"
    ],
    excludes: ["prefers-reduced-motion: reduce", "animation-duration: 0.001ms"]
  },
  {
    file: "src/hooks/useReducedMotion.ts",
    includes: ["return false"],
    excludes: ["prefers-reduced-motion: reduce"]
  },
  {
    file: "src/components/Projects.tsx",
    includes: ["useGSAPContext", "gsap.timeline", "ScrollTrigger", "projects-flow-frame"]
  },
  {
    file: "src/components/Hero.tsx",
    includes: ["useGSAPContext", "gsap.fromTo", "about-hero-media img"]
  },
  {
    file: "src/components/Footer.tsx",
    includes: ["useGSAPContext", "footer-marquee", "footer-brand-panel", "footer-brand-track span"],
    excludes: ["yPercent: 100"]
  },
  {
    file: "src/components/HomeCredentials.tsx",
    includes: [
      "const techTimeline = gsap.timeline",
      "const educationTimeline = gsap.timeline",
      ".about-tech-card div span",
      ".about-education-row",
      "toggleActions: \"restart none none reverse\""
    ]
  },
  {
    file: "src/components/AboutTypography.tsx",
    includes: [
      "const techTimeline = gsap.timeline",
      "const educationTimeline = gsap.timeline",
      ".about-tech-card div span",
      ".about-education-row",
      "toggleActions: \"restart none none reverse\""
    ]
  }
];

const errors = [];

for (const check of checks) {
  const absolutePath = path.join(root, check.file);

  if (!fs.existsSync(absolutePath)) {
    errors.push(`${check.file} is missing.`);
    continue;
  }

  const content = fs.readFileSync(absolutePath, "utf8");
  const bytes = Buffer.byteLength(content, "utf8");

  if (check.minBytes && bytes < check.minBytes) {
    errors.push(`${check.file} is ${bytes} bytes; expected at least ${check.minBytes}. The full stylesheet may have been overwritten.`);
  }

  for (const snippet of check.includes ?? []) {
    if (!content.includes(snippet)) {
      errors.push(`${check.file} is missing required snippet: ${snippet}`);
    }
  }

  for (const snippet of check.excludes ?? []) {
    if (content.includes(snippet)) {
      errors.push(`${check.file} contains blocked snippet: ${snippet}`);
    }
  }
}

if (errors.length > 0) {
  console.error("\nSite guard failed. The portfolio may have lost critical styling or animation code:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  console.error("\nRestore the full file before running the site.\n");
  process.exit(1);
}

console.log("Site guard passed: styling and animation hooks look intact.");
