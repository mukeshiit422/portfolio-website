import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';

// Experience Section Logo's
import lowesLogo from './assets/company_logo/lowes.png';
import strideLogo from './assets/company_logo/stride.png';
import byjusLogo from './assets/company_logo/Byjus-Logo.jpg';

// Education Section Logo's
import collegeLogo from './assets/education_logo/collegeLogo.png';
import twelvethLogo from './assets/education_logo/twelvethLogo.jpeg';
import tenthLogo from './assets/education_logo/tenthLogo.jpg';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: lowesLogo,
      role: "Fullstack Developer",
      company: "Lowe's",
      date: "May 2025 - Present",
      desc: ["QR based Authentication: Developed QR-based login flow using Okta/Auth0 Device Authorization Grant, allowing seamless and secure authentication via QR code scanning for kiosk and mobile interfaces. improved login success rate by 30% and reduced average authentication time by 40%.",
            "Business Rules Management Module: Built a Remix page for managing business rules (CRUD) with Excel bulk import, cutting manual entry time by 60%. Developed a dynamic table with sorting, filtering, and search, boosting task efficiency by 40%."],
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "ReactJS",
        "TypeScript",
        "Remix",
        "Tailwind CSS",
        "Spring Boot",
        "Redux",
        "Zustand",
      ],
    },
    {
      id: 1,
      img: strideLogo,
      role: "Fullstack Engineer(Founding Engineer)",
      company: "Stride",
      date: "Febr 2024 - March 2025",
     desc: ["System Integration: Automated HRA data workflows through seamless system integrations, reducing manual entry errors by 70% and improving compliance accuracy by 50%.",
            "End-to-End Module Development: Designing and delivering the full-stack Merit View module, improving API response time by ~88% (from ~6s to ~700ms) and elevating overall UI performance.",
            "High-Volume Data Processing: Building a scalable bulk upload tool to handle 500+ records/sessions, significantly reducing manual workload and enhancing processing efficiency.",
            "Front-End Performance Optimization: Troubleshooting & fixing React state, memory leak, and re-rendering issues, achieving a 5x improvement in UI load time (from ~10s to ~2s).",
            "Search Functionality Implementation: Developing a cross-platform search feature to boost discoverability, streamline user navigation, and improve system responsiveness.",
            "Workflow Automation: Built an automated email system to notify managers on task completion, boosting communication efficiency by 60% and task visibility by 50%."
          ],
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "PostgreySql",
        "NodeJs"
      ],
    },
    {
      id: 2,
      img: byjusLogo,
      role: "Software Developer",
      company: "Byjus",
      date: "May 2022 - Febr 2024",
      desc: ["EdTech Module Implementation: Designed and developed key learning features—including the English Course interface, Annotations, End-Class Disposition, and SM Trial Class flow—boosting student engagement by 45% and enhancing instructional efficiency by 40%.",
            "Live Class Platform Integration: Built a unified session system for Aakash, BYJU’S, and Neo live classes, boosting scalability by 50%, resource efficiency by 40%, and code reusability by 60%.",
            "API Design & Routing: Constructed backend APIs supporting multiple route patterns and dynamic URL parameters, increasing API flexibility by 50% and improving backend performance by 35%.",
            "User Profile Enhancements: Built profile management features with profile picture validation and update, increasing profile completion by 50% and improving system consistency by 40%.",
            "Video Conferencing Upgrade: Migrated video infrastructure from Agora and Twilio to HMS, boosting audio/video quality by 40%, reducing latency by 35%, cutting dependencies by 60%, and lowering costs by 45%."
          ],
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "Figma",
        "Material UI",
        "ReactJs"
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: collegeLogo,
      school: "IIT Ropar",
      date: "May 2018 - May 2022",
      grade: "7.26 CGPA",
      desc: "I have completed my Btech from IIT ROPAR, Punjab. During this period, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems & Web Development. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at IIT ROPAR has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Electrical & Electronics Engineering- EEE",
    },
    {
      id: 1,
      img: twelvethLogo,
      school: "RR College, Sheohar",
      date: "Apr 2017 - March 2018",
      grade: "83.4%, District Topper & 7th State Topper",
      desc: "I completed my class 12 education from RR College, Sheohar, under the BSEB board, where I studied Physics, Chemistry, and Mathematics (PCM) & ENglish.",
      degree: "BSEB(XII) - PCM",
    },
    {
      id: 2,
      img: tenthLogo,
      school: "Nawab High School, Sheohar",
      date: "Apr 2014 - March 2014",
      grade: "84.4%, 3rd District Topper",
      desc: "I completed my class 10 education from Nawab High School, Sheohar, under the BSEB board, where I studied Science, Math, English, Social Sciend & Hindi.",
      degree: "BSEB(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Detector",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/mukeshiit422/github-profile-detector",
      webapp: "https://github-profile-detector-eta.vercel.app/",
    },
    {
      id: 1,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/mukeshiit422/movie-recommendor",
      webapp: "https://movie-recommendor-self.vercel.app/",
    },
    
    {
      id: 2,
      title: "Task Reminder Chrome Extension Tool",
      description:
        "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
      image: taskremLogo,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      github: "https://github.com/mukeshiit422/task-reminder",
      webapp: "",
    }
  ];  