export type Project = {
  title: string;
  repo?: string;
  stack: string;
  description: string;
  image?: string;
  demo?: string;
};
export const projects: Project[] = [
  {
    title: "HourForge",
    repo: "Hour-Forge",
    stack: "Electron · TypeScript",
    description:
      "A Windows tray app for planning Steam sessions. Search for a game, set a play schedule and keep track of breaks and playtime.",
    image: "hourforge.webp",
    demo: "https://github.com/nxtArnav-sharma/Hour-Forge/releases",
  },
  {
    title: "SKYNET",
    repo: "SKYNET-AI",
    stack: "Python · LLMs",
    description:
      "An AI assistant with a web interface. Give it a voice command to generate a file or automate a task. The Python backend coordinates the request and the assistant can speak its response.",
    image: "SKYNET.webp",
  },
  {
    title: "TaskFlow",
    repo: "Team-Task-Manager",
    stack: "Node.js · PostgreSQL",
    description:
      "A shared task board with project memberships, assignments and role permissions. Express handles requests and Prisma reads and writes to PostgreSQL.",
    image: "taskflow.png",
  },
  {
    title: "Productr",
    repo: "Productr",
    stack: "React · MongoDB",
    description:
      "A product catalog with email verification and publishing controls. An in-memory store lets developers run the app without setting up MongoDB.",
    image: "Productr.png",
    demo: "https://productr-chi.vercel.app",
  },
  {
    title: "Discord Giveaway Bot",
    repo: "DiscordGiveawayBot",
    stack: "Node.js · SQLite",
    description:
      "A self-hosted Discord bot that saves active giveaways in SQLite. After a restart it reconciles the timers so hosts can pick up where they left off.",
  },
  {
    title: "MediStock",
    repo: "MediStock_PRO",
    stack: "Express · MongoDB",
    description:
      "A medicine inventory system for tracking hospital supplies. The API uses Express for validation and Mongoose for storing inventory records.",
  },
  {
    title: "Image Captioning",
    repo: "CODSOFT",
    stack: "Python · Deep learning",
    description:
      "An internship project that generates captions from images. The repository also includes a tic-tac-toe opponent that searches moves with minimax and alpha-beta pruning.",
  },
  {
    title: "VEIL",
    stack: "React · Three.js",
    description:
      "A browser game experiment with procedural animation, volumetric lighting and a landscape built in React Three Fiber.",
    image: "veil.png",
  },
  {
    title: "Modular Combat System",
    repo: "MCS-Prototype",
    stack: "C# · Unity",
    description:
      "A third-person Unity prototype exploring how character animation, enemy navigation and gameplay logic fit together.",
    image: "mcs-hero.jpg",
  },
  {
    title: "Futures Testnet CLI",
    repo: "binance-trading-bot",
    stack: "Python · Binance API",
    description:
      "A command-line tool for testing market and limit orders on the Binance Futures test network.",
    image: "Binance.png",
  },
  {
    title: "Discord Admin Bot",
    repo: "Discord-Bot",
    stack: "Node.js · Discord.js",
    description:
      "An update to the open-source DBot project with slash commands for moderation, support tickets and community activities.",
  },
];
