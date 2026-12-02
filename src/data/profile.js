import portraitImage from "../assets/suman-portrait.jpg";

export const PROFILE = {
  name: "Suman Mahapatra",
  monogram: "SM",
  degree: "B.Tech Computer Science Engineering",
  year: "Second-Year Student",
  eyebrow: "PORTFOLIO",
  headline: "Suman Mahapatra",
  subheadline: "",
  description:
    "B.Tech CSE Student | Web Developer | Open Source Enthusiast | Building Practical Projects",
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
