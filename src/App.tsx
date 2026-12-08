import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Moon, Sun, Github, Linkedin, Mail,
  Menu, X, Code2, BrainCircuit, Layers3, Trophy, BriefcaseBusiness,
  GraduationCap, Terminal, ExternalLink, Sparkles
} from "lucide-react";

type Project = {
  name: string; category: string; description: string; stack: string[];
  status?: string; highlight?: string;
};

const projects: Project[] = [
  {
    name: "CampusGPT", category: "AI + Full Stack",
    description: "An academic assistant concept that uses textbook content, OCR and retrieval to answer student questions and analyse question banks and previous-year papers.",
    stack: ["React", "Spring Boot", "Python", "OCR", "RAG", "MySQL"], status: "In development"
  },
  {
    name: "Atlantis", category: "AI",
    description: "An AI-focused hackathon project recognised among the Top 10 teams at HackEx'26.",
    stack: ["AI", "Agentic workflows"], highlight: "Top 10 / 70 · HackEx'26"
  },
  {
    name: "Varchasva", category: "Social Impact",
    description: "A disaster-response-focused project recognised at BITS N Bytes.",
    stack: ["Project technologies to be added"], highlight: "Top 15 / 250+ · Award"
  },
  {
    name: "UAV", category: "AI / Engineering",
    description: "A hackathon project presented at Confluence 2.0, reaching the Top 100.",
    stack: ["Project technologies to be added"], highlight: "Top 100 / 500+"
  },
  {
    name: "Far Away", category: "Hackathon",
    description: "A project that reached the Top 100 in an international competition.",
    stack: ["Project technologies to be added"], highlight: "Top 100 / 1,100+"
  },
  {
    name: "BudgetIQ", category: "Data / Analytics",
    description: "A budget analytics project built with Python data tools, with a planned expansion into a full-stack application.",
    stack: ["Python", "NumPy", "Pandas", "Matplotlib", "FastAPI", "SQLite"]
  },
  {
    name: "AlumLink", category: "Web / Platform",
    description: "An alumni networking concept focused on mentorship, guidance and connections between students and alumni.",
    stack: ["Stack details to be added"]
  },
  {
    name: "BusinessIQ", category: "AI / Business",
    description: "An AI-oriented business intelligence project.",
    stack: ["Stack details to be added"]
  },
  {
    name: "ReflecTrackAI", category: "AI",
    description: "A project associated with an NHAI hackathon.",
    stack: ["Stack details to be added"]
  },
  {
    name: "PrahariAI", category: "AI",
    description: "An AI project submitted to the Economic Times AI Hackathon.",
    stack: ["Stack details to be added"]
  },
  {
    name: "SentinelAI", category: "AI",
    description: "A project submitted to the Karnataka Police Datathon.",
    stack: ["Stack details to be added"]
  },
  {
    name: "Relief Camp Tracker", category: "Java / Social Impact",
    description: "A Java-based project centred on relief camp management.",
    stack: ["Java", "Stack details to be added"]
  },
  {
    name: "GrainSilo", category: "Java / DBMS",
    description: "An academic project associated with Java and database management.",
    stack: ["Java", "DBMS"]
  },
  {
    name: "SmartQueue", category: "Java / DBMS",
    description: "A queue-management academic project.",
    stack: ["Java", "DBMS"]
  }
];

const achievements = [
  { title: "Top 10", event: "HackEx'26", detail: "Atlantis · Excel Engineering College", icon: Trophy },
  { title: "Top 15 + Award", event: "BITS N Bytes", detail: "Varchasva · Disaster Response Management", icon: Trophy },
  { title: "Top 100", event: "Confluence 2.0", detail: "UAV · 500+ participating teams", icon: Trophy },
  { title: "Top 100", event: "ZUUP International", detail: "Far Away · 1,100+ participating teams", icon: Trophy }
];

const skills = [
  { title: "Languages", items: ["Java", "Python", "C", "C++", "JavaScript", "SQL"] },
  { title: "Full Stack", items: ["React", "HTML", "CSS", "Spring Boot", "REST APIs"] },
  { title: "AI & Data", items: ["LLM APIs", "RAG concepts", "OCR integration", "Pandas", "NumPy", "Matplotlib"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "MySQL", "Power BI", "Tableau", "Playwright"] }
];

function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    (localStorage.getItem("vishal-theme") as "dark" | "light") || "dark"
  );
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("vishal-theme", theme);
  }, [theme]);

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const visibleProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  const navItems = ["About", "Skills", "Coding Profiles", "Projects", "Achievements", "Experience", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">V</span><span>Vishal</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
           {navItems.map(item => (
  <a
    key={item}
    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
    onClick={closeMenu}
  >
    {item}
  </a>
))}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" aria-label="Toggle colour theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
              <span className="status-pulse" /> OPEN TO LEARNING & OPPORTUNITIES
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .08 }}>
              Hi, I'm <span className="gradient-text">Vishal</span><br />
              I build things for<br className="desktop-break" /> the <span className="outline-text">intelligent</span> web.
            </motion.h1>
            <motion.p className="hero-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>
              Where Full Stack Engineering Meets Artificial Intelligence.
            </motion.p>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
              I'm a B.Tech Artificial Intelligence and Data Science student who enjoys turning ideas into useful, thoughtful software — from full-stack applications to AI-powered experiences.
            </motion.p>
            <motion.div className="hero-buttons" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <Mail size={16} /></a>
            </motion.div>
            <div className="social-row">
              <a href="https://github.com/mvishal-17" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href="https://linkedin.com/in/vishal-m-adsece" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="https://leetcode.com/u/NexAlgo" target="_blank" rel="noreferrer" aria-label="LeetCode">LeetCode</a>
              <span className="social-divider" />
              <span>Coimbatore, India</span>
            </div>
          </div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96, x: 15 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .7, delay: .2 }}>
            <div className="visual-glow" />
            <div className="portrait-frame">
              <div className="portrait-placeholder">
                <img className="profile-photo" src="/profile.jpg" alt="Vishal" />
              </div>
              <div className="portrait-caption"><span className="caption-dot" /> Building · Learning · Shipping</div>
            </div>
            <div className="floating-card card-code"><Terminal size={16} /><span>const ideas = build();</span></div>
            <div className="floating-card card-ai"><BrainCircuit size={17} /><span>AI × Engineering</span></div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          </motion.div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE</span><i />
            <span>BUILDER BY PRACTICE</span><i />
            <span>ENGINEER IN THE MAKING</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionHeading kicker="A LITTLE ABOUT ME" title={<>Curiosity meets <span className="gradient-text">craft.</span></>} />
          <div className="about-grid">
            <div className="about-main">
              <p className="large-copy">I enjoy working at the intersection of <strong>software engineering</strong> and <strong>artificial intelligence</strong>.</p>
              <p>I'm currently pursuing B.Tech in Artificial Intelligence and Data Science at Sri Eshwar College of Engineering. I like exploring how ideas become reliable products — understanding the problem, building the application, integrating intelligence and refining the experience.</p>
              <p>Hackathons and hands-on projects have helped me learn by building, collaborating and iterating. I'm working towards becoming an engineer who can take an idea from concept to deployment.</p>
            </div>
            <div className="about-side">
              <div className="info-card"><GraduationCap /><div><span>EDUCATION</span><strong>B.Tech · AI & Data Science</strong><small>Sri Eshwar College of Engineering</small></div></div>
              <div className="info-card"><Code2 /><div><span>FOCUS</span><strong>Full Stack + AI Engineering</strong><small>Building practical, intelligent products</small></div></div>
              <div className="info-card"><Sparkles /><div><span>CURRENTLY EXPLORING</span><strong>RAG · LLMs · Application Architecture</strong><small>Learning through hands-on development</small></div></div>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <SectionHeading kicker="MY TOOLKIT" title={<>Tools I use to <span className="gradient-text">build.</span></>} />
          <div className="skills-grid">
            {skills.map((group, i) => <motion.div className="skill-card" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div className="skill-card-top"><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3></div>
              <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
            </motion.div>)}
          </div>
          <p className="micro-note">Skills reflect my current learning and project experience; I keep expanding this toolkit.</p>
        </section>

        <section className="content-section section-wrap" id="coding-profiles">
          <SectionHeading kicker="PROBLEM SOLVING" title={<>Consistent practice. <span className="gradient-text">Continuous growth.</span></>} />
          <div className="profile-links-grid">
            <a className="profile-link-card" href="https://leetcode.com/u/NexAlgo" target="_blank" rel="noreferrer">
              <div><span>LEETCODE</span><strong>NexAlgo</strong><small>Problem-solving profile</small></div><ArrowUpRight size={18} />
            </a>
            <a className="profile-link-card" href="https://www.hackerrank.com/" target="_blank" rel="noreferrer">
              <div><span>HACKERRANK</span><strong>mvishal_2025aids</strong><small>Username: mvishal_2025aids</small></div><ArrowUpRight size={18} />
            </a>
            <div className="profile-link-card profile-link-static">
              <div><span>SKILLRACK</span><strong>ic25btecr0491</strong><small>SkillRack ID</small></div><Terminal size={18} />
            </div>
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-wrap">
            <SectionHeading kicker="SELECTED WORK & EXPERIMENTS" title={<>Things I've <span className="gradient-text">worked on.</span></>} />
            <p className="section-lead">A mix of hackathon builds, academic work and ideas in progress. Each project is a chance to learn something new.</p>
            <div className="filter-row">
              {categories.map(category => <button key={category} className={filter === category ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(category)}>{category}</button>)}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project, i) => <motion.article layout className="project-card" key={project.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * .06 }}>
                <div className="project-topline"><span>{project.category}</span><span className="project-arrow"><ArrowUpRight size={17} /></span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.highlight && <div className="project-highlight"><Trophy size={14} /> {project.highlight}</div>}
                {project.status && <div className="project-status">{project.status}</div>}
                <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              </motion.article>)}
            </div>
            <p className="micro-note">Project descriptions and technology lists will be expanded with verified implementation details. GitHub and live-demo links can be added once you share them.</p>
          </div>
        </section>

        <section className="content-section section-wrap" id="achievements">
          <SectionHeading kicker="MILESTONES" title={<>Built, presented, <span className="gradient-text">recognised.</span></>} />
          <div className="achievement-grid">
            {achievements.map((item, i) => <motion.div className="achievement-card" key={item.event} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div className="achievement-icon"><item.icon size={19} /></div><div className="achievement-rank">{item.title}</div><h3>{item.event}</h3><p>{item.detail}</p>
            </motion.div>)}
          </div>
          <div className="other-achievements">
            <span className="other-label">ALSO PARTICIPATED IN</span>
            <span>Economic Times AI Hackathon · Karnataka Police Datathon · NHAI Hackathon</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="experience">
          <SectionHeading kicker="EXPERIENCE & LEARNING" title={<>Learning by <span className="gradient-text">building.</span></>} />
          <div className="timeline">
            <div className="timeline-line" />
            <div className="timeline-item">
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-content">
                <div className="timeline-meta"><span>INTERNSHIP</span><span>2026</span></div>
                <h3>Full Stack Development Intern</h3>
                <h4>eSales Technology</h4>
                <p>Hands-on exposure to application development, working with Java, Spring Boot, MySQL and frontend technologies. Built a Student Management application and practised API development, CRUD workflows, validation and testing.</p>
                <div className="project-tags"><span>Java</span><span>Spring Boot</span><span>MySQL</span><span>Frontend</span><span>Playwright</span></div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"><GraduationCap size={17} /></div>
              <div className="timeline-content">
                <div className="timeline-meta"><span>EDUCATION</span><span>2025 — PRESENT</span></div>
                <h3>B.Tech, Artificial Intelligence and Data Science</h3>
                <h4>Sri Eshwar College of Engineering · Coimbatore</h4>
                <p>Building a foundation in programming, data, algorithms and software development while learning through academic projects and hackathons.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <span className="section-kicker">HAVE AN IDEA OR OPPORTUNITY?</span>
              <h2>Let's build something<br /><span className="gradient-text">meaningful.</span></h2>
              <p>I'm always interested in learning, collaborating and connecting with people who build.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:mvishal.2025aids@sece.ac.in">Say hello <Mail size={17} /></a>
              <div className="contact-socials">
                <a href="https://github.com/mvishal-17" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ExternalLink size={13} /></a>
                <a href="https://linkedin.com/in/vishal-m-adsece" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ExternalLink size={13} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">V</span><span>Vishal</span></a>
        <span>Designed & built with curiosity.</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: React.ReactNode }) {
  return <div className="section-heading"><span className="section-kicker">{kicker}</span><h2>{title}</h2></div>;
}

export default App;