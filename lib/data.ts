// Project, skills, and social data placeholder

// Define project categories
export type ProjectCategory = 'web' | 'mobile' | 'design' | 'machine learning' | 'all';

export const projectCategories: { id: ProjectCategory, label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Development' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'design', label: 'UI/UX Design' },
  { id: 'machine learning', label: 'Machine Learning' },
];

export const projects = [
  {
    title: "AI Career Advisor",
    description: "A web app that helps users explore AI career paths and get personalized recommendations.",
    techStack: ["JavaScript"],
    github: "https://github.com/abhinavsai2006/ai_carrer_advisor",
    live: "",
    image: "/assets/project-placeholder.jpg",
    featured: true,
    category: "web"
  },
  {
    title: "News Credibility Checker",
    description: "A Python tool to check the credibility of news articles using machine learning.",
    techStack: ["Python"],
    github: "https://github.com/abhinavsai2006/News-Credibility-Checker",
    live: "",
    image: "/assets/project-placeholder.jpg",
    featured: true,
    category: "machine learning"
  },
  {
    title: "abhinavsai (GitHub Profile Config)",
    description: "Config files and profile README for my GitHub profile.",
    techStack: ["Markdown", "GitHub Actions"],
    github: "https://github.com/abhinavsai2006/abhinavsai",
    live: "",
    image: "/assets/project-placeholder.jpg",
    featured: false,
    category: "config"
  },
  // Removed Skills (Private) project
];