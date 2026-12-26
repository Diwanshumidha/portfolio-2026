import { projectVideo } from "./media";
// Everything the page says lives here, so copy changes never touch components.

export const links = {
  github: "https://github.com/Diwanshumidha",
  linkedin: "https://www.linkedin.com/in/diwanshu-340716211/",
};

export const nav = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About me" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "3", label: "years shipping" },
  { value: "100+", label: "PRs in my first six months" },
  { value: "4", label: "open-source projects" },
];

export const services = [
  {
    title: "Frontend & product",
    text: "Interfaces that feel obvious even when the system underneath isn't. Web and mobile from one codebase where it makes sense, with state that stays in sync with the server.",
    tools: ["React", "Next.js", "React Native", "TypeScript", "TanStack Query", "tRPC", "Tailwind CSS"],
  },
  {
    title: "Backend & data",
    text: "Services that must not lose a message or double-book a slot. Queues, retries, long-running workflows and data models that check themselves.",
    tools: ["Node.js", "Go", "PostgreSQL", "Prisma", "Temporal", "BullMQ", "Redis", "RabbitMQ"],
  },
  {
    title: "AI tools & MCP",
    text: "Letting AI assistants do real work on a computer, safely: sandboxed tools, previews before changes, and a person approving every edit.",
    tools: ["Model Context Protocol", "Code Mode", "Wails", "Electron", "JS sandboxes", "Human approval"],
  },
  {
    title: "Cloud & ops",
    text: "Getting it running and keeping it running: containers, object storage, tunnels instead of open ports, and graceful shutdowns so a deploy never drops a job.",
    tools: ["AWS", "S3", "Docker", "Nginx", "Cloudflare Tunnel", "Tailscale"],
  },
];

export type Group = "fe" | "be" | "ai" | "ops";
export type Tool = { name: string; group: Group; icon: string; usedIn: string[] };

export const groupNames: Record<Group, string> = {
  fe: "Frontend",
  be: "Backend and data",
  ai: "AI and desktop",
  ops: "Cloud and ops",
};

// icon: a logo file in public/img/logos (from Simple Icons, colour built in), or "" for a text-only circle
export const tools: Tool[] = [
  { name: "TypeScript", group: "fe", icon: "typescript", usedIn: ["Nexora", "XLSafe", "Ledger", "SkyFunnel.ai", "ChatBuild AI"] },
  { name: "React", group: "fe", icon: "react", usedIn: ["Nexora interface", "Ledger (web)", "SkyFunnel.ai", "The Tann Mann Gaadi", "ChatBuild AI"] },
  { name: "Next.js", group: "fe", icon: "nextdotjs", usedIn: ["SkyFunnel.ai", "ChatBuild AI", "NextBoost CLI"] },
  { name: "React Native", group: "fe", icon: "expo", usedIn: ["Ledger, with Expo Router, for Android and web"] },
  { name: "TanStack Query", group: "fe", icon: "reactquery", usedIn: ["SkyFunnel.ai"] },
  { name: "tRPC", group: "fe", icon: "trpc", usedIn: ["SkyFunnel.ai"] },
  { name: "Tailwind CSS", group: "fe", icon: "tailwindcss", usedIn: ["ChatBuild AI", "The Tann Mann Gaadi", "Grocery store front"] },
  { name: "Node.js", group: "be", icon: "nodedotjs", usedIn: ["CodeDecoders", "SkyFunnel.ai", "Nexora extensions", "The Tann Mann Gaadi"] },
  { name: "Go", group: "be", icon: "go", usedIn: ["CodeDecoders", "Nexora core", "Image pipeline worker", "smart-control", "brag-bridge"] },
  { name: "PostgreSQL", group: "be", icon: "postgresql", usedIn: ["CodeDecoders", "SkyFunnel.ai"] },
  { name: "Prisma", group: "be", icon: "prisma", usedIn: ["SkyFunnel.ai"] },
  { name: "Temporal", group: "be", icon: "temporal", usedIn: ["CodeDecoders"] },
  { name: "BullMQ", group: "be", icon: "", usedIn: ["SkyFunnel.ai email queue"] },
  { name: "Redis", group: "be", icon: "redis", usedIn: ["SkyFunnel.ai, behind BullMQ", "Image pipeline pub/sub"] },
  { name: "RabbitMQ", group: "be", icon: "rabbitmq", usedIn: ["Image pipeline job queue"] },
  { name: "SSE", group: "be", icon: "", usedIn: ["Image pipeline live progress"] },
  { name: "Express", group: "be", icon: "express", usedIn: ["The Tann Mann Gaadi"] },
  { name: "MongoDB", group: "be", icon: "mongodb", usedIn: ["The Tann Mann Gaadi"] },
  { name: "Google APIs", group: "be", icon: "google", usedIn: ["SkyFunnel.ai: Gmail, Calendar and Maps"] },
  { name: "MCP", group: "ai", icon: "modelcontextprotocol", usedIn: ["Nexora", "XLSafe", "smart-control", "brag-bridge"] },
  { name: "Wails", group: "ai", icon: "wails", usedIn: ["Nexora desktop shell"] },
  { name: "Electron", group: "ai", icon: "electron", usedIn: ["XLSafe"] },
  { name: "JS sandbox", group: "ai", icon: "javascript", usedIn: ["Nexora Code Mode on goja"] },
  { name: "AWS", group: "ops", icon: "", usedIn: ["SkyFunnel.ai", "Image pipeline storage on S3"] },
  { name: "Docker", group: "ops", icon: "docker", usedIn: ["Image pipeline"] },
  { name: "Nginx", group: "ops", icon: "nginx", usedIn: ["SkyFunnel.ai"] },
  { name: "Tunnels", group: "ops", icon: "cloudflare", usedIn: ["XLSafe: Cloudflare and Tailscale", "Nexora: Tailscale Funnel"] },
];

export type Project = {
  id: string;
  name: string;
  meta: string;
  summary: string;
  points: string[];
  tags: string[];
  links: { label: string; href: string }[];
  image: string;
  alt: string;
  /** Optional demo video shown instead of the image. */
  video?: { src: string; poster: string };
  /** Background behind the thumbnail, matched to the project's own theme. */
  tone: string;
};

export const projects: Project[] = [
  {
    id: "nexora",
    name: "Nexora",
    meta: "Open source · Desktop app · 2026",
    summary:
      "A desktop assistant that lets Claude, ChatGPT or any MCP client do real work on your computer: sort files, edit spreadsheets, write reports. Nothing changes until you've seen the plan and approved it.",
    points: [
      "Code Mode: the AI writes one short script against a typed tools API, so a ten-step task is one round trip",
      "Each extension runs in its own sandboxed process and only sees the folders you trust",
      "One job queue shared by the app and the MCP endpoint, so two requests never race",
    ],
    tags: ["Go", "Wails", "MCP", "React"],
    links: [{ label: "Source", href: "https://github.com/Diwanshumidha/nexora" }],
    image: "/img/work/nexora.webp",
    video: projectVideo("nexora"),
    alt: "Nexora asking for approval before moving 14 files out of Downloads, next to the Code Mode script that planned it",
    tone: "#090b0c",
  },
  {
    id: "chatbuild",
    name: "ChatBuild",
    meta: "Open source · SaaS · 2024",
    summary:
      "A support chat widget any website can add with one script tag. An AI assistant answers first, and when a visitor asks for a person, a live agent picks the chat up from a waitlist.",
    points: [
      "The widget is one React package, published to npm and as a CDN bundle for sites without a build step",
      "Real-time handover over Socket.io: each site gets its own waitlist, and an agent joins the visitor in a private room",
      "Themed with a single colour; the text colour is picked automatically so it always stays readable",
    ],
    tags: ["React", "Socket.io", "Node.js", "Turborepo"],
    links: [{ label: "Source", href: "https://github.com/Diwanshumidha/Chatbuild" }],
    image: "/img/work/chatbuild.webp",
    video: projectVideo("chatbuild"),
    alt: "A ChatBuild widget on a coffee shop's website, where the AI assistant hands a visitor over to a live support agent",
    tone: "#fff3e6",
  },
  {
    id: "restock",
    name: "Restock",
    meta: "SaaS for appliance retailers · 2026",
    summary:
      "Inventory and purchasing for appliance stores. Shops pick products from a shared catalog of 24,500 items, track stock, and order from suppliers, with an AI assistant that can do the busywork but asks before it commits anything.",
    points: [
      "Search by meaning: \"quiet fridge for a small apartment\" finds the right fridges, using pgvector embeddings with keyword and typo-tolerant fallbacks",
      "The assistant works through the app's own services with only the tools your role allows, and pauses for your approval before submitting an order",
      "Stock only moves through an append-only ledger at moving-average cost, so every number can be traced back",
    ],
    tags: ["Next.js", "Express", "PostgreSQL", "pgvector", "Zod"],
    links: [],
    image: "/img/work/restock.webp",
    video: projectVideo("restock"),
    alt: "Restock's catalog showing semantic search results for a quiet apartment fridge, with the assistant drafting a purchase order that waits for approval",
    tone: "#e0eaff",
  },
  {
    id: "zenapt",
    name: "Zenapt",
    meta: "SaaS for med spas · 2025–26",
    summary:
      "Booking and management software for med spas: a calendar for every provider and location, online booking with deposits, and email and SMS marketing to bring clients back. I wrote most of the code.",
    points: [
      "Drag-and-drop rescheduling across providers, with service buffers, prep time, breaks and time-off built into availability",
      "An online booking widget clinics embed on their own site, taking card deposits through Stripe to cut no-shows",
      "Campaigns with drag-and-drop email templates and contact lists, plus roles, permissions and an activity log for staff",
    ],
    tags: ["Next.js", "tRPC", "Prisma", "PostgreSQL", "Stripe"],
    links: [
      { label: "Live site", href: "https://zenapt-marketing.vercel.app" },
      { label: "Source", href: "https://github.com/bwestwood11/zenapt" },
    ],
    image: "/img/work/zenapt.webp",
    video: projectVideo("zenapt"),
    alt: "Zenapt's day calendar for four providers, with a facial being dragged to a new time and the online booking card asking for a deposit",
    tone: "#faf1e1",
  },
];

export const experience = [
  {
    tone: "teal",
    when: "Jan 2026 – now",
    company: "CodeDecoders",
    role: "Full Stack Engineer",
    text: "Backend services in Node.js and Go on PostgreSQL, with Temporal for long-running workflows that must survive restarts.",
    note: "Ahmedabad · on-site",
  },
  {
    tone: "light",
    when: "Jul 2024 – Oct 2025",
    company: "SkyFunnel.ai",
    role: "Full Stack Developer",
    text: "Led Mailbox, Gmail, SMTP and Google Calendar sync, the email queue that sends from many mailboxes without losing or doubling a message, and a Google Maps lead finder. Engagement rose 20%.",
    note: "Remote · started as an intern, 100+ merged PRs in six months",
  },
  {
    tone: "",
    when: "Apr – Aug 2023",
    company: "The Tann Mann Gaadi",
    role: "MERN Stack Developer",
    text: "My first paid project: talking to the client, modelling the data in MongoDB, building the Express API and the React screens, and deploying.",
    note: "Freelance · remote",
  },
];

export const facts: { label: string; value: string }[] = [
  { label: "Based in", value: "India, open to remote" },
  { label: "Now", value: "Full Stack Engineer at CodeDecoders" },
  { label: "Studying", value: "Master of Computer Applications, Chandigarh University (2025–27)" },
  { label: "Side projects", value: "Nexora, XLSafe, smart-control, brag-bridge, NextBoost and Omarchy desktop themes" },
  { label: "Current obsession", value: "Making AI assistants useful without letting them touch anything you haven't approved" },
  { label: "Open to", value: "Full-stack and frontend roles, remote or on-site" },
  { label: "Shipping since", value: "2023, starting with a freelance MERN build" },
  { label: "Happy to talk about", value: "Queues and retries, long-running workflows, MCP servers, and making AI tools safe to use" },
];


export const principles = [
  { title: "Simple on the surface", text: "The person using it shouldn't need to know how it works. \"You'll get\" beats \"debit balance\"." },
  { title: "Solid underneath", text: "Derive, don't store. Retry safely. Finish the job before shutting down. Assume the network will fail." },
  { title: "Show before you change", text: "Every edit gets a preview and an undo. Nothing touches a person's files or data without their yes." },
  { title: "Small and reviewable", text: "Changes a teammate can read in one sitting ship faster and break less than one heroic pull request." },
];

export const fit = [
  { title: "Full-stack or frontend roles", text: "Where I can own a feature from the database to the last pixel, not just one layer of it." },
  { title: "Systems that have to be right", text: "Money, messages, calendars, files: anything where \"mostly works\" isn't good enough." },
  { title: "Real collaboration", text: "Engineers, designers and product working as equals. Conversations, not handoffs." },
  { title: "AI where it helps", text: "Teams using AI to remove real toil, with people kept in the loop on what changes." },
  { title: "Room to grow", text: "Code review that teaches, hard problems, and the time to do them properly." },
];
