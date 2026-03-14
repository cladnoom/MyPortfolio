export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "6+", label: "Projects built" },
  { value: "2", label: "Research works" },
  { value: "AI", label: "Product focus" },
  { value: "Full-stack", label: "Build approach" },
];

export const experience = [
  {
    title: "Intern",
    org: "Dhaka Electric Supply Company Ltd. (DESCO)",
    period: "February 2023 — April 2023",
    points: [
      "Worked across technical and operational workflows involving enterprise systems and internal digital tools.",
      "Collaborated on documentation, task execution, and process optimization activities within the organization.",
    ],
  },
  {
    title: "Officer Cadet",
    org: "Bangladesh Army",
    period: "June 2019 — April 2021",
    points: [
      "Built leadership, discipline, teamwork, and planning skills through structured military training and simulation exercises.",
      "Supported coordination and logistics tasks including field preparation and equipment-related activities.",
    ],
  },
];

export const research = [
  {
    title: "Adaptive Aggregated Federated Learning for Real-Time Intrusion Detection in Edge Computing",
    meta: "Accepted at ICDSAIA 2025",
    body:
      "Proposed a federated intrusion detection model with adaptive SmartFedAvg aggregation. Included CICIDS2017 preprocessing, client simulation, model training, and evaluation.",
  },
  {
    title: "Speaker Identification on TIMIT Using MFCCs and a Lightweight ENN",
    meta: "Research project",
    body:
      "Built a speaker identification pipeline using MFCC features and a lightweight ENN classifier, with an emphasis on resource-efficient preprocessing, feature extraction, and evaluation.",
  },
];

export const projects = [
  {
    title: "AI Agent Platform for Agencies & E-commerce",
    stack: "Next.js · React · Node.js · PostgreSQL · Prisma · Tailwind CSS",
    desc:
      "A trust-first AI agent platform with knowledge-base Q&A, citations, lead qualification, inventory-aware recommendations, booking flows, human handoff, and consent-based follow-up workflows.",
    github: "https://github.com/cladnoom/AiAgent",
    demo: "https://kraafid.vercel.app",
  },
  {
    title: "WizTutoring Web Platform (WizAPP)",
    stack: "Next.js · TypeScript · Prisma · PostgreSQL · Tailwind CSS",
    desc:
      "A tutoring management platform with role-based dashboards for super admin, branch admin, teacher, student, and parent users, including assignments, progress tracking, approvals, and workflow support.",
    github: "https://github.com/cladnoom/WizAPP",
    demo: "https://kraafid.vercel.app",
  },
  {
    title: "Speaker Verification System",
    stack: "Python · PyTorch · ECAPA-TDNN · Kaggle",
    desc:
      "A system for voice-based identity verification built by fine-tuning the ECAPA-TDNN model and designing the preprocessing, training, and evaluation pipeline.",
    github: "https://github.com/cladnoom",
    demo: "#contact",
  },
  {
    title: "Task Manager Mobile Application",
    stack: "Flutter · MongoDB · Local Notifications",
    desc:
      "A task-tracking and habit-management mobile app with calendar scheduling, stopwatch tracking, and voice-based task creation.",
    github: "https://github.com/cladnoom/TaskTrek",
    demo: "#contact",
  },
  {
    title: "Clothing Brand Website",
    stack: "Flutter Web · Firebase",
    desc:
      "A responsive clothing brand website with Firebase-backed support and authentication, designed to balance UI polish and usability.",
    github: "https://github.com/cladnoom",
    demo: "#contact",
  },
  {
    title: "Federated Learning-Based Intrusion Detection System",
    stack: "Flower · PyTorch · Python · CICIDS Dataset",
    desc:
      "An intrusion detection system for edge environments using federated learning and SmartFedAvg for more reliable aggregation performance.",
    github: "https://github.com/cladnoom",
    demo: "#research",
  },
];

export const technicalSkills = [
  "Python",
  "C++",
  "Dart",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "React",
  "Flutter",
  "Prisma",
  "PyTorch",
  "Flower",
  "Firebase",
  "PostgreSQL",
  "Git/GitHub",
  "Federated Learning",
  "Speaker Verification",
  "NLP Basics",
  "OpenGL",
  "Blender",
];

export const softSkills = [
  "Leadership and teamwork",
  "Problem solving and analytical thinking",
  "Communication",
  "Fast adaptive learning",
  "Research-driven mindset",
  "Product-oriented execution",
];

export const links = [
  { label: "Portfolio", value: "kraafid.vercel.app", href: "https://kraafid.vercel.app" },
  { label: "GitHub", value: "github.com/cladnoom", href: "https://github.com/cladnoom" },
  { label: "LinkedIn", value: "https://www.linkedin.com/in/shadman-rafid-a82952278/", href: "https://www.linkedin.com/in/shadman-rafid-a82952278/" },
  { label: "Email", value: "shadmanrafid93@gmail.com", href: "mailto:shadmanrafid93@gmail.com" },
];
