import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export const personalInfo = {
  name: "Vijay Babre",
  title: "Frontend Developer",
  email: "vijaybabre0@gmail.com",
  phone: "6366686159",
  location: "Hyderabad, Telangana",
  social: [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/in/vijay-babre-5b0795292",
    },
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/Vijay-babre",
    },
  ],
  contact: [
      {
        icon: Mail,
        text: "vijaybabre0@gmail.com",
        href: "mailto:vijaybabre0@gmail.com"
      },
      {
        icon: Phone,
        text: "+91 6366686159",
        href: "tel:6366686159"
      },
      {
        icon: MapPin,
        text: "Hyderabad, Telangana",
        href: "#"
      }
  ]
};

export const skills = [
  { name: "React.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "JavaScript (ES6+)", level: 90 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Redux", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "Express.js", level: 75 },
  { name: "MongoDB", level: 70 },
  { name: "HTML5 & CSS3", level: 95 },
  { name: "Git & GitHub", level: 85 },
  { name: "RESTful APIs", level: 85 },
  { name: "Material UI", level: 80 },
];

export const experience = [
  {
    company: "SSAP Tech Solutions",
    role: "Full Stack Intern",
    period: "08/2024 - 12/2024", 
    location: "Pune",
    description: "Built a full-stack Project Management System with project creation, calendar scheduling, task tracking, and real-time WebSocket chat."
  },
  {
    company: "CodeClause",
    role: "Intern",
    period: "12/2023 - 01/2024",
    location: "Pune",
    description: "Built a travel app with itinerary planning and location-based features. Developed an interactive quiz game."
  }
];

export const projects = [
  {
    title: "Project Management System",
    tech: ["React.js", "Springboot", "MongoDB", "Tailwind CSS", "Firebase"],
    period: "08/2024 - 12/2024",
    points: [
      "Developed a full-stack web application to manage projects, tasks, and users.",
      "Implemented admin-controlled user activation (pending/active) with OTP-based verification.",
      "Enabled task assignment, tracking, and real-time status updates.",
      "Integrated Cloudinary for managing images and document uploads.",
      "Real-time chat system using WebSockets."
    ]
  },
  {
    title: "Social Media Platform",
    tech: ["React.js", "Node.js", "MongoDB", "Redux"],
    period: "05/2024",
    link: "https://social-media-frontend-bf86.onrender.com",
    points: [
      "Developed a scalable full-stack social media platform with user authentication and post management.",
      "Integrated RESTful APIs with Node.js, Express.js, and MongoDB Atlas.",
      "Optimized performance with Redux, reducing interaction response time by 15%.",
      "Secured data handling with JWT authentication."
    ]
  }
];

export const education = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Govt First Grade College",
    period: "2021 - 2024",
    score: "6.53 CGPA"
  },
  {
    degree: "12th Standard",
    institution: "Chatrapati Shivaji Madhyemic College",
    period: "2019 - 2021",
    score: "80%"
  },
  {
    degree: "10th Standard",
    institution: "Shivaji High School Belkoni",
    period: "2019",
    score: "80%"
  }
];
