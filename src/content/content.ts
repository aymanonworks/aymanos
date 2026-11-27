// Single source of truth for everything shown on the site.
// Filled from Ayman's CV (Nov 2026). Edit here; the UI reads from this file.

export const profile = {
  name: "Ayman Aqeel",
  fullName: "Ayman Aqeel Valakundil",
  role: "Full Stack Developer (MERN-TS)",
  company: { name: "Maqell Tech", title: "Co-founder", since: "Nov 2026" },
  tagline: "I build full-stack apps and clean, fun interfaces.",
  location: "Malappuram, Kerala",
  status: "Open to internships",
  email: "aymanaqeelvk@gmail.com",
  domain: "aymanaqeel.dev",
  summary:
    "3rd-year Integrated MCA student at Rajagiri College of Social Sciences with hands-on experience building full-stack applications using MERN-TypeScript, Next.js and Supabase. I've contributed to paid client projects supporting local agencies with front-end work, use Python for scripting and automation, and actively bring AI tools into my development workflow. I care about clean UI/UX and shipping real, deployed projects. Currently looking for internships in full-stack development and AI-powered automation.",
  languages: [
    { name: "Malayalam", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Conversational" },
    { name: "Arabic", level: "Basic" },
    { name: "French", level: "Basic" },
  ],
};

export const links = [
  { label: "GitHub", url: "https://github.com/Aymanvk" },
  { label: "LinkedIn", url: "https://linkedin.com/in/aymanaqeel" },
  { label: "Instagram", url: "https://instagram.com/ayymaaaann" },
];

export type Project = {
  id: string;
  name: string;
  year: number;
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  live?: string;
  color: string; // used for the file icon and header
};

export const projects: Project[] = [
  {
    id: "aires",
    name: "AIRES — AI Resume Analyzer",
    year: 2025,
    kind: "Full-stack · AI",
    summary:
      "An AI-powered tool that parses uploaded resumes and returns structured ATS compatibility feedback.",
    highlights: [
      "Full-stack app built with React, Node.js, Express and MongoDB that parses resumes and returns structured ATS feedback.",
      "Uses an LLM API to evaluate resumes against job descriptions, producing keyword suggestions and role-fit scores.",
      "Deployed and used within college: analysed 70+ student resumes with actionable feedback on ATS compatibility and skill gaps.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "LLM API"],
    repo: "https://github.com/Aymanvk/aires-ai-resume-analyzer",
    color: "#0d4a3d",
  },
  {
    id: "bizcod",
    name: "Bizcod Bookstore",
    year: 2022,
    kind: "E-commerce",
    summary:
      "A fully responsive e-commerce bookstore site built from scratch, live on GitHub Pages.",
    highlights: [
      "Designed and built from scratch with HTML, CSS, JavaScript and PHP.",
      "Product catalogue with pricing tiers, a testimonials section and a PHP contact/order form with email integration.",
      "Reached 120+ buyers, facilitating book sales and exchanges within the local community.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    live: "https://aymanvk.github.io/bizcodbookstore.github.io",
    color: "#c0392b",
  },
];

// Grouped lists, not percentages: the CV doesn't rate skill levels.
export const skills: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "HTML5", "Tailwind CSS", "Bootstrap"],
  "Backend & Database": ["Node.js", "Supabase", "PostgreSQL", "MongoDB"],
  Languages: ["JavaScript", "TypeScript", "Python", "C/C++"],
  "AI Tools": ["ChatGPT", "Claude", "Manus", "Windsurf", "Lovable", "v0", "shadcn/ui"],
  "Dev Tools": ["Git", "GitHub", "VS Code", "Cursor", "GitHub Copilot"],
  "Soft Skills": ["Client communication", "Proposal writing", "Project management", "Team collaboration"],
};

export const experience = [
  {
    when: "Nov 2026 – present",
    title: "Co-founder",
    org: "Maqell Tech",
    detail:
      "Co-founded Maqell Tech, a two-person tech studio: simply the best end-to-end tech solutions. Currently pitching a website and digital brand identity for a large gym in Kerala.",
    // Maqell Tech has no website yet, so there is no link for now. Do not name the gym or the other
    // partner (Ayman's choice).
  },
  {
    when: "Ongoing",
    title: "Front-end work on paid client projects",
    org: "Local agencies",
    detail: "Contributed front-end work to paid client projects for local agencies.",
  },
];

export const education = [
  {
    when: "Sep 2024 – Mar 2029",
    title: "Integrated Master of Computer Applications (MCA)",
    org: "Rajagiri College of Social Sciences, Kochi",
    detail:
      "Affiliated to MG University · #12 in India (NIRF) · CGPA 7.7/10. Coursework: Data Structures & Algorithms, DBMS, Machine Learning, Operating Systems, Software Engineering.",
  },
];

export const extras = {
  certifications: [
    "Responsive Web Design — freeCodeCamp (2021)",
    "Scientific Computing with Python — freeCodeCamp (2021)",
  ],
  awards: ["Excellency Award — 1st Year, Rajagiri College of Social Sciences"],
  clubs: ["Web Development Club", "Cybersecurity Club", "Robotics Club"],
};

// About me.txt (approved by Ayman, Nov 2026). One array item per line; paragraphs are single
// lines so the Notepad window can reflow them at any width.
export const about = [
  "Hi, I'm Ayman.",
  "",
  "I'm a full-stack developer (MERN + TypeScript, Next.js, Supabase) from Malappuram, Kerala, and a 3rd-year Integrated MCA student at Rajagiri College of Social Sciences.",
  "",
  "I like clean, fun interfaces and shipping things people actually use. My AI resume analyzer has reviewed 70+ student resumes, and my first site sold books to 120+ local buyers.",
  "",
  "Right now:",
  " - co-running Maqell Tech, a two-person tech studio",
  " - looking for internships in full-stack development and AI automation",
  "",
  "I speak Malayalam, English and Hindi, with a little Arabic and French.",
  "",
  "> Open Projects to see my work, or Mail to say hi.",
].join("\n");

// Recycle Bin (approved by Ayman, Nov 2026). Jokes about the site itself, no personal claims.
export const recycleBin = [
  {
    name: "skill-meters.png",
    note: "Deleted: a percentage can't measure a skill, so this OS just lists them.",
  },
  {
    name: "lorem-ipsum.txt",
    note: "Deleted: everything on this desktop is real now.",
  },
  {
    name: "carousel.js",
    note: "Deleted: nobody ever waited for slide 4.",
  },
  {
    name: "under-construction.gif",
    note: "Deleted: the site shipped instead.",
  },
];
