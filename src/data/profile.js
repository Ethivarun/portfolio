// Single source of truth for everything shown on the site AND used by the chatbot.
// Edit details here once — every section updates automatically.

export const profile = {
  name: "Madaka Ethivarun",
  shortName: "Varun",
  // Flip-calendar in the hero cycles through these (keep them short)
  roles: ["Full Stack Developer", "Frontend Engineer", "API Developer", "Automation Builder"],
  // Opening animation: shown one after another, in this order
  greetings: [
    { lang: "en", text: "Madaka Ethivarun", role: "Full Stack Developer" },
    { lang: "te", text: "మడక ఎతివరుణ్", role: "ఫుల్ స్టాక్ డెవలపర్" },
    { lang: "hi", text: "मडक एतिवरुण", role: "फुल स्टैक डेवलपर" },
  ],
  timezone: "Asia/Kolkata", // shown as "Local time" in the navbar
  workMode: "Remote · Hybrid — India",
  tagline:
    "I build clean, reliable web applications — from React interfaces to APIs, authentication and workflow automation.",
  location: "India",
  openToWork: true,

  email: "varun.madaka@gmail.com",
  phone: "+91 7330920535",
  // Leave "" to hide a link
  github: "https://github.com/Ethivarun",
  linkedin: "https://www.linkedin.com/in/madaka-ethivarun",

  resume: "", // "" hides every resume button; set "/resume1.pdf" to show them again
  photo: "/avatar.webp",
  photoCutout: true,   // true only if you used the transparent-background version


  about: [
    "I'm a developer who enjoys turning real-world problems into simple, maintainable software. I work across the stack — React on the frontend, Node.js and REST APIs on the backend, and platforms like Form.io, Keycloak and Activepieces to ship faster. I've built complete business applications — e-commerce, LMS, CRM and HRMS — end to end.",
    "I started with a 3-month internship at Stride Future Technology that turned into a full-time role, giving me hands-on experience with production systems, code reviews and team delivery.",
  ],

  stats: [
    { value: "1+", label: "Year building production apps" },
    { value: "10+", label: "Projects built" },
    { value: "4", label: "Business apps — E-com, LMS, CRM, HRMS" },
  ],

  experience: [
    {
      role: "Associate Software Engineer",
      company: "Stride Future Technology",
      period: "Full-time · Present",
      points: [
        "Build frontend components with React, JavaScript, Form.io, HTML and CSS.",
        "Implemented Keycloak single sign-on across multiple micro-frontends.",
        "Automate business workflows (OTP, form submissions, data storage) with Activepieces.",
        "Built full-stack business apps: E-Commerce, LMS, CRM and HRMS portals.",
        "Improve AI chatbot responses and run feature testing before releases.",
      ],
    },
    {
      role: "Software Intern",
      company: "Stride Future Technology",
      period: "3 months",
      points: [
        "Developed custom Form.io components and maintained developer docs in Docusaurus.",
        "Learned production workflows: Git branching, code reviews and API integration.",
      ],
    },
  ],

  education: {
    degree: "B.Tech — Electronics & Communication Engineering",
    school: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
    period: "2020 – 2024",
    // Leave "" to hide CGPA
    cgpa: "",
  },

  certifications: ["Atlassian Jira Fundamentals", "Python Programming"],

  // "My story" — newest first (scrolling goes back in time).
  // TODO: confirm the years/months below.
  story: [
    {
      year: "2026",
      period: "Jan 2026 — Present",
      title: "Full Stack Developer — Business Apps",
      org: "Stride Future Technology",
      points: [
        "Shipped complete E-Commerce, LMS, CRM and HRMS applications end to end.",
        "Own features from database and APIs to React UI and deployment.",
      ],
    },
    {
      year: "2025",
      period: "2025",
      title: "Associate Software Engineer",
      org: "Stride Future Technology",
      points: [
        "Implemented Keycloak SSO across multiple micro-frontends.",
        "Built custom Form.io components and Activepieces automations (OTP, forms, storage).",
        "Improved AI chatbot responses and ran feature testing before releases.",
      ],
    },
    {
      year: "2024",
      period: "3-month internship · 2024",
      title: "Software Intern",
      org: "Stride Future Technology",
      points: [
        "Developed Form.io components and documented the platform in Docusaurus.",
        "Converted the internship into a full-time role.",
      ],
    },
    {
      year: "2024",
      period: "Graduation · 2024",
      title: "B.Tech — Electronics & Communication",
      org: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute",
      points: [
        "Built a Bluetooth-controlled river-cleaning boat prototype.",
      ],
    },
    {
      year: "2020",
      period: "Where it started · 2020",
      title: "Started engineering",
      org: "Vel Tech, Chennai",
      points: [
        "Wrote my first programs in Python and fell in love with building things.",
        "Earned Python and Atlassian Jira certifications along the way.",
      ],
    },
  ],

  // "Magic happens behind the doors" — each door opens a different way:
  // open: "swing-left" | "swing-right" | "double" | "slide-up"
  services: [
    {
      slug: "web-apps", // address of the room: /services/web-apps
      title: "Web Apps",
      intro: "I build web apps from the screens people use to the APIs behind them.",
      details: [ // one line for each point, in the same order
        "Screens built from reusable React components, so the whole app stays consistent.",
        "The backend that handles your data and connects it to the screens.",
        "Layouts that adapt to phones, tablets and desktops.",
      ],
      tools: ["React", "JavaScript", "Node.js", "REST APIs", "Mantine UI", "Bootstrap"],
      projects: ["Form.io Custom Components", "Developer Docs Portal", "Clinic Dashboard"], // titles from "projects" below
      plate: "WEB APPS",
      subtitle: "React, front to back",
      points: ["React interfaces", "Node.js & REST APIs", "Works on every screen"],
      color: "#2c4a86",
      open: "swing-left",
    },
    {
      slug: "business-software", // address of the room: /services/business-software
      title: "Business Software",
      intro: "I build complete applications that run daily business work: selling, teaching, hiring and managing people.",
      details: [ // one line for each point, in the same order
        "Live views of the numbers that matter, like those in my commerce and learning platforms.",
        "Each person sees only the screens and actions meant for their role.",
        "Razorpay payments built into the app.",
      ],
      tools: ["React", "Form.io", "Keycloak", "Mantine UI", "Razorpay", "Docker"],
      projects: ["Commerce & Inventory Hub", "Learning Management System", "Candidate Lifecycle CRM", "HRMS Portal"], // titles from "projects" below
      plate: "BUSINESS SOFTWARE",
      subtitle: "E-com · LMS · CRM · HRMS",
      points: ["Dashboards & reports", "Role-based access", "Online payments"],
      color: "#4b3f73",
      open: "swing-right",
    },
    {
      slug: "automation", // address of the room: /services/automation
      title: "Automation",
      intro: "I connect forms, checks and data so repeated tasks run without someone doing them by hand.",
      details: [ // one line for each point, in the same order
        "One-time codes are sent and checked as part of the flow.",
        "Submitting a form starts the next step by itself.",
        "Form data goes straight to the database, with no copying and pasting.",
      ],
      tools: ["Activepieces", "Form.io", "MongoDB", "REST APIs"],
      projects: ["Workflow Automation", "Form.io Custom Components"], // titles from "projects" below
      plate: "AUTOMATION",
      subtitle: "Less manual work",
      points: ["OTP verification", "Form workflows", "Automatic data saving"],
      color: "#3f6650",
      open: "double",
    },
    {
      slug: "login-security", // address of the room: /services/login-security
      title: "Login & Security",
      intro: "I set up secure sign-in, so people log in once and reach every app they are allowed to use.",
      details: [ // one line for each point, in the same order
        "Sign in once and move between connected apps without logging in again.",
        "Access is decided by role, so people see only what they should.",
        "Each app checks that the login is valid before it gives access.",
      ],
      tools: ["Keycloak", "React", "Node.js", "REST APIs"],
      projects: ["SSO with Keycloak", "HRMS Portal"], // titles from "projects" below
      plate: "LOGIN & SECURITY",
      subtitle: "One login, many apps",
      points: ["Keycloak single sign-on", "User roles", "Token validation"],
      color: "#a5532a",
      open: "slide-up",
    },
  ],

  skills: [
    { title: "Frontend", items: ["React", "JavaScript", "HTML", "CSS", "Mantine UI", "Bootstrap"] },
    { title: "Backend & Data", items: ["Node.js", "REST APIs", "PostgREST", "RESTHeart", "MongoDB", "SQL", "Python"] },
    { title: "Platforms & Auth", items: ["Form.io", "Keycloak SSO", "Activepieces", "Docusaurus"] },
    { title: "Cloud & DevOps", items: ["Docker", "AWS S3", "Azure"] },
    { title: "Integrations", items: ["Razorpay payments", "VdoCipher video", "Custom Form.io widgets"] },
    { title: "Testing & Tools", items: ["Jest", "Git & GitHub", "Postman", "Jira", "VS Code"] },
  ],

  // featured: true → shown as a large card at the top of the Projects section
  // category: used by the filter tabs (Full Stack | Frontend | Automation | Other)
  projects: [
    {
      title: "Commerce & Inventory Hub",
      description:
        "Operations platform for a manufacturer-retailer: purchasing, production, transfers, stock counts, a POS counter and a live dashboard.",
      tech: ["React", "Form.io", "Mantine UI", "Keycloak", "Jest", "Docker"],
      highlights: ["Batch-level stock ledger", "Point-of-sale counter", "Production & job work"],
      tag: "E-Commerce",
      category: "Full Stack",
      featured: true,
      link: "",
    },
    {
      title: "Learning Management System",
      description:
        "Course builder, learner player, proctored exams and progress dashboards, all built as configurable widgets on a low-code form platform.",
      tech: ["React", "Form.io", "Mantine UI", "Keycloak", "AWS S3", "VdoCipher"],
      highlights: ["Proctored online exams", "Drag-drop curriculum builder", "Learner growth dashboard"],
      tag: "LMS",
      category: "Full Stack",
      featured: true,
      link: "",
    },
    {
      title: "Candidate Lifecycle CRM",
      description:
        "Tracks candidates from lead to placement: stage-gated journey, interview scheduling, offers, payments and role-based staff, candidate and panel views.",
      tech: ["React", "Form.io", "Keycloak", "Razorpay", "Mantine UI", "Docker"],
      highlights: ["Stage-gated candidate journey", "Interview clash detection", "Role access matrix"],
      tag: "CRM",
      category: "Full Stack",
      featured: true,
      link: "",
    },
    {
      title: "HRMS Portal",
      description:
        "HR portal covering employee records, attendance, leave approvals and onboarding forms, secured with SSO.",
      tech: ["React", "Form.io", "Keycloak", "RESTHeart"],
      highlights: ["Leave approval workflow", "Employee self-service", "SSO login"],
      tag: "HRMS",
      category: "Full Stack",
      featured: true,
      link: "",
    },
    {
      title: "SSO with Keycloak",
      description:
        "Single sign-on and token validation shared across multiple micro-frontends, with role-based access.",
      tech: ["Keycloak", "React", "Node.js", "REST"],
      tag: "Auth",
      category: "Full Stack",
      link: "",
    },
    {
      title: "Workflow Automation",
      description:
        "Activepieces flows that automate form submissions, OTP verification and data storage end-to-end.",
      tech: ["Activepieces", "MongoDB", "APIs"],
      tag: "Automation",
      category: "Automation",
      link: "",
    },
    {
      title: "Form.io Custom Components",
      description:
        "Reusable Form.io components: data-source tables, logo uploader and a progress-bar wizard.",
      tech: ["React", "Form.io", "Mantine", "Axios"],
      tag: "Frontend",
      category: "Frontend",
      link: "",
    },
    {
      title: "Developer Docs Portal",
      description:
        "A searchable developer documentation site for the product, built and maintained with Docusaurus.",
      tech: ["Docusaurus", "React", "Markdown"],
      tag: "Docs",
      category: "Frontend",
      link: "",
    },
    {
      title: "Clinic Dashboard",
      description:
        "Multi-tab dashboard with a calendar, doctor management and support modules. Work in progress.",
      tech: ["React", "Bootstrap", "React Calendar"],
      tag: "In progress",
      category: "Frontend",
      link: "",
    },
    {
      title: "River Cleaning Boat",
      description:
        "Bluetooth-controlled, conveyor-based boat prototype that collects plastic waste from lakes and rivers.",
      tech: ["IoT", "Bluetooth", "Embedded"],
      tag: "Hardware",
      category: "Other",
      link: "",
    },
  ],
};
