export const PERSONAL_DATA = {
  profile: {
    name: "Shawn Vincent Bolusan",
    handle: "</Shouuuuu>",
    avatar: "public/formal.jfif",
    role: "3rd-Year BSIT Student & Aspiring Full-Stack Developer",
    location: "Cabanatuan City, Philippines",
    timezone: "UTC+8",
    status: "Open for Internships",
    headline: "Turning everyday local problems into clean, reliable software.",
    bio: [
      "I’m a 3rd-year Bachelor of Science in Information Technology student at Nueva Ecija University of Science and Technology (NEUST), specializing in Web Development.",
      "Most of what I know comes from building projects on my own, breaking things, fixing them, and trying to write cleaner code each time."
    ],
    socials: {
      github: "https://github.com/Shouuuuu",
      linkedin: "https://www.linkedin.com/in/shawn-vincent-bolusan-234262449/",
      email: "shawnvincentbolusan@gmail.com",
      resumeUrl: "#"
    }
  },

  techStack: {
    Frontend: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)", "TypeScript", "React", "Angular"],
    "Backend & Databases": ["Python", "Flask", "MySQL", "REST APIs"],
    "Mobile & Desktop": ["Ionic", "Android Studio", "Java", "Python Tkinter"],
    "Tools & Workflow": ["Git & GitHub", "VS Code", "Figma", "LucidChart", "Artificial Intelligence (AI) Assistants"]
  },

  projects: [
    {
      id: "portfolio",
      title: "Interactive IDE Portfolio",
      category: "Web",
      year: "2026",
      tagline: "Dual-mode developer portfolio featuring a IDE workspace and live website preview.",
      description:
        "An interactive personal portfolio where technical reviewers can inspect files in an IDE layout while recruiters can click Run to view a clean rendered webpage.",
      problem: "Standard portfolio templates feel generic and fail to showcase frontend state management.",
      architecture: [
        "Single centralized data layer powering both IDE views and Live Preview mode",
        "Context-aware AI assistant grounded strictly in portfolio data",
        "Class-based Light/Dark theme persistence"
      ],
      tech: ["React", "Tailwind CSS", "Vite", "Lucide Icons"],
      githubUrl: "https://github.com/Shouuuuu/portfolio",
      liveUrl: "#"
    },
     {
      id: "motolog",
      title: "MotoLog",
      category: "Mobile",
      year: "2026",
      tagline: "Vehicle maintenance tracker with local storage and service reminders.",
      description:
        "A dark-themed hybrid mobile application built for riders to log oil changes, parts replacements, and mileage intervals with automated maintenance notifications.",
      problem: "Relying on paper shop receipts or memory to track motorcycle maintenance makes it hard to know when parts were last replaced or how much upkeep actually costs over time.",
      architecture: [
        "Offline-first persistence using structured LocalStorage schemas",
        "Component-driven UI with custom status indicators for overdue parts",
        "Compiled and tested natively as an Android APK via Android Studio"
      ],
      tech: ["Ionic", "Angular", "TypeScript", "LocalStorage"],
      githubUrl: "https://github.com/Shouuuuu/motolog",
      liveUrl: ""
    }
  ],

education: [
    {
      level: "College",
      school: "Nueva Ecija University of Science and Technology (NEUST)",
      program: "Bachelor of Science in Information Technology — Web Development Specialization",
      period: "2024 – Present",
      status: "3rd Year Student",
    },
    {
      level: "Senior High School",
      school: "Marciano Del Rosario Memorial National High School",
      program: "Science, Technology, Engineering, and Mathematics (STEM) Strand",
      period: "Graduated 2024",
    },
    {
      level: "Junior High School",
      school: "Marciano Del Rosario Memorial National High School",
      program: "Science, Technology, and Engineering (STE) Program",
      period: "Graduated 2022",
    },
    {
      level: "Elementary",
      school: "Ibabao Bana Elementary School",
      program: "Primary Education",
      period: "Graduated 2016",
    },
  ],

  certifications: [
    {
      title: "JavaScript Algorithms & Web Development Labs",
      issuer: "freeCodeCamp",
      date: "2026",
      credentialUrl: "#"
    },
    {
      title: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      date: "2026",
      credentialUrl: "#"
    },
    {
     title: "AI fundamentals: Foundation for Understanding AI & Prompt Engineering",
      issuer: "Cisco Networking Academy",
      date: "2026",
      credentialUrl: "#"
    }
  ],

  aiPrompts: [
    "What projects have you built?",
    "What is your tech stack?",
    "Are you open for internships?",
    "Tell me about your BSIT background"
  ]
};

export function generatePortfolioReply(question) {
  const q = question.toLowerCase();
  const { profile, techStack, projects, education, certifications } = PORTFOLIO_DATA;

  if (q.includes("intern") || q.includes("hire") || q.includes("available") || q.includes("contact") || q.includes("email")) {
    return `${profile.name} is currently "${profile.status}"! You can reach out via email at ${profile.socials.email} or connect on GitHub and LinkedIn.`;
  }

  if (q.includes("project") || q.includes("built") || q.includes("work") || q.includes("app")) {
    const names = projects.map((p) => `${p.title} (${p.category})`).join(", ");
    return `Here are the featured projects in this portfolio: ${names}. Click any project in projects.json (or hit ▶ Run for the visual cards) to inspect the architecture details!`;
  }

  if (q.includes("stack") || q.includes("tech") || q.includes("skill") || q.includes("language") || q.includes("react")) {
    return `Core technologies include Frontend (${techStack.Frontend.join(", ")}), Backend & DB (${techStack["Backend & Databases"].join(", ")}), and Mobile/Desktop (${techStack["Mobile & Desktop"].join(", ")}).`;
  }

  if (q.includes("educat") || q.includes("school") || q.includes("college") || q.includes("bsit") || q.includes("university") || q.includes("neust")) {
    const edu = education[0];
    return `${profile.name} is pursuing a ${edu.degree} at ${edu.institution} (${edu.period}), focusing on the ${edu.specialization}.`;
  }

  if (q.includes("cert") || q.includes("cisco") || q.includes("freecodecamp")) {
    const certs = certifications.map((c) => `${c.title} (${c.issuer})`).join(" and ");
    return `Completed credentials include: ${certs}.`;
  }

  if (q.includes("who") || q.includes("about") || q.includes("yourself") || q.includes("hello") || q.includes("hi")) {
    return `Hi! I'm the portfolio assistant for ${profile.name} — a ${profile.role} based in ${profile.location}. Ask me about projects, tech stack, education, or internship availability!`;
  }

  return `${profile.name} is a ${profile.role} skilled in ${techStack.Frontend.slice(0, 4).join(", ")}, and ${techStack["Backend & Databases"].slice(0, 2).join(", ")}. Try asking about specific projects, certifications, or internship availability!`;
}