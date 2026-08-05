export type Capability = {
  number: string;
  keyword: string;
  title: string;
  description: string;
};

export const capabilities: Capability[] = [
  {
    number: "01",
    keyword: "RESEARCH",
    title: "RESEARCH & DEFINE",
    description: "Understanding the user, the problem and the required outcome."
  },
  {
    number: "02",
    keyword: "SYSTEM",
    title: "DESIGN THE SYSTEM",
    description: "Planning components, data flow, APIs and application structure."
  },
  {
    number: "03",
    keyword: "INTERFACE",
    title: "BUILD THE INTERFACE",
    description: "Creating responsive and accessible React experiences."
  },
  {
    number: "04",
    keyword: "LOGIC",
    title: "CONNECT THE LOGIC",
    description: "Developing APIs, authentication, databases and business logic."
  },
  {
    number: "05",
    keyword: "DATA",
    title: "ANALYSE THE DATA",
    description: "Turning application data into useful dashboards and decisions."
  },
  {
    number: "06",
    keyword: "REFINE",
    title: "TEST & IMPROVE",
    description: "Finding weaknesses, refining interactions and improving performance."
  }
];
