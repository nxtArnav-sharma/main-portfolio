export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  link: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "SKYNET Agentic AI",
    description: "Advanced Agentic AI system built using Python and LLM APIs for autonomous natural language processing and complex task execution.",
    image: "/SKYNET.webp",
    techStack: ["Python", "AI", "LLM", "Agents"],
    link: "https://github.com/nxtArnav-sharma/SKYNET-AI",
    github: "https://github.com/nxtArnav-sharma/SKYNET-AI",
  },
  {
    id: "2",
    title: "Medistock 2.0",
    description: "Healthcare backend system for medicine inventory and hospital supply tracking, ensuring efficient resource management.",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=2000&auto=format&fit=crop",
    techStack: ["Node.js", "Express", "MongoDB"],
    link: "https://github.com/nxtArnav-sharma/MediStock_PRO",
    github: "https://github.com/nxtArnav-sharma/MediStock_PRO",
  },
  {
    id: "3",
    title: "Discord Admin Bot",
    description: "Automated moderation and administration bot for Discord servers, featuring robust command systems and user management.",
    image: "https://droplr.com/wp-content/uploads/2020/10/Discord-music-e1635364775454.png",
    techStack: ["Python", "Discord API"],
    link: "https://github.com/nxtArnav-sharma/Discord-Bot",
    github: "https://github.com/nxtArnav-sharma/Discord-Bot",
  },
  {
    id: "4",
    title: "VEIL",
    description: "A cinematic, atmospheric browser-based game inspired by INSIDE. Features procedural animations, volumetric lighting, and a deep, moody environment built with React Three Fiber.",
    image: "/veil.png",
    techStack: ["React", "Three.js", "R3F", "Framer Motion"],
    link: "https://github.com/nxtArnav-sharma/VEIL",
    github: "https://github.com/nxtArnav-sharma/VEIL",
  },
  {
    id: "5",
    title: "Modular Combat System",
    description: "Advanced third-person combat prototype in Unity featuring modular architecture, custom animation systems, and dynamic enemy AI.",
    image: "/mcs-hero.jpg",
    techStack: ["C#", "Unity", "NavMesh", "URP"],
    link: "https://github.com/nxtArnav-sharma/MCS-Prototype",
    github: "https://github.com/nxtArnav-sharma/MCS-Prototype",
  },
  {
    id: "6",
    title: "Productr",
    description: "A full-stack product management web application that allows businesses to manage their product catalog with secure authentication and real-time visibility controls.",
    image: "/Productr.png",
    techStack: ["React", "Node.js", "Express", "PostgreSQL", "Full Stack"],
    link: "https://productr-chi.vercel.app/login",
    github: "https://github.com/nxtArnav-sharma/Productr",
  },
  {
    id: "7",
    title: "Binance Futures Trading Bot",
    description: "A Python-based CLI trading bot for Binance Futures Testnet (USDT-M), supporting automated MARKET and LIMIT order placement.",
    image: "/Binance.png",
    techStack: ["Python", "Binance API", "CLI", "Trading"],
    link: "https://github.com/nxtArnav-sharma/binance-trading-bot",
    github: "https://github.com/nxtArnav-sharma/binance-trading-bot",
  },
  {
    id: "8",
    title: "Taskflow",
    description: "A professional team task management application built with Node.js, Express, and PostgreSQL. Designed for speed and simplicity in team collaboration.",
    image: "/taskflow.png",
    techStack: ["Node.js", "Express", "PostgreSQL", "Team Collaboration"],
    link: "https://team-task-manager-production-2272.up.railway.app/",
    github: "https://github.com/nxtArnav-sharma/Team-Task-Manager",
  },
];

