export type Profile = {
  name: string;
  role: string;
  headline: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  skills: string;
  available: boolean;
};
export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string;
  url: string;
  theme: string;
  image?: string;
  repoUrl?: string;
  status?: string;
  highlights?: string[];
};
export const defaultProfile: Profile = {
  name: "Muhammad Ahmad",
  role: ".NET Full Stack Developer",
  headline: "Reliable APIs.\nThoughtful web experiences.",
  bio: "I’m a .NET Full Stack Developer based in Faisalabad, Pakistan, with over a year of experience building REST APIs and web applications using C#, ASP.NET Core, Entity Framework Core, SQL Server, and Angular.\n\nMy work includes JWT authentication, role-based authorization, Clean Architecture, and business logic for HR, payroll, leave, and time-tracking systems. I also explore Generative AI, prompt engineering, and agentic workflows with n8n.",
  email: "ahmed.asif4849@gmail.com",
  github: "https://github.com/ahmed4849",
  linkedin: "https://www.linkedin.com/in/m-ahmed-4849as",
  skills:
    "C# & .NET 8,ASP.NET Core Web API,Entity Framework Core & LINQ,CQRS & MediatR,Clean Architecture,JWT & Role-Based Authorization,AutoMapper,SQL Server / MySQL / SQLite,Docker,Hangfire,SonarQube,Git / GitHub / Swagger / Postman,Angular & TypeScript,JavaScript,HTML / CSS / Bootstrap / Tailwind,Three.js,Generative AI,Ollama & RAG,Agentic AI & n8n",
  available: true,
};

export const background = {
  location: "Faisalabad, Pakistan",
  phone: "+92 314 7809083",
  resumeUrl: "/Muhammad_Ahmad_CV.pdf",
  experience: [
    {
      role: "Full Stack .NET Developer",
      company: "Encodal",
      period: "Aug 2025 – Present · 1+ Year",
      description:
        "Develop and maintain RESTful APIs with C# and ASP.NET Core using Clean Architecture and CQRS/MediatR, optimize SQL Server and MySQL databases with EF Core, implement payroll, leave, and time-tracking logic, build Angular modules and Hangfire background jobs, and develop an AI chatbot using Ollama and RAG.",
    },
    {
      role: "Software Developer (Intern)",
      company: "NTRC, Faisalabad",
      period: "Internship",
      description: "Software development internship.",
    },
  ],
  education: [
    {
      title: "Bachelor of Science in Computer Science",
      institution: "GC University Faisalabad",
      period: "2022–2025",
    },
    {
      title: "Intermediate",
      institution: "KIPS College, Jail Road, Faisalabad",
      period: "2019–2021",
    },
  ],
  certifications: [
    {
      title: "Docker Foundations Course — ScholarHat",
      url: "/certificates/docker-foundations-scholarhat.pdf",
    },
    {
      title: "Git and GitHub — 365 DataScience",
      url: "/certificates/git-and-github-365datascience.pdf",
    },
    {
      title: "Developing Sites for the Web — IBM SkillsBuild",
      url: "/certificates/developing-sites-for-the-web-ibm.pdf",
    },
    {
      title: "Startup School: Prompt to Prototype — Google for Startups",
      url: "/certificates/startup-school-google.pdf",
    },
    {
      title: "Introduction to AI Agents and Agentic AI — 365 DataScience",
      url: "https://learn.365datascience.com/c/c42756824a/",
    },
    {
      title: "Introduction to Generative AI Studio — Simplilearn & Google",
      url: "https://simpli-web.app.link/e/QvnNInAWkZb",
    },
    {
      title: "Introduction to Generative AI — Simplilearn",
      url: "https://simpli-web.app.link/e/OltZSisWkZb",
    },
    {
      title: "Introduction to AI — 365 DataScience",
      url: "https://learn.365datascience.com/c/e51b3f6dd4/",
    },
    {
      title: "AI for Beginners — HP LIFE",
      url: "/certificates/ai-for-beginners-hp-life.pdf",
    },
    {
      title: "Flutter Course Completion — Birdview Logic Academy",
      url: "/certificates/flutter-birdview-logic.pdf",
    },
  ],
  languages: "English, Urdu",
};
export const sampleProjects: Project[] = [
  {
    id: "estore",
    title: "EStore",
    category: "Multi-channel SaaS · Full stack · Team Contribution",
    description:
      "Contributed to a completed AI-assisted SaaS hub integrating Shopify, Amazon, WooCommerce, Etsy, and QuickBooks — developing ASP.NET Core APIs, Angular modules, and SQL Server persistence.",
    stack: "C#,ASP.NET Core,Angular,EF Core,SQL Server,MediatR",
    url: "",
    theme: "form",
    image: "/projects/estore.png",
    status: "Team Project",
    highlights: [
      "Contributed to Clean Architecture & CQRS/MediatR APIs powering multi-store workflows",
      "Built and maintained authenticated ASP.NET Core endpoints with EF Core and SQL Server",
      "Collaborated on Angular frontend modules including supplier, storefront, and billing flows",
    ],
  },
  {
    id: "techlogx",
    title: "TechLogX",
    category: "HR & workforce management · Full stack · Company Project",
    description:
      "Contributed as a Full Stack .NET Developer to an enterprise HR and workforce management platform featuring payroll, leave management, complex shift & time-tracking logic, Hangfire jobs, and an Ollama RAG AI assistant.",
    stack: ".NET 8,ASP.NET Core,EF Core,Angular,MySQL,SQL Server",
    url: "",
    theme: "orbit",
    image: "/projects/techlogx.png",
    status: "Company Project",
    highlights: [
      "Implemented payroll, leave approval, and complex shift/time-tracking business logic in .NET 8",
      "Built reusable permission-based access control, Hangfire background jobs, and EF Core query optimizations",
      "Developed a local LLM (Ollama) AI chatbot with Retrieval-Augmented Generation (RAG)",
    ],
  },
  {
    id: "employee-management",
    title: "Employee Management System",
    category: "Workforce & timesheets · Full stack · Personal Project",
    description:
      "End-to-end personal full-stack platform for managing employees, projects, and timesheets with JWT authentication, role-based access control, attendance, leave workflows, and an Angular dashboard.",
    stack: "ASP.NET Core,EF Core,Angular,SQL Server,JWT,Swagger",
    url: "",
    theme: "orbit",
    image: "/projects/employee-management.png",
    status: "Personal Project",
    highlights: [
      "JWT login, password reset, and Admin/Manager/Employee role-based authorization",
      "Custom many-to-many Employee–Project join entity and Draft → Submitted → Approved/Rejected timesheet workflow",
      "Angular frontend covering employees, departments, attendance, documents, and leave calendar",
    ],
  },
  {
    id: "interactive-portfolio",
    title: "3D Interactive Portfolio",
    category: "Interactive experience · Frontend · Personal Project",
    description:
      "Personal responsive 3D developer portfolio built with Angular, Three.js, and Tailwind CSS, featuring space-themed interactive animations and deployed on Vercel.",
    stack: "Angular,Three.js,Tailwind CSS,Vercel",
    url: "https://portfolio-angular-opal.vercel.app",
    theme: "form",
    image: "/projects/interactive-portfolio.png",
    status: "Live",
    highlights: [
      "Custom Three.js 3D space canvas and animated tech showcase",
      "Responsive Tailwind CSS layout optimized for production delivery on Vercel",
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce Web Application",
    category: "E-commerce · Full stack",
    description:
      "RESTful e-commerce platform backend with product catalogs, carts, orders, and order tracking secured with JWT auth and role-based authorization, paired with responsive product and cart pages.",
    stack: "ASP.NET Core,EF Core,SQL Server,JWT,AutoMapper,Bootstrap",
    url: "",
    repoUrl: "https://github.com/ahmed4849/Backend-Api",
    theme: "form",
    status: "Public Repo",
    highlights: [
      "JWT authentication and role-based authorization for catalog, cart, and order tracking endpoints",
      "Relational SQL Server schema managed via EF Core Code-First migrations and AutoMapper DTOs",
      "Responsive product listing and cart pages built with HTML, CSS, and Bootstrap",
    ],
  },
  {
    id: "xprice",
    title: "XPrice",
    category: "Multi-store price comparison · Frontend",
    description:
      "Angular 19 price comparison application that compares product prices across stores and dynamically highlights the lowest available price.",
    stack: "Angular 19,TypeScript,Observables",
    url: "",
    theme: "form",
    status: "Frontend",
    highlights: [
      "Dynamic lowest-price highlighting and currency formatting across multi-store listings",
      "Component-based architecture using Angular DI, Observables, and a reactive ProductService",
    ],
  },
  {
    id: "bookstore-api",
    title: "BookStore API",
    category: "REST API · Backend",
    description:
      "Structured ASP.NET Core REST API featuring custom action filters for API-key auth, role authorization, exception handling, logging, and standardized response wrapping.",
    stack: "ASP.NET Core,EF Core,SQL Server,Swagger",
    url: "",
    theme: "orbit",
    status: "Backend API",
    highlights: [
      "Custom filters: AdminOnlyFilter, ApiKeyAuthFilter, HandleExceptionFilter, LogActionFilter, WrapResultFilter",
      "Swagger/OpenAPI configured with API-key security scheme for direct endpoint testing",
    ],
  },
  {
    id: "ordering-system",
    title: "Ordering System APIs",
    category: "Order management · Backend",
    description:
      "Clean Architecture backend APIs for customer registration, product management, orders, and order details using DTOs, AutoMapper, and EF Core.",
    stack: "ASP.NET Core,EF Core,SQL Server,AutoMapper,Angular",
    url: "",
    theme: "orbit",
    status: "Private",
    highlights: [
      "Relational models for customers, products, orders, and order line items with DTO mapping",
      "Documented with Swagger/OpenAPI and integrated with Angular frontend pages",
    ],
  },
  {
    id: "country-api",
    title: "Country API",
    category: "REST API · Backend",
    description:
      "ASP.NET Core CRUD service for country data with secure wwwroot document/image upload handling, DTOs, and AutoMapper profiles.",
    stack: "ASP.NET Core,EF Core,SQL Server,AutoMapper",
    url: "",
    theme: "form",
    status: "Backend API",
    highlights: [
      "CRUD endpoints with validated file uploads stored cleanly under wwwroot",
      "Standardized API response envelope with DTOs and AutoMapper profiles",
    ],
  },
];
