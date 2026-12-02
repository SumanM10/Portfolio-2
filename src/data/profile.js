import portraitImage from "../assets/suman-portrait.jpg";

export const PROFILE = {
  name: "Suman Mahapatra",
  monogram: "SM",
  degree: "B.Tech Computer Science Engineering",
  year: "Second-Year Student",
  eyebrow: "B.Tech CSE · 2nd Year",
  headline: "Suman Mahapatra",
  subheadline: "Focused on software development and practical projects.",
  description:
    "I am a second-year B.Tech Computer Science Engineering student interested in software development and building practical projects.",
  portrait: {
    src: portraitImage,
    alt: "Portrait of Suman Mahapatra",
  },
  email: "", // Add your email address here (e.g. "yourname@example.com")
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com",
    },
    instagram: {
      label: "Instagram",
      href: "https://instagram.com",
    },
  },
};

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];
