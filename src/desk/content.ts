// All the words on the site live here. Edit this file to change copy.

export const person = {
  first: "ATHARV",
  name: "Atharv Deorukhkar",
};

export const terminalLines = [
  { kind: "cmd", text: "> whoami" },
  { kind: "ok", text: "✔ Atharv" },
  { kind: "ok", text: "✔ Developer based in Mumbai, India." },
  { kind: "ok", text: "✔ Writes code that sometimes works first try." },
  { kind: "cmd", text: "> building cool things? we should talk" },
] as const;

export const toolbox = [
  "TypeScript",
  "JavaScript",
  "C++",
  "React",
  "Next.js",
  "Tailwind",
  "Node",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Git",
  "RAG",
  "AI agents",
];

export type Project = {
  id: "perps" | "wordnest";
  no: string;
  name: string;
  what: string;
  stack: string[];
  points: string[];
  scribble: string;
  link?: string; // add a URL and a "see it" link shows up on the open file
};

export const projects: Project[] = [
  {
    id: "perps",
    no: "01",
    name: "Perps",
    what: "A perpetual trading platform.",
    stack: ["TypeScript", "PostgreSQL", "Redis"],
    points: [
      "Matching engine, orderbook and trading logic, all in TypeScript.",
      "PostgreSQL remembers everything. Redis does it fast.",
      "Order processing and matching workflows, so trades actually execute.",
    ],
    scribble: "buy high, sell low, blame the engine",
  },
  {
    id: "wordnest",
    no: "02",
    name: "WordNest",
    what: "A full-stack blogging platform.",
    stack: ["React", "Cloudflare Workers", "PostgreSQL", "TypeScript", "Zod"],
    points: [
      "Built for performance, reliability and scaling past one reader.",
      "Responsive React front end, Cloudflare Workers behind it, PostgreSQL underneath.",
      "Zod checks every input, because people type anything.",
    ],
    scribble: "yes, another blog platform. this one's mine.",
  },
];

export const running = {
  intro: "Voluntarily. Nobody is even chasing me.",
  story: "It was only going to be a 5K. Then a 10K. Then a half. Now it's an ultra, so clearly nobody stopped me.",
  bests: [
    { race: "5K", time: "22:15", note: "hurts immediately" },
    { race: "10K", time: "47:20", note: "hurts on schedule" },
    { race: "Half", time: "1:44:23", note: "hurts, but with snacks" },
  ],
  next: { race: "Ultra", time: "?:??:??", note: "in training for my first. yes, on purpose." },
};

export const links = [
  { label: "Email", value: "datharv6@gmail.com", href: "mailto:datharv6@gmail.com" },
  { label: "GitHub", value: "Atharv-1608", href: "https://github.com/Atharv-1608" },
  { label: "X", value: "@Atharv_1608", href: "https://x.com/Atharv_1608" },
];
