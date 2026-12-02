export const SKILLS_CONTENT = {
  eyebrow: "Skills",
  title: "Technologies I use.",
  subtitle:
    "Confirmed programming languages, frontend technologies, and development tools.",
  categories: [
    {
      id: "languages",
      title: "Programming Languages",
      icon: "code",
      items: [
        {
          id: "javascript",
          name: "JavaScript",
          role: "Application logic & interactivity",
          icon: "braces",
        },
      ],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      icon: "layout",
      items: [
        {
          id: "react",
          name: "React",
          role: "Component-driven user interfaces",
          icon: "component",
        },
        {
          id: "css",
          name: "CSS",
          role: "Design systems, responsive layout & glassmorphism",
          icon: "palette",
        },
      ],
    },
    {
      id: "tools",
      title: "Developer Tools",
      icon: "wrench",
      items: [
        {
          id: "vite",
          name: "Vite",
          role: "Modern frontend build tool & dev server",
          icon: "zap",
        },
      ],
    },
    {
      id: "other",
      title: "Other Technologies",
      icon: "layers",
      items: [
        {
          id: "lucide-react",
          name: "Lucide React",
          role: "Consistent vector iconography for React UIs",
          icon: "shapes",
        },
      ],
    },
  ],
};
