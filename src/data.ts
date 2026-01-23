// personal information
export const personalInfo = {
  name: "Benedict San Juan",
  bio: "I am passionate student who loves modern web applications and AI development, aiming to solve problems faced by the society. Currently exploring React Native, Svelte, and creating amazing user experiences.",
  email: "sanjuanbenedict05@gmail.com",
  github: "https://github.com/bmsj23",
  linkedin: "https://linkedin.com/in/benedict-sanjuan",
};

// skill category type
export type SkillCategory = {
  title: string;
  skills: string[];
};

// skills organized by category
export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["C++", "Python", "TypeScript", "JavaScript"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML/CSS", "React", "Tailwind", "Next.js"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express", "Supabase"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "Vercel", "Expo"],
  },
];

// project type definition
export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: any;
  link?: string;
};

// projects list
export const projects: Project[] = [
  {
    id: "1",
    title: "PawPulse",
    description:
      "A veterinary booking web application designed to help pet owners book appointments for their pets.",
    techStack: ["Next.js", "TypeScript", "Supabase"],
    image: require("../assets/projects/pawpulse.png"),
    link: "https://github.com/dlsl-animodev/PawPulse",
  },
  {
    id: "2",
    title: "AnimoMart",
    description:
      "An e-commerce platform for the DLSL community, providing a convenient marketplace for students and faculty.",
    techStack: ["React", "Tailwind", "Express"],
    image: require("../assets/projects/animomart.png"),
    link: "https://animomart.vercel.app",
  },
  {
    id: "3",
    title: "Project QOL",
    description:
      "A quality of life improvement project focused on attendance tracking for students in events held by different orgs.",
    techStack: ["Next.js", "TypeScript", "Supabase"],
    image: require("../assets/projects/projectqol.png"),
    link: "https://github.com/dlsl-animodev/project-qol-frontend",
  },
  {
    id: "4",
    title: "AI Escape Room",
    description:
      "An interactive AI-powered escape room game built during Codekada Hackathon, featuring puzzles and challenges solved with artificial intelligence.",
    techStack: ["Next.js", "Typescript", "Supabase"],
    image: require("../assets/projects/codekada.png"),
    link: "https://github.com/dlsl-animodev/codekada-hackathon",
  },
  {
    id: "5",
    title: "JeepneyGo",
    description:
      "A real-time transportation monitoring application designed to help commuters navigate jeepney routes efficiently in Batangas.",
    techStack: ["React Native", "Maps API", "Node.js"],
    image: require("../assets/projects/jeepneygo.png"),
  },
];