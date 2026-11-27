/* ============================================================
   PORTFOLIO DATA
   Edit this file to add/update projects and skills.
   Nothing here should be invented — every entry traces back to
   Tarun's original portfolio content.
   ============================================================ */

const SKILL_CATEGORIES = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "languages", label: "Languages" },
  { id: "tools", label: "Tools & Technologies" },
  { id: "arvr", label: "AR/VR & Emerging Tech" },
  { id: "soft", label: "Professional Skills" },
];

const SKILLS = [
  // Frontend
  { name: "HTML", category: "frontend", icon: "🌐", desc: "Semantic markup and page structure." },
  { name: "CSS", category: "frontend", icon: "🎨", desc: "Responsive layouts, animations and theming." },
  { name: "JavaScript", category: "frontend", icon: "⚡", desc: "Interactive, dynamic front-end logic." },
  { name: "Bootstrap", category: "frontend", icon: "🅱️", desc: "Responsive component framework." },
  { name: "React", category: "frontend", icon: "⚛️", desc: "Component-based user interfaces." },
  { name: "UI/UX Design", category: "frontend", icon: "🖌️", desc: "Designing clean, usable interfaces." },

  // Backend
  { name: "Node.js", category: "backend", icon: "🟢", desc: "Server-side JavaScript runtime." },
  { name: "Express.js", category: "backend", icon: "🚂", desc: "Minimal backend web framework." },
  { name: "REST APIs", category: "backend", icon: "🔗", desc: "Designing & consuming RESTful services." },
  { name: "JWT / Auth", category: "backend", icon: "🔐", desc: "Authentication & authorization flows." },

  // Database
  { name: "MongoDB", category: "database", icon: "🍃", desc: "NoSQL document database." },
  { name: "SQL", category: "database", icon: "🗄️", desc: "Relational database querying." },

  // Languages
  { name: "Java", category: "languages", icon: "☕", desc: "Object-oriented programming language." },
  { name: "C / C++", category: "languages", icon: "💻", desc: "Systems-level programming fundamentals." },
  { name: "Data Structures & Algorithms", category: "languages", icon: "🧩", desc: "Problem solving & efficient code." },

  // Tools
  { name: "Git", category: "tools", icon: "🔀", desc: "Version control for tracking changes." },
  { name: "GitHub", category: "tools", icon: "🐙", desc: "Hosting & collaborating on repositories." },
  { name: "VS Code", category: "tools", icon: "🧰", desc: "Primary code editor." },
  { name: "Thunder Client", category: "tools", icon: "📮", desc: "Testing and documenting APIs." },

  // AR/VR
  { name: "360° / Immersive Web", category: "arvr", icon: "🥽", desc: "Building 360° image viewers with JavaScript." },
  { name: "AR/VR Concepts", category: "arvr", icon: "🌀", desc: "Exploring immersive, spatial experiences on the web." },

  
   // Soft Skills
{
  name: "Teamwork",
  category: "soft",
  icon: "🤝",
  desc: "Collaborating with diverse teams to achieve shared goals and deliver successful projects."
},
{
  name: "Leadership",
  category: "soft",
  icon: "👑",
  desc: "Taking initiative, guiding team members, and motivating others towards common objectives."
},
{
  name: "Time Management",
  category: "soft",
  icon: "⏱️",
  desc: "Prioritizing tasks, managing deadlines, and balancing multiple responsibilities efficiently."
}, 
{
  name: "Problem Solving",
  category: "soft",
  icon: "🧩",
  desc: "Analyzing challenges and finding practical, efficient solutions."
},
{
  name: "Adaptability",
  category: "soft",
  icon: "🚀",
  desc: "Quickly learning new technologies and adapting to changing project requirements."
}, 
];

const PROJECT_CATEGORIES = ["All", "Frontend", "Backend", "MERN", "AR/VR"];

/*
  category: one of "Frontend" | "Backend" | "MERN" | "AR/VR"
  tech: short list of general technology/skill tags for filtering & search
        (kept general — no unverified library names invented)
  links: { demo, secondary } — only real links that existed in the original site
*/
 const PROJECTS = [

    {
  id: "bloodcare",
  title: "BLOODCARE - Blood Donation Management System",
  category: "Python Flask",
  type: "FULL STACK",
  tech: [
    "Python",
    "Flask",
    "MySQL",
    "HTML5",
    "CSS3",
    "JavaScript",
    "REST API",
    "Role-Based Authentication",
    "Responsive Design"
  ],
  icon: "https://cdn-icons-png.flaticon.com/512/3004/3004458.png",
  description: "BLOODCARE is a full-stack blood donation management system designed to connect blood donors, recipients, hospitals, and administrators through a centralized digital platform. It features separate admin and user portals, secure role-based authentication, donor management, blood inventory tracking, hospital management, blood request approval and rejection, stock expiry monitoring, and dashboard analytics. The platform streamlines blood donation operations and improves the efficiency of blood resource management.",
  links: [
    {
      label: "View BLOODCARE",
      url: "https://blood-donation-management-system-pksn.onrender.com/"
    },
    {
      label: "View Source Code",
      url: "https://github.com/tarun00544/Blood-Donation-Management-System"
    }
  ]
},

   // ==========================================
  //  BLOODCARE - BLOOD DONATION MANAGEMENT SYSTEM
  // ==========================================
    {
  id: "bloodcare",
  title: "BLOODCARE - Blood Donation Management System",
  category: "Python Flask",
  type: "FULL STACK",
  tech: [
    "Python",
    "Flask",
    "MySQL",
    "HTML5",
    "CSS3",
    "JavaScript",
    "REST API",
    "Role-Based Authentication",
    "Responsive Design"
  ],
  icon: "https://cdn-icons-png.flaticon.com/512/3004/3004458.png",
  description: "BLOODCARE is a full-stack blood donation management system designed to connect blood donors, recipients, hospitals, and administrators through a centralized digital platform. It features separate admin and user portals, secure role-based authentication, donor management, blood inventory tracking, hospital management, blood request approval and rejection, stock expiry monitoring, and dashboard analytics. The platform streamlines blood donation operations and improves the efficiency of blood resource management.",
  links: [
    {
      label: "View BLOODCARE",
      url: "https://blood-donation-management-system-pksn.onrender.com/"
    },
    {
      label: "View Source Code",
      url: "https://github.com/tarun00544/Blood-Donation-Management-System"
    }
  ]
},

  // ==========================================
  //  CARECONNECT AI - GRAVITON HACKATHON 2026
  // ==========================================
  {
    id: "careconnect-ai",
    title: "CareConnect AI – Complete Healthcare Platform",
    category: "MERN",
    type: "HACKATHON PROJECT",
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Google Gemini AI",
      "AI Symptom Analysis",
      "Doctor Discovery",
      "Appointment Booking",
      "Socket.IO",
      "Healthcare Management",
      "Responsive Design"
    ],
    icon: "https://www.hhaexchange.com/wp-content/uploads/2023/02/cc-kg-new.webp", 
    description: "CareConnect AI is an innovative full-stack healthcare platform developed during Graviton Hackathon 2026 at CGC University, Mohali, by Team Tech Sparks. Built around the vision 'One Platform. Complete Healthcare Journey.' The solution aims to simplify healthcare accessibility through intelligent technology and seamless digital experiences.",
    links: [
      {
        label: "Explore Live Platform",
        url: "https://care-connect-ai-1mu6.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/CareConnect-AI"
      }
    ]
  },

  // ==========================================
  //  CAMPUS GUARDIAN - FULL STACK MERN PROJECT
  // ==========================================
  {
    id: "campus-guardian",
    title: "Campus Guardian",
    category: "MERN",
    type: "FULL STACK",
    tech: [
      "MERN Stack",
      "Authentication",
      "Responsive Design",
      "Campus Safety",
      "Emergency Management",
      "Real-Time Notifications"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKm1n82PoHCXp8ChgZTFyhHKAXIjSCpoqxsksGbZYXGA&s=10",
    description: "Campus Guardian is a full-stack MERN campus safety platform that connects students, faculty, staff, and administrators through a centralized digital support system. It enables campus issue reporting, emergency management, real-time notifications, and lost-and-found services, helping institutions streamline incident response and improve campus safety and communication.",
    links: [
      {
        label: "View Campus Guardian",
        url: "https://frontend-x8w1.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/campus-guardian"
      }
    ]
  },

  // ==========================================
  //  JAI MAA COLLECTIONS - 2CLIENT PROJECT
  // ==========================================
  {
    id: "jai-maa-collections",
    title: "JAI MAA COLLECTIONS – E-Commerce Platform",
    category: "MERN",
    type: "CLIENT PROJECT",
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "REST API",
      "Authentication",
      "Shopping Cart",
      "Wishlist",
      "Order Management",
      "Payment Integration",
      "Responsive Design"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRAnZHXBSdoO366k0DPQFDvwoovDgQ3bWRcuai7fygM0CiuSUtB6mvMpcI&s=10",
    description: "A professional full-stack e-commerce platform developed as a client-based project for JAI MAA COLLECTIONS. The platform delivers a complete online jewellery shopping experience with product browsing, category-based navigation, user authentication, shopping cart, wishlist, checkout, order management, and administrative functionality. Designed with a modern, responsive interface to provide customers with a seamless shopping experience across devices.",
    links: [
      {
        label: "Visit Client Website",
        url: "https://www.jaimacollections.com/"
      }
    ]
  },

  // ==========================================
  //  JANAMAT YUG - 1CLIENT PROJECT
  // ==========================================
   {
  id: "news-website",
  title: "JANAMAT YUG – Digital News Platform",
  category: "MERN",
  type: "CLIENT PROJECT",
  tech: [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "API Integration",
    "News Portal",
    "Responsive Design"
  ],
  icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ-EyZVSb9zammxtrupFRewQzFlJmuTxwXe0RgRoDhzNdaF_v4HVdygSY&s=10",
  description: "A professional full-stack digital news platform developed for JANAMAT YUG Digital Channel as a client project. Built using the MERN stack, the platform provides categorized news content, API integration, responsive layouts, and an accessible user experience. Designed to strengthen the channel's digital presence and deliver news content across devices.",
  links: [
    {
      label: "Visit Client Website",
      url: "https://janamat-yug-sandy.vercel.app/index.html"
    }
  ]
 },

  // ==========================================
  //  FOOD DELIVERY APP - VITAL SKILLS INTERNSHIP
  // ==========================================
   {
  id: "food-delivery-app",
  title: "Food Delivery App – FoodExpress",
  category: "MERN",
  type: "INTERNSHIP PROJECT",
  tech: [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "REST API",
    "Authentication",
    "Payment Integration",
    "Order Management",
    "Responsive Design"
  ],
  icon: "https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/182906510/original/a69a2d36061750a4ad76632245e9ec50453191d9/do-modern-food-express-restaurant-kitchen-logo-design.jpg",
  description: "A full-stack food delivery platform developed as part of backend development internship training with Vital Skills in association with TRYST, IIT Delhi. Built using the MERN stack, the application features restaurant listings, user authentication, REST API integration, order management, payment integration, and a responsive user interface. The project demonstrates practical experience in full-stack application development and backend integration.",
  links: [
    {
      label: "View Food Delivery App",
      url: "https://food-express-full-stack-food-delive.vercel.app/"
    },
    {
      label: "View source code",
      url: "https://github.com/tarun00544/FoodExpress-FullStack-Food-Delivery-App"
    }
  ]
},

  // ==========================================
  //  MOVIE RECOMMENDATION - LTSU DBMS PROJECT
  // ==========================================
  {
    id: "movie-recommendation-website",
    title: "Movie Recommendation Website – CINEVAULT",
    category: "Backend",
    type: "LTSU DBMS PROJECT",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Backend Development"
    ],
    icon: "https://assets.goal.com/images/v3/blted575fe7335a4ea7/cinevault_master_logo.jpg?auto=webp&format=pjpg&width=3840&quality=60",
    description: "CINEVAULT is a movie recommendation platform developed as part of the DBMS project under L&T EduTech during the 4th semester at Lamrin Tech Skills University. Built using MERN, the application focuses on database-driven movie management, user preferences, ratings, and personalized movie recommendations.",
    links: [
      {
        label: "View CINEVAULT",
        url: "https://movie-project-swart-eta.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/CineVault-Full-Stack-Movie-Recommendation-Platform"
      }
    ]
  },

  // ==========================================
  //  WAREHOUSE MANAGEMENT - L&T EDUTECH
  // ==========================================
  {
    id: "warehouse-management",
    title: "Warehouse Management System",
    category: "Backend",
    type: "L&T EDUTECH",
    tech: [
      "Cloud Database",
      "Database Management",
      "Analytics Dashboard",
      "Inventory Tracking",
      "SQL"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTSkoJrwQ-r35djtF9AofYM-q-uVCJuApqdQ&s",
    description: "A cloud-based Warehouse Management System developed as part of L&T EduTech training. It supports inventory tracking, supplier management, stock monitoring, purchase and sales management, analytics dashboards, and cloud database integration.",
    links: [
      {
        label: "View Project",
        url: "https://warehousemanagement-with-web.onrender.com/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/WarehouseManagement-with-web"
      }
    ]
  },

  // ==========================================
  //  INDIAN CULTURAL HERITAGE - SIH 2025
  // ==========================================
  {
    id: "indian-cultural-heritage",
    title: "Indian Cultural Heritage",
    category: "Frontend",
    type: "SIH PROJECT 2025",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "UI/UX Design",
      "Responsive Design"
    ],
    icon: "https://media.istockphoto.com/id/914952106/vector/vector-set-of-indian-cartoon-doodle-objects.jpg?s=612x612&w=0&k=20&c=dDl3WIlv9Q9vhEhuy7YRyYy6EnQADsB-qoS_x-V3DTc=",
    description: "A digital platform highlighting India's rich cultural heritage, monuments, festivals, traditional arts, and historical landmarks through an engaging visual experience. Developed as a Smart India Hackathon 2025 project.",
    links: [
      {
        label: "Explore Project",
        url: "https://indian-cultural-heritage.vercel.app/"
      },
       
    ]
  },

  // ==========================================
  //  360 VR EXPERIENCE - NIELIT ROPAR
  // ==========================================
  {
    id: "vr-experience",
    title: "360° VR Experience",
    category: "AR/VR",
    type: "AR/VR BOOTCAMP PROJECT",
    tech: [
      "JavaScript",
      "360° Media",
      "Immersive Web",
      "Virtual Reality"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5tKammRppBQaIRxt9v714nGHtVPUH9JQ8pQ&s",
    description: "An immersive 360-degree virtual reality experience developed during the AR/VR bootcamp at NIELIT Ropar. The project allows users to explore interactive virtual environments, including college and hostel views, using immersive 360-degree media.",
    links: [
      {
        label: "College View",
        url: "https://tarun00544.github.io/AR-VR-3D/"
      },
      
      {
        label: "Hostel View",
        url: "https://hostel-vr.vercel.app/"
      }
    ]
  },

  // ==========================================
  //  ECOSMART PRO - SLIET HACKATHON PROJECT
  // ==========================================
  {
    id: "ecosmart-pro",
    title: "EcoSmart Pro",
    category: "Frontend",
    type: "SLIET HACKATHON PROJECT",
    tech: [
      "JavaScript",
      "UI/UX Design",
      "Energy Efficiency",
      "Responsive Design"
    ],
    icon: "https://i.pinimg.com/736x/5e/74/ec/5e74ec29fcf66a8b539f3e80a80042b1.jpg",
    description: "A smart, eco-friendly web solution designed to help users reduce electricity waste and improve energy efficiency through an intuitive and interactive digital experience. Developed during the SLIET Sangrur Hackathon.",
    links: [
      {
        label: "View Project",
        url: "https://smart-energy-saver-tan.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/Smart-Energy-Saver"
      }
    ]
  },

  // ==========================================
  //  FOOD EXPRESS
  // ==========================================
  {
    id: "food-express",
    title: "Food Express",
    category: "Frontend",
    tech: [
      "JavaScript",
      "UI/UX",
      "Payments UI",
      "Responsive Design"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFwD6wsvFB8VKZTeFoNxcyxPhhrHP-1nt4ZQ&s",
    description: "A food delivery web application featuring restaurant listings, interactive food menus, an intuitive ordering interface, and a responsive user experience.",
    links: [
      {
        label: "View Food Express",
        url: "https://foodexpress-fooddeliveryapp.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/fronted-UI-UX-Assignment3"
      }
    ]
  },

  // ==========================================
  // 12. DRUM KIT
  // ==========================================
  {
    id: "drum-kit",
    title: "Drum Kit",
    category: "Frontend",
    tech: [
      "JavaScript",
      "DOM Events",
      "Interactive UI"
    ],
    icon: "https://c8.alamy.com/comp/G2FWK6/drum-kit-icon-G2FWK6.jpg",
    description: "An interactive virtual drum kit that lets users play different drum sounds using keyboard keys or mobile touch controls, creating an engaging musical experience.",
    links: [
      {
        label: "Play Now",
        url: "https://drum-kit-three-tau.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/Drum-Kit"
      }
    ]
  },

  // ==========================================
  //  SOLVEMATE AI
  // ==========================================
  {
    id: "solvemate-ai",
    title: "SolveMate AI",
    category: "Frontend",
    tech: [
      "JavaScript",
      "UI Animation",
      "Interactive Design"
    ],
    icon: "https://img.freepik.com/premium-psd/3d-futuristic-smart-calculator-icon-with-advanced-ai-technology_653681-5232.jpg",
    description: "An advanced calculator application featuring a modern user interface, interactive functionality, and smooth animations for an engaging calculation experience.",
    links: [
      {
        label: "Try Now",
        url: "https://ai-calculator-bay.vercel.app/"
      }
    ]
  },

  // ==========================================
  //  ROCK PAPER SCISSORS
  // ==========================================
  {
    id: "rock-paper-scissors",
    title: "Rock Paper Scissors",
    category: "Frontend",
    tech: [
      "JavaScript",
      "Game Logic",
      "DOM Manipulation"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwyyhb3FPkhzx22mIfmg5b26XmHZwwzeohrWPljoIT30po4bmf9fzqIe95biiitIDGGeo&usqp=CAU",
    description: "An interactive Rock Paper Scissors game featuring dynamic gameplay, real-time score tracking, and engaging animations.",
    links: [
      {
        label: "Play Now",
        url: "https://rock-paper-scissors-xi-sage.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/RockPaperScissors"
      }
    ]
  },

  // ==========================================
  //  REGISTRATION PORTAL
  // ==========================================
  {
    id: "registration-portal",
    title: "Registration Portal",
    category: "Backend",
    tech: [
      "Authentication",
      "Form Validation",
      "JavaScript"
    ],
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiUwXwRZJZhR3USqUT-tfSz0uMACOMaEoU5A&s",
    description: "A user registration and authentication portal featuring form validation, structured input handling, and a modern user interface.",
    links: [
      {
        label: "Register Now",
        url: "https://registration-portal-henna.vercel.app/"
      },
      {
        label: "View Source Code",
        url: "https://github.com/tarun00544/Registration-Portal"
      }
    ]
  }, 
 // ==========================================
//  E-COMMERCE WEBSITE - L&T EDUTECH
// ==========================================
{
  id: "ecommerce-website",
  title: "E-Commerce Website",
  category: "Frontend",
  type: "L&T EDUTECH – 3RD SEM PROJECT",
  tech: [
    "HTML",
    "CSS",
    "JavaScript",
    "UI/UX Design",
    "Responsive Design"
  ],
  icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLvpkZCkbs1lW8WUKwLAJPm4dEjXRs90eAjQ&s",
  description: "A frontend e-commerce website developed as part of the 3rd semester project under L&T EduTech at Lamrin Tech Skills University. Built using HTML, CSS, and JavaScript, the project features product listings, shopping cart functionality, interactive product sections, and a responsive user-friendly shopping interface.",
  links: [
    {
      label: "Explore E-Commerce Website",
      url: "https://lnt-project1.vercel.app/"
    },
    {
      label: "View Source Code",
      url: "https://github.com/tarun00544/LNT-Project1"
    }
  ]
},

// ==========================================
//  DEVELOPER PORTFOLIO - L&T EDUTECH
// ==========================================
{
  id: "developer-portfolio",
  title: "Developer Portfolio",
  category: "Frontend",
  type: "L&T EDUTECH – 3RD SEM PROJECT",
  tech: [
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Design",
    "UI/UX Design"
  ],
  icon: "https://www.creativefabrica.com/wp-content/uploads/2022/07/29/Occupation-business-portfolio-icon-Graphics-35104847-1.jpg",
  description: "A personal developer portfolio website created as part of the 3rd semester frontend development project under L&T EduTech at Lamrin Tech Skills University. Designed using HTML, CSS, and JavaScript to showcase technical skills, projects, achievements, and personal information through a clean, modern, and responsive interface.",
  links: [
    {
      label: "View Portfolio Project",
      url: "https://lnt-project2.vercel.app/"
    },
    {
      label: "View Source Code",
      url: "https://github.com/tarun00544/LNT-Project2"
    }
  ]
},


];

const ABOUT_CONTENT = {
  intro: "I'm a B.Tech Computer Science student and Full Stack Developer passionate about building modern, scalable, and user-focused web applications. I enjoy transforming ideas into impactful digital products — from interactive user interfaces to powerful full-stack MERN applications. With a focus on clean design, efficient functionality, and real-world problem-solving, I strive to create digital experiences that deliver value to businesses and users.",
  education: {
    degree: "B.Tech in Computer Science Engineering",
    school: "Lamrin Tech Skills University, Ropar, Punjab",
    note: "Constantly learning and evolving as a developer.",
  },
  strengths: [
    { icon: "💡", title: "Innovation", text: "Creating innovative web applications that solve real-world problems with elegant and efficient solutions." },
    { icon: "🎯", title: "Dedication", text: "Bringing the same dedication from gym to coding, pushing limits and achieving excellence in every project." },
    { icon: "🧠", title: "Continuous Learner", text: "Actively exploring new tools and technologies across frontend, backend, and emerging AR/VR spaces." },
  ],
  goal: "Looking for opportunities to build impactful, user-focused software as a Full Stack Developer — while continuing to explore MERN-stack and AR/VR development.",
};

const SOCIAL_LINKS = [
  { label: "Email", url: "mailto:tarunsingh925954@gmail.com", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRajSNqOc_VpaTpQIMTp-0nSOnPJ1f7PZZ1sw&s" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/tarun-kumar-ba7941296", icon: "https://images.seeklogo.com/logo-png/24/1/linkedin-icon-logo-png_seeklogo-249364.png" },
  { label: "GitHub", url: "https://github.com/tarun005444", icon: "https://cdn-icons-png.flaticon.com/256/25/25231.png" },
  { label: "Instagram", url: "https://www.instagram.com/__tarun__singh00/", icon: "https://img.freepik.com/premium-psd/instagram-logo-social-media-icon_705838-13489.jpg" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=100055484945053", icon: "https://image.similarpng.com/file/similarpng/very-thumbnail/2020/04/Popular-Logo-facebook-icon-png.png" },
  { label: "YouTube", url: "https://www.youtube.com/@TarunBhakti00", icon: "https://similarpng.com/_next/image?url=https%3A%2F%2Fimage.similarpng.com%2Ffile%2Fsimilarpng%2Fvery-thumbnail%2F2020%2F04%2FYouTube-logo-glossy-social-media-png.png&w=3840&q=75" },
  { label: "Telegram", url: "https://web.telegram.org/k/", icon: "https://static.vecteezy.com/system/resources/thumbnails/016/716/472/small/telegram-icon-free-png.png" },
];

const ROLES = ["Full Stack Developer", "MERN Stack Developer", "Software Developer"];
