export const personalInfo = {
  name: "Aqil Muhammad Fachrezi",
  location: "Bandung, Indonesia (40383)",
  email: "aqilmf.business@gmail.com",
  phone: "+62 815 7202 0561",
  linkedin: "aqil-muhammad-fachrezi-5852892a7",
  summary:
    "A fresh graduate in Informatics Engineering (completed in 3.5 years) and Cloud Computing Alumnus at Bangkit Academy. Specialized in web development and backend architecture (Express.js, TypeScript), with a strong foundation in Network Security and Cloud Infrastructure. Experienced in designing RESTful APIs, serverless architectures, and DevSecOps implementations.",
  education: [
    {
      institution: "Universitas Teknologi Bandung",
      period: "Sep 2022 - Jun 2026",
      degree: "Bachelor of Computer Science (Informatics Engineering)",
      gpa: "3.80",
      description:
        "Concentration in Computer and Network Security (CNS). Key courses: Computer Security, Network Security, Information Security, Ethical Hacking, FCNS, and CNSA. Thesis: Implementation of Serverless Backend Architecture for a Machine Learning-Based Nutrition Recommendation Mobile Application.",
    },
    {
      institution: "SMK Negeri 1 Majalaya",
      period: "Jul 2019 - Jun 2022",
      degree: "Computer and Network Engineering (TKJ)",
      gpa: "87.3",
      description: "3rd Best Graduate of the department.",
    },
  ],
  experience: [
    {
      role: "Cloud Computing Cohort",
      company: "Bangkit Academy 2024 Batch 2",
      period: "Sep 2024 - Dec 2024",
      description:
        "Built API Gateway architecture using Node.js/Express.js, automated serverless infrastructure via Cloud Functions, and managed deployment pipelines for a cloud-based nutrition monitoring application.",
    },
    {
      role: "Front Office, IT Support & Network Technician Intern",
      company: "Kantor Desa Talun",
      period: "Jul 2021 - Sep 2021",
      description:
        "Built physical LAN infrastructure, repaired hardware/computer systems, and managed public village administration services.",
    },
  ],
  interests:
    "Outside of software engineering and network security, I manage an active independent hydroponic garden, specializing in the cultivation of butterhead lettuce and pagoda mustard from the seedling stage.",
};

export const skills = [
  {
    category: "Programming Languages",
    items: [
      "JavaScript",
      "TypeScript",
      "PHP",
      "Python",
      "Kotlin",
      "Java",
      "C/C++",
    ],
  },
  {
    category: "Development Domains",
    items: [
      "Web (Backend, Frontend, Fullstack)",
      "Android Native",
      "Microcontroller & IoT",
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "Express.js",
      "Node.js",
      "React.js",
      "Laravel 12",
      "FilamentPHP",
      "Flask",
      "Socket.io",
      "Prisma ORM",
    ],
  },
  {
    category: "Databases & Storage",
    items: [
      "MySQL",
      "PostgreSQL",
      "Cloud Firestore",
      "MongoDB",
      "Cloud Object Storage",
    ],
  },
  {
    category: "Cloud & DevSecOps",
    items: [
      "Google Cloud Platform (GCP)",
      "Git/GitHub",
      "CI/CD",
      "Docker",
      "Nginx",
    ],
  },
  {
    category: "Security & Infrastructure",
    items: [
      "Information Security",
      "Linux SysAdmin",
      "Network Support",
      "Hardware Troubleshooting",
    ],
  },
  {
    category: "Design & UI/UX",
    items: ["Figma", "Adobe Photoshop CS6", "XML Layouts"],
  },
];

export const achievements = [
  "Highest Academic Honors for Outstanding Research Paper – Dept. of Informatics Engineering, Universitas Teknologi Bandung (2026)",
  "Best UI/UX Design (Mobile App Development) – ProxoCoris International Competition (2025)",
  "2nd Place Winner (Runner-Up) – HIMTEC Hackathon (13-Hour Competition) (2025)",
  "3rd Best Graduate – Dept. of Computer and Network Engineering, SMK Negeri 1 Majalaya (2022)",
];

export const certifications = [
  "Certificate in Network Security Associate (CNSA)",
  "CCNAv7: Introduction to Networks (Cisco)",
  "Google Cloud Skills Boost (App Modernization, Security, Infra, Smart Analytics)",
  "Network Support Technician Competency Certificate (BNSP KKNI Level II)",
  "Project Integration Methodology of Excellence",
];

export const projects = [
  {
    id: 1,
    title: "NYAM (Not Your Average Menu) v1 & v2",
    category: "Mobile & AI",
    shortDesc: "AI-driven daily nutrition tracker and recommendation platform.",
    fullDesc:
      "An AI-based daily nutrition tracker and menu recommendation platform. Built with a polyglot architecture utilizing Android Kotlin, an Express.js API Gateway, and a Python Flask ML service. Leverages Cloud Functions for serverless infrastructure and integrates a Hybrid AI Failover system (TensorFlow & Gemini Vision API).",
    techStack: [
      "Kotlin",
      "Express.js",
      "Python Flask",
      "GCP Cloud Functions",
      "TensorFlow",
      "Gemini API",
    ],
  },
  {
    id: 2,
    title: "ReproDare",
    category: "Web Application",
    shortDesc: "Gamified reproductive health education multiplayer platform.",
    fullDesc:
      "A multiplayer web platform for adolescent reproductive health education based on gamification. Built using React.js and Node.js/Express.js with TypeScript. Integrated Socket.io for real-time event-driven loops and utilized Zod schema for rigorous data validation.",
    techStack: ["React.js", "Node.js", "TypeScript", "Socket.io", "Zod"],
  },
  {
    id: 3,
    title: "bitTaste",
    category: "Backend & AI",
    shortDesc: "AI instant nutrition monitoring API built in 13 hours.",
    fullDesc:
      "An AI-based instant nutrition monitoring API developed within a 13-hour hackathon. Extracts nutritional data via Base64 to Gemini Vision API, utilizing Prisma ORM and MySQL for daily calorie quota calculations.",
    techStack: ["Express.js", "Prisma ORM", "MySQL", "Gemini Vision API"],
  },
  {
    id: 4,
    title: "Nutrilab",
    category: "Mobile UI/UX",
    shortDesc: "Digital health assistant mobile application.",
    fullDesc:
      "A digital health assistant mobile application. Contributed heavily to the high-fidelity user interface design using Figma and translated it into XML Layouts in Android Studio, alongside drafting comprehensive technical system documentation.",
    techStack: ["Figma", "Android Studio (XML)", "UI/UX Design"],
  },
  {
    id: 5,
    title: "ResiStore",
    category: "Web Application",
    shortDesc: "Mini ERP Inventory and Cashier Management System.",
    fullDesc:
      "A comprehensive Mini ERP system for inventory and cashier management. Built with Laravel 12 (utilizing Eloquent Model Events), a single-table polymorphic database architecture, and FilamentPHP. Deployed using Docker containerization and Nginx reverse proxy.",
    techStack: ["Laravel 12", "FilamentPHP", "MySQL", "Docker", "Nginx"],
  },
  {
    id: 6,
    title: "Sawala Apps",
    category: "Web Application",
    shortDesc: "Neo-Brutalism photo-sharing social media platform.",
    fullDesc:
      "A photo-sharing social media platform featuring a Neo-Brutalism design aesthetic. Developed with Express.js, MySQL query hierarchies, and stateless JWT authentication. Implemented separate asset storage via an FTP server using Basic-FTP and Multer.",
    techStack: ["Express.js", "MySQL", "JWT", "FTP Storage"],
  },
  {
    id: 7,
    title: "Medical Drugs Delivery Robot",
    category: "IoT & Hardware",
    shortDesc:
      "Line-following IoT prototype for drug delivery with RFID security.",
    fullDesc:
      "An IoT prototype of a medical drug delivery line-following robot. Powered by an ESP32 microcontroller (C/C++) with an embedded Web Server for control. Features a physical locker security system utilizing an RFID RC522 module and a servo motor.",
    techStack: ["ESP32", "C/C++", "IoT", "RFID", "Embedded Systems"],
  },
  {
    id: 8,
    title: "Microcontroller Mini ATM",
    category: "Hardware",
    shortDesc: "Digital safe prototype using a Finite State Machine.",
    fullDesc:
      "A digital safe prototype operating on a Finite State Machine (FSM) via Arduino Uno. It translates color wavelengths into Indonesian Rupiah (IDR) nominal values using a TCS3200 color sensor.",
    techStack: ["Arduino Uno", "C/C++", "Sensors", "FSM"],
  },
  {
    id: 9,
    title: "NutriX",
    category: "Mobile Application",
    shortDesc: "First-generation static MVP for manual calorie tracking.",
    fullDesc:
      "The first-generation Android application for manual calorie tracking (Static MVP). Developed in Kotlin, focusing on mobile application lifecycles and local data persistence storage.",
    techStack: ["Kotlin", "Android Native", "Local Storage"],
  },
];
