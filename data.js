// Enterprise Portfolio Data for Yathish Kumar B
const portfolioData = {
  personalInfo: {
    name: "Yathish Kumar B",
    title: "Full-Stack MERN Developer & AWS Cloud Specialist",
    subtitle: "MCA Graduate (90.11% Distinction) | IEEE-Published AI Researcher | Entry-Level Ready",
    location: "Mangalore, Karnataka, India",
    email: "yathishkumarb2001@gmail.com",
    phone: "+91 8277196084",
    website: "https://codenovas.in",
    github: "https://github.com/Yathish2001",
    linkedin: "https://linkedin.com/in/yathish-kumar-b-956237265",
    summary: "High-performing Master of Computer Applications (MCA) graduate (90.11% distinction) and Fresher with proven technical proficiency in building production-grade MERN stack applications, automating AWS cloud deployments (EC2, S3), and orchestrating CI/CD pipelines. Primary author of an IEEE-published research paper on AI Chatbot systems developed for MCA major project. Founder of the Codenovas Technologies web initiative."
  },

  stats: [
    { label: "MCA Academic Score", value: "90.11%", badge: "Distinction Rank", desc: "Srinivas Institute of Technology" },
    { label: "IEEE Publication", value: "1 Paper", badge: "AI Research", desc: "IEEE Conference Proceedings" },
    { label: "Cloud & DevOps", value: "AWS & Jenkins", badge: "Micro Degree", desc: "EC2, S3, Webhooks" },
    { label: "Full Stack Projects", value: "5+ Apps", badge: "MERN Stack", desc: "Production & Academic" }
  ],

  codeSnippets: {
    chatbot: `// MERN Chatbot Controller (Node.js & MongoDB)
const express = require('express');
const router = express.Router();
const ChatSession = require('../models/ChatSession');

router.post('/api/chat/message', async (req, res) => {
  const { sessionId, userMessage } = req.body;
  try {
    const session = await ChatSession.findById(sessionId);
    const botResponse = await generateAIResponse(userMessage);
    
    session.messages.push({ role: 'user', content: userMessage });
    session.messages.push({ role: 'assistant', content: botResponse });
    await session.save();

    res.status(200).json({ success: true, botResponse, history: session.messages });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Chat Processing Failed' });
  }
});`,

    cicd: `// Jenkinsfile AWS S3 Deployment Pipeline
pipeline {
    agent any
    environment {
        AWS_S3_BUCKET = 's3://codenovas-static-hosting'
        AWS_DEFAULT_REGION = 'ap-south-1'
    }
    stages {
        stage('Checkout Source') {
            steps { git branch: 'main', url: 'https://github.com/Yathish2001/portfolio.git' }
        }
        stage('Build Assets') {
            steps { sh 'npm install && npm run build' }
        }
        stage('Deploy to AWS S3') {
            steps { sh 'aws s3 sync ./dist $AWS_S3_BUCKET --delete' }
        }
    }
}`,

    schema: `// MERN Chatbot Mongo Schema Architecture
const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const ChatSessionSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  sessionTitle: { type: String, default: 'AI Chat Conversation' },
  messages: [MessageSchema]
}, { timestamps: true });

module.exports = mongoose.model('ChatSession', ChatSessionSchema);`
  },

  skills: {
    frontend: [
      { name: "React.js", level: 90, status: "Advanced", desc: "Hooks, Context API, SPA Routing" },
      { name: "JavaScript (ES6+)", level: 92, status: "Expert", desc: "Async/Await, DOM, ES Modules" },
      { name: "HTML5 & CSS3", level: 95, status: "Master", desc: "Flexbox, CSS Grid, Glassmorphism" },
      { name: "Responsive Web Design", level: 92, status: "Advanced", desc: "Mobile First, Breakpoints" },
      { name: "REST API Integration", level: 90, status: "Advanced", desc: "Fetch API, Axios, JSON" }
    ],
    backend: [
      { name: "Node.js", level: 88, status: "Proficient", desc: "Event Loop, Express Routing" },
      { name: "Express.js", level: 88, status: "Proficient", desc: "Middleware, REST Architecture" },
      { name: "MongoDB", level: 85, status: "Proficient", desc: "Mongoose Schema, Aggregation" },
      { name: "MySQL", level: 82, status: "Intermediate", desc: "Relational Queries, Joins" },
      { name: "Authentication & Security", level: 84, status: "Proficient", desc: "JWT, Session Handling" }
    ],
    cloudDevops: [
      { name: "AWS Cloud Services", level: 85, status: "Internship Practical", desc: "EC2 Virtual Servers, S3 Bucket Hosting" },
      { name: "Jenkins CI/CD", level: 82, status: "Internship Practical", desc: "Automated Build & Deployment Pipelines" },
      { name: "GitHub Webhooks & Actions", level: 85, status: "Proficient", desc: "Push-Triggered Workflows" },
      { name: "Git & Version Control", level: 90, status: "Advanced", desc: "Branching, Merging, Repositories" }
    ],
    tools: [
      { name: "Postman", level: 90, status: "Advanced", desc: "API Testing & Endpoint Mocking" },
      { name: "VS Code", level: 95, status: "Master", desc: "Extensions, Debugging, Environment" },
      { name: "GitHub", level: 92, status: "Advanced", desc: "Repository Management, Pull Requests" },
      { name: "npm / Yarn", level: 88, status: "Proficient", desc: "Dependency & Package Scripting" }
    ]
  },

  projects: [
    {
      id: "ai-chatbot",
      title: "AI Chatbot Web Application",
      category: "mern-ai",
      categoryLabel: "MCA Major Project • IEEE Published",
      featured: true,
      badge: "MCA Final Year Project | IEEE Published",
      description: "A real-time AI conversational chatbot system leveraging the MERN stack with automated response engines and persistent conversation history. Accepted and published in IEEE conference proceedings.",
      details: [
        "MCA Final Year Major Project developed at Srinivas Institute of Technology (VTU).",
        "Architected Node.js & Express RESTful API backend handling real-time user prompts.",
        "Built responsive React.js chat interface with typing indicators and dark glassmorphic styling.",
        "Engineered persistent conversation session storage using MongoDB document schemas.",
        "Evaluated system response times and benchmarked latency for IEEE publication."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "IEEE Research"],
      githubUrl: "https://github.com/Yathish2001",
      liveUrl: "https://codenovas.in"
    },
    {
      id: "codenovas",
      title: "Codenovas Technologies Portal",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: true,
      badge: "Personal Web Initiative",
      description: "Official web development and digital services portal (codenovas.in) showcasing web application solutions, client consultation features, and self-initiated project portfolios.",
      details: [
        "Built and launched codenovas.in as a personal web development initiative.",
        "Designed service listings, interactive project showcase, and contact information.",
        "Developed self-initiated applications including an e-commerce platform, community portal, and home services site.",
        "Optimized mobile responsiveness, SEO tags, and Lighthouse performance scores."
      ],
      techStack: ["React.js", "JavaScript", "HTML5", "CSS3", "AWS S3", "Responsive UI"],
      githubUrl: "https://github.com/Yathish2001",
      liveUrl: "https://codenovas.in"
    },
    {
      id: "areca-ecommerce",
      title: "Eco-Friendly Areca Leaf E-Commerce",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: true,
      badge: "Full Stack Project",
      description: "Full-stack e-commerce application for eco-friendly areca leaf products featuring product search, shopping cart management, order tracking, and payment gateway integration.",
      details: [
        "Developed dynamic product catalog with real-time filtering and shopping cart states.",
        "Integrated payment gateway API for customer order checkout handling.",
        "Implemented order tracking workflow connecting customers with verified providers."
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Payment Gateway"],
      githubUrl: "https://github.com/Yathish2001",
      liveUrl: "https://codenovas.in"
    },
    {
      id: "home-services",
      title: "On-Demand Home Services Marketplace",
      category: "fullstack",
      categoryLabel: "Full Stack",
      featured: false,
      badge: "Full Stack Project",
      description: "On-demand marketplace web application connecting local users with verified home service providers and technicians.",
      details: [
        "Designed dual portal architecture for service seekers and service providers.",
        "Implemented provider directory, service request bookings, and booking status tracking."
      ],
      techStack: ["React.js", "Node.js", "MongoDB", "Express.js", "REST APIs"],
      githubUrl: "https://github.com/Yathish2001",
      liveUrl: "https://codenovas.in"
    },
    {
      id: "cicd-aws",
      title: "Jenkins & AWS S3 CI/CD Automation",
      category: "devops",
      categoryLabel: "Cloud & DevOps",
      featured: true,
      badge: "AWS Internship Project",
      description: "Automated build and continuous delivery pipeline developed during AWS & DevOps Internship at Micro Degree using Jenkins and GitHub webhooks.",
      details: [
        "Configured Jenkins server linked with GitHub webhooks for push-triggered builds.",
        "Automated static asset bundling and synchronized deployment to AWS S3 buckets.",
        "Configured bucket policies, CORS settings, and S3 static web hosting routing rules.",
        "Applied version control best practices and automated deployment workflows."
      ],
      techStack: ["Jenkins", "AWS S3", "AWS EC2", "GitHub Webhooks", "Git", "DevOps"],
      githubUrl: "https://github.com/Yathish2001",
      liveUrl: "https://codenovas.in"
    }
  ],

  publication: {
    title: "AI Chatbot using MERN Stack",
    publisher: "IEEE Conference Proceedings",
    status: "MCA Final Year Project Research Paper",
    summary: "Academic research paper covering architectural design, message queue handling, persistent conversation storage, and performance evaluation of an AI conversational chatbot constructed with MongoDB, Express.js, React.js, and Node.js.",
    keyTakeaways: [
      "Developed as MCA Final Year Major Project at Srinivas Institute of Technology (VTU).",
      "Full-stack MERN architectural paradigm for automated responses and chat history.",
      "Accepted and published in official IEEE conference proceedings."
    ]
  },

  experience: [
    {
      role: "AWS & DevOps Intern",
      company: "Micro Degree",
      location: "Mangalore, Karnataka",
      period: "2024 (1 Month Internship)",
      type: "Cloud Internship",
      description: "Gained hands-on practical experience in AWS cloud infrastructure management and automated CI/CD deployment pipelines.",
      points: [
        "Gained hands-on experience with AWS (EC2, S3) and implemented CI/CD pipeline automation using Jenkins and GitHub webhooks.",
        "Practised DevOps workflows including version control, continuous integration, and cloud deployment best practices."
      ]
    },
    {
      role: "Web Developer (Personal Initiative)",
      company: "Codenovas Technologies",
      location: "Mangalore, Karnataka",
      period: "2026 - Present",
      type: "Self-Initiated Web Portal",
      description: "Personal web development initiative (codenovas.in) offering web application solutions and self-initiated projects.",
      points: [
        "Built and launched codenovas.in, a services website offering web development and web application solutions.",
        "Developed self-initiated projects including an e-commerce platform, a community web app, and a home services listing site."
      ]
    }
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Srinivas Institute of Technology, VTU",
      location: "Mangalore",
      year: "2025",
      score: "90.11%",
      highlight: "Graduated with Distinction"
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Vivekananda Degree College, Mangalore University",
      location: "Mangalore",
      year: "2023",
      score: "72.01%",
      highlight: "First Class"
    },
    {
      degree: "Pre-University Course (PUC)",
      institution: "Vivekananda PU College",
      location: "Puttur",
      year: "2020",
      score: "61.33%",
      highlight: "Science Stream"
    },
    {
      degree: "SSLC",
      institution: "Govt. Junior College",
      location: "Uppinangady",
      year: "2018",
      score: "77.44%",
      highlight: "Secondary School Certification"
    }
  ],

  certifications: [
    { title: "AWS & DevOps Internship Completion Certificate", issuer: "Micro Degree, Mangalore", year: "2024" },
    { title: "AI Chatbot using MERN Stack", issuer: "IEEE Published Research (MCA Project)", year: "IEEE" },
    { title: "Deep Learning and Machine Learning using Python", issuer: "IBM", year: "Certification" },
    { title: "Ethical Hacking Certification", issuer: "ETHNOTECH", year: "Certification" },
    { title: "Python Fundamentals", issuer: "Great Learning", year: "Certification" }
  ],

  languages: [
    { name: "English", level: "Full Professional" },
    { name: "Kannada", level: "Native / Bilingual" },
    { name: "Hindi", level: "Professional Working" },
    { name: "Tulu", level: "Native / Spoken" }
  ]
};
