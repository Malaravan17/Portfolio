
import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Database,
  Cloud,
  Menu,
  X,
  ExternalLink,
  GraduationCap,
  Terminal,
  Globe,
} from "lucide-react";

import { motion } from "framer-motion";
import "./index.css";

const projects = [
  {
    title: "AI-Powered Farmer Assistant",
    category: "AI / ML · Full Stack",
    description:
      "An intelligent agricultural advisory assistant designed to help farmers access useful information, market insights and AI-powered recommendations.",
    technologies: ["Python", "FastAPI", "LLMs", "RAG", "PostgreSQL"],
    github: "https://github.com/Malaravan17/AI-powered-Farmer-Assistant",
    color: "mint",
    number: "01",
    featured: true,
    status: "In Development",
  },
  {
    title: "Personalized Voice Bot",
    category: "AI / ML · Team Project",
    description:
      "A personalized voice-enabled assistant that uses conversational AI to answer queries. My contribution included Twilio integration for automated department calls and SMS notifications based on query requirements.",
    technologies: ["Python", "FastAPI", "Twilio", "RAG", "LLMs", "PostgreSQL"],
    github: "",
    color: "lavender",
    number: "02",
    featured: true,
    status: "Team Project",
  },
  {
    title: "Student Dropout Predictor",
    category: "Machine Learning",
    description:
      "An explainable student early-warning system using XGBoost to identify dropout risk and AI-generated explanations to support intervention decisions.",
    technologies: ["Python", "XGBoost", "Scikit-learn", "Gemini"],
    github: "https://github.com/Malaravan17/hackorbit",
    color: "peach",
    number: "03",
    status: "Project",
  },
  {
    title: "Smart Canteen Management",
    category: "Full Stack Development",
    description:
      "A full-stack canteen management application with menu management, ordering, order tracking, inventory management and an AI-powered assistant. Previously deployed on AWS; currently offline due to hosting costs.",
    technologies: ["React", "FastAPI", "SQLite", "Gemini", "AWS"],
    github: "https://github.com/Malaravan17/Canteen-queue-management",
    color: "blue",
    number: "04",
    status: "Previously Deployed on AWS",
  },
];

const skills = [
  {
    title: "Programming",
    icon: Code2,
    color: "blue",
    items: ["Python", "C++", "SQL", "JavaScript"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    color: "mint",
    items: [
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "RAG",
      "LLMs",
      "Hugging Face",
    ],
  },
  {
    title: "Backend & Database",
    icon: Database,
    color: "lavender",
    items: ["FastAPI", "PostgreSQL", "SQLite", "SQLAlchemy", "REST APIs"],
  },
  {
    title: "Cloud & Tools",
    icon: Cloud,
    color: "peach",
    items: ["AWS EC2", "Docker", "Git", "GitHub", "Linux"],
  },
];

const learning = [
  "Data Structures & Algorithms",
  "System Design",
  "Database Management Systems",
  "Advanced Machine Learning",
  "Generative AI and RAG",
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Engineering", "#engineering"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="navbar">
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}

        <a
          className="nav-contact"
          href="mailto:your.email@example.com"
          onClick={() => setOpen(false)}
        >
          Let's Talk <ArrowUpRight size={15} />
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-container">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="availability">
          <span className="availability-dot" />
          Open to opportunities
        </div>

        <p className="eyebrow">HELLO, I'M</p>

        <h1>
          Malaravan E<span className="accent"></span>
        </h1>

        <h2>
          Software Engineer <br />
          <span className="gradient-text">& AI/ML Developer</span>
        </h2>

        <p className="hero-description">
          I build practical software applications and intelligent AI-powered
          solutions. Passionate about problem-solving, backend engineering,
          and turning ideas into real-world products.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Get in Touch
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Malaravan17"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Globe />
          </a>

          <a
            href="https://leetcode.com/u/MalaravanE/"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
          >
            <Code2 />
          </a>

          <a href="mailto:your.email@example.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="visual-circle">
          <div className="visual-inner">
            <BrainCircuit size={100} strokeWidth={1.1} />
            <span>BUILD · LEARN · INNOVATE</span>
          </div>
        </div>

        <div className="floating-card card-one">
          <Code2 size={19} /> Software Development
        </div>

        <div className="floating-card card-two">
          <BrainCircuit size={19} /> Artificial Intelligence
        </div>

        <div className="floating-card card-three">
          <Terminal size={19} /> Problem Solving
        </div>
      </motion.div>

      <a href="#about" className="scroll-indicator">
        SCROLL TO EXPLORE ↓
      </a>
    </section>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section-container section-padding">
      <SectionHeading
        label="GET TO KNOW ME"
        title="A little about me."
        description="The person behind the code."
      />

      <div className="about-grid">
        <div className="about-main">
          <p>
            I'm a student passionate about software engineering and
            Artificial Intelligence. I enjoy building applications that
            solve practical problems and exploring how technology can
            make everyday processes smarter.
          </p>

          <p>
            My interests span backend development, machine learning,
            AI-powered applications, and system design. I continuously
            work on strengthening my programming and problem-solving skills.
          </p>

          <p>
            I believe in learning by building, collaborating with teams,
            and improving through real-world projects.
          </p>
        </div>

        <div className="about-highlight">
          <GraduationCap size={34} />
          <h3>Always Growing</h3>
          <p>
            Exploring the intersection of software engineering,
            intelligent systems, and scalable applications.
          </p>
          <span>LEARN · BUILD · IMPROVE</span>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-container section-padding">
      <SectionHeading
        label="MY TOOLKIT"
        title="Technologies I work with."
        description="Tools and technologies I use to build applications and solve problems."
      />

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <motion.div
              className={`skill-card ${skill.color}`}
              key={skill.title}
              whileHover={{ y: -5 }}
            >
              <div className="skill-icon">
                <Icon size={25} />
              </div>

              <h3>{skill.title}</h3>

              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-container section-padding">
      <SectionHeading
        label="SELECTED WORK"
        title="Projects I've built."
        description="A collection of projects where I explore ideas, solve problems, and build practical solutions."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <motion.article
            className={`project-card ${project.color} ${
              project.featured ? "featured-project" : ""
            }`}
            key={project.number}
            whileHover={{ y: -7 }}
            transition={{ duration: 0.2 }}
          >
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-status">{project.status}</span>
            </div>

            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Repository <ArrowUpRight size={17} />
              </a>
            ) : (
              <span className="project-link project-private">
                Team Project <ExternalLink size={17} />
              </span>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Engineering() {
  return (
    <section id="engineering" className="section-container section-padding">
      <SectionHeading
        label="BEYOND THE CODE"
        title="Engineering mindset."
        description="Building applications is only one part of software engineering. Understanding how to deploy, maintain, and scale them matters too."
      />

      <div className="engineering-grid">
        <div className="engineering-card engineering-blue">
          <Cloud size={30} />
          <h3>Cloud & Deployment</h3>
          <p>
            Hands-on experience deploying a full-stack application using
            AWS EC2. Exploring Docker-based deployment and cloud infrastructure.
          </p>
          <div className="engineering-tags">
            <span>AWS EC2</span>
            <span>Docker</span>
            <span>Linux</span>
          </div>
        </div>

        <div className="engineering-card engineering-mint">
          <Database size={30} />
          <h3>Backend Architecture</h3>
          <p>
            Interested in designing maintainable APIs, database structures,
            layered backend architectures, and reliable data flows.
          </p>
          <div className="engineering-tags">
            <span>FastAPI</span>
            <span>PostgreSQL</span>
            <span>REST APIs</span>
          </div>
        </div>

        <div className="engineering-card engineering-lavender">
          <BrainCircuit size={30} />
          <h3>System Design</h3>
          <p>
            Learning scalable architecture, caching, load balancing,
            database optimization, monitoring, and distributed systems.
          </p>
          <div className="engineering-tags">
            <span>Scalability</span>
            <span>Load Balancing</span>
            <span>DBMS</span>
          </div>
        </div>
      </div>

      <div className="deployment-note">
        <span className="note-icon">✦</span>
        <div>
          <h3>Deployment is part of the engineering journey.</h3>
          <p>
            My Smart Canteen project was previously deployed on AWS.
            It is currently offline because of hosting costs. I'm continuing
            to explore cost-efficient and scalable deployment approaches.
          </p>
        </div>
      </div>
    </section>
  );
}

function Learning() {
  return (
    <section className="section-container section-padding learning-section">
      <SectionHeading
        label="CURRENTLY EXPLORING"
        title="Learning never stops."
        description="Areas I'm actively working to improve."
      />

      <div className="learning-list">
        {learning.map((item, index) => (
          <div className="learning-item" key={item}>
            <span>0{index + 1}</span>
            <p>{item}</p>
            <ArrowUpRight size={18} />
          </div>
        ))}
      </div>
    </section>
  );
}

function CodingProfiles() {
  return (
    <section className="section-container section-padding">
      <SectionHeading
        label="PROBLEM SOLVING"
        title="Code. Practice. Improve."
        description="Strengthening my programming fundamentals through consistent problem-solving."
      />

      <div className="coding-grid">
        <a
          className="coding-card"
          href="https://leetcode.com/u/MalaravanE/"
          target="_blank"
          rel="noreferrer"
        >
          <Code2 size={30} />
          <div>
            <h3>LeetCode</h3>
            <p>Explore my coding practice and problem-solving journey.</p>
          </div>
          <ArrowUpRight />
        </a>

        <a
          className="coding-card"
          href="https://github.com/Malaravan17"
          target="_blank"
          rel="noreferrer"
        >
          <Globe size={30} />
          <div>
            <h3>GitHub</h3>
            <p>Explore my repositories, projects, and development work.</p>
          </div>
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container contact-content">
        <p className="eyebrow">LET'S CONNECT</p>

        <h2>
          Have an idea?
          <br />
          <span>Let's build something.</span>
        </h2>

        <p>
          I'm interested in opportunities, collaborations, and
          conversations around software engineering and AI.
        </p>

        <a href="mailto:your.email@example.com" className="primary-button">
          <Mail size={18} /> Say Hello
        </a>

        <div className="contact-socials">
          <a
            href="https://github.com/Malaravan17"
            target="_blank"
            rel="noreferrer"
          >
            <Globe /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Globe /> LinkedIn
          </a>

          <a href="mailto:your.email@example.com">
            <Mail /> Email
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Malaravan. Built with passion.</p>
      <a href="#home">Back to top ↑</a>
      <span>Higher. Further. Faster. 🚀</span>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Engineering />
        <Learning />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
