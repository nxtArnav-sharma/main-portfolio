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
    title: "AI Chatbot",
    description: "Personal AI assistant built using Python and LLM APIs for advanced natural language processing and task automation.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
    techStack: ["Python", "AI", "LLM"],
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
    image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=2000&auto=format&fit=crop",
    techStack: ["Python", "Discord API"],
    link: "https://github.com/nxtArnav-sharma/Discord-Bot",
    github: "https://github.com/nxtArnav-sharma/Discord-Bot",
  },
];
