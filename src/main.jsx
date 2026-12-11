import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Github, Linkedin,
  Mail, ExternalLink, Layers3, Target, BarChart3, Workflow, Code2,
  FileText, Lightbulb, CheckCircle2, ChevronRight
} from "lucide-react";
import "./styles.css";

const GITHUB = "https://github.com/Adityaa0206";
const LINKEDIN = "https://www.linkedin.com/in/aditya-yadav-900184368";

const projects = [
  {
    number: "01",
    type: "AI PRODUCT · FULL-STACK PROJECT",
    title: "Smart Resume Screener",
    summary: "Exploring how AI can make resume evaluation more structured, explainable, and useful for an early-stage screening workflow.",
    problem: "Recruiters reviewing large applicant pools need a faster way to extract relevant candidate information and compare profiles against role requirements.",
    approach: [
      "Built a working application using Node.js, TypeScript, OpenAI API, Zod and Prisma.",
      "Designed structured input and validation flows, with a demo mode for predictable evaluation.",
      "Used the project to explore where AI assistance helps and where human review remains essential."
    ],
    stack: ["Node.js", "TypeScript", "OpenAI API", "Zod", "Prisma"],
    status: "Working project",
    link: "https://github.com/Adityaa0206/smart-resume-screener",
    linkLabel: "View repository",
    accent: "lavender",
    artifact: "AI-assisted workflow"
  },
  {
    number: "02",
    type: "BACKEND SYSTEM · PRODUCT & PERFORMANCE",
    title: "Redis Ticket Booking System",
    summary: "A ticket-booking backend exploring seat availability, temporary locks, booking flows, and the role of caching in a high-contention experience.",
    problem: "When multiple users try to book the same seat, the system needs to protect availability while keeping the booking experience responsive.",
    approach: [
      "Implemented event, seat, booking and cancellation APIs with Node.js and Express.",
      "Used MySQL for persistent data and Redis for temporary seat-locking and caching workflows.",
      "Explored a 60-second seat-lock model and the trade-offs between cache speed and database consistency."
    ],
    stack: ["Node.js", "Express", "MySQL", "Redis", "Docker", "JWT"],
    status: "Working project",
    link: "https://github.com/Adityaa0206/ticket-booking-system",
    linkLabel: "View repository",
    accent: "mint",
    artifact: "System trade-offs"
  }
];

const capabilities = [
  { icon: Target, title: "Product discovery", desc: "Problem framing, user interviews, personas, JTBD and opportunity assessment." },
  { icon: Layers3, title: "Product definition", desc: "PRDs, user stories, acceptance criteria, prioritization and roadmap thinking." },
  { icon: BarChart3, title: "Metrics & experimentation", desc: "North Star thinking, funnels, activation, retention and experiment design." },
  { icon: Workflow, title: "Execution", desc: "Jira workflows, backlog thinking, sprint planning and cross-functional communication." },
  { icon: Code2, title: "Technical fluency", desc: "APIs, databases, backend systems and practical collaboration with engineering." },
  { icon: Lightbulb, title: "AI product thinking", desc: "AI-assisted workflows, structured outputs, validation and human-in-the-loop design." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Aditya Yadav home">
          <span className="brand-mark">AY</span>
          <span>Aditya Yadav<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#approach" onClick={closeMenu}>How I think</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={14}/></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> OPEN TO PRODUCT OPPORTUNITIES</div>
            <h1>Building products<br/><span>with purpose.</span></h1>
            <p className="hero-lede">I’m Aditya — a computer science student focused on Product Management and Associate Product Manager opportunities.</p>
            <p className="hero-sub">I enjoy understanding customer problems, translating insights into clear product decisions, and working with technical teams to deliver useful experiences.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowDownRight size={17}/></a>
              <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={15}/></a>
            </div>
            <div className="hero-meta">
              <span><i>01</i> Product Management</span>
              <span><i>02</i> Associate Product Manager</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract product strategy illustration">
            <div className="visual-grid"/>
            <div className="orbit orbit-one"/>
            <div className="orbit orbit-two"/>
            <div className="visual-core"><span>PRODUCT</span><strong>×</strong><span>TECH</span></div>
            <div className="float-card card-discovery"><span className="mini-icon"><Target size={16}/></span><div><b>Understand</b><small>the real problem</small></div></div>
            <div className="float-card card-build"><span className="mini-icon blue"><Layers3 size={16}/></span><div><b>Build</b><small>with intent</small></div></div>
            <div className="float-card card-measure"><span className="mini-icon green"><BarChart3 size={16}/></span><div><b>Measure</b><small>what matters</small></div></div>
            <div className="visual-caption">A simple principle: start with the user.</div>
          </div>
          <div className="scroll-cue"><span/> SCROLL TO EXPLORE</div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <p>MY POINT OF VIEW</p>
            <h2>Good product work starts with <em>the right question</em> — not the biggest feature list.</h2>
          </div>
        </section>

        <section className="section-wrap work-section" id="work">
          <div className="section-heading">
            <div><div className="eyebrow muted">SELECTED WORK <span className="heading-line"/></div><h2>Projects with a<br/><span>product lens.</span></h2></div>
            <p className="section-note">A selection of projects viewed through a product lens: user problems, workflows, prioritization, and technical trade-offs.</p>
          </div>
          <div className="project-list">
            {projects.map((p) => (
              <article className={`project-card ${p.accent}`} key={p.number}>
                <div className="project-topline"><span>{p.number} / {p.type}</span><span className="project-status"><i/> {p.status}</span></div>
                <div className="project-body">
                  <div className="project-main">
                    <h3>{p.title}</h3><p>{p.summary}</p>
                    <div className="tag-row">{p.stack.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                    <div className="project-actions">
                      <a href={p.link} target="_blank" rel="noreferrer" className="project-link">{p.linkLabel} <ArrowUpRight size={15}/></a>
                      <button className="detail-button" onClick={() => setActiveProject(activeProject === p.number ? null : p.number)}>{activeProject === p.number ? "Close details" : "Product breakdown"} <ChevronRight size={15}/></button>
                    </div>
                  </div>
                  <div className="project-art">
                    {p.number === "01" ? <ResumeVisual/> : <BookingVisual/>}
                    <span className="art-label">{p.artifact}</span>
                  </div>
                </div>
                {activeProject === p.number && <div className="project-detail">
                  <div><span className="detail-label">THE PROBLEM</span><p>{p.problem}</p></div>
                  <div><span className="detail-label">WHAT I BUILT / EXPLORED</span><ul>{p.approach.map(a => <li key={a}>{a}</li>)}</ul></div>
                </div>}
              </article>
            ))}
          </div>
          <p className="honesty-note"><CheckCircle2 size={15}/> Project descriptions focus on implemented work and design intent. No unverified user or business-impact metrics are claimed.</p>
        </section>

        <section className="approach-section" id="approach">
          <div className="section-wrap">
            <div className="section-heading approach-heading">
              <div><div className="eyebrow muted">HOW I APPROACH PRODUCT</div><h2>From ambiguity<br/>to <span>clarity.</span></h2></div>
              <p className="section-note">The capabilities I’m actively developing through hands-on projects, structured practice, and product execution.</p>
            </div>
            <div className="capability-grid">
              {capabilities.map((c, i) => {
                const Icon = c.icon;
                return <div className="capability" key={c.title}><div className="cap-top"><span>0{i+1}</span><Icon size={20}/></div><h3>{c.title}</h3><p>{c.desc}</p></div>;
              })}
            </div>
            <div className="artifact-banner">
              <div className="artifact-icon"><FileText size={22}/></div>
              <div><span className="detail-label">PRODUCT PRACTICE</span><h3>Decisions should be visible, not hidden in a presentation.</h3><p>My next focus is publishing the supporting artifacts behind each project: discovery notes, PRDs, prioritization, Jira execution and measurement plans.</p></div>
              <span className="coming-soon">IN PROGRESS</span>
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-left"><div className="eyebrow muted">A LITTLE ABOUT ME</div><h2>Technical by training.<br/><span>Product-minded by choice.</span></h2></div>
          <div className="about-right">
            <p>I’m pursuing a B.Tech in Computer Science at VIT-AP University (2023–2027). My technical foundation helps me understand how products are built; my interest in product management pushes me to ask why they should be built in the first place.</p>
            <p>I’m pursuing Product Management and Associate Product Manager opportunities, with particular interest in AI-enabled experiences, consumer technology, and products where thoughtful execution can make a measurable difference.</p>
            <div className="about-facts"><div><strong>2023–27</strong><span>B.Tech · Computer Science</span></div><div><strong>India</strong><span>Based in India</span></div><div><strong>APM / Product</strong><span>Areas of interest</span></div></div>
            <a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15}/></a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="eyebrow">LET’S BUILD SOMETHING MEANINGFUL</div>
            <h2>Have a product<br/>problem in mind?</h2>
            <p>I’d love to connect, exchange ideas, and learn about opportunities to contribute.</p>
            <a className="button button-light" href="mailto:adiharsh0206@gmail.com">Email me <ArrowUpRight size={17}/></a>
            <div className="contact-bottom"><span>ADITYA YADAV · PRODUCT MANAGEMENT</span><div><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="mailto:adiharsh0206@gmail.com" aria-label="Email"><Mail size={18}/></a><a href="/resume.pdf" target="_blank" rel="noreferrer" aria-label="Resume"><FileText size={18}/></a></div><span>© {new Date().getFullYear()}</span></div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ResumeVisual() {
  return <div className="resume-window"><div className="window-head"><span/><span/><span/><small>Candidate overview</small></div><div className="resume-content"><div className="resume-side"><div className="avatar">JD</div><b>Candidate profile</b><i/><i/><i/></div><div className="resume-main"><div className="skeleton wide"/><div className="skeleton mid"/><div className="score-row"><div><small>ROLE MATCH</small><b>Structured review</b></div><span className="score-pill">AI assisted</span></div><div className="skeleton wide"/><div className="skeleton short"/><div className="resume-bottom"><span>Skills</span><span>Experience</span><span>Education</span></div></div></div><div className="resume-foot"><span><i/> Structured output</span><span>Human review matters</span></div></div>;
}
function BookingVisual() {
  return <div className="booking-window"><div className="booking-head"><span>SEAT INVENTORY</span><span className="live-pill"><i/> LIVE STATE</span></div><div className="screen-label">SELECT YOUR SEAT</div><div className="seat-map">{Array.from({length:24},(_,i)=><span key={i} className={i===8||i===9?"seat locked":i===13?"seat selected":"seat"}>{i===8||i===9?"×":""}</span>)}</div><div className="seat-legend"><span><i className="available"/> Available</span><span><i className="locked"/> Temporarily locked</span><span><i className="selected"/> Selected</span></div><div className="booking-foot"><span>Temporary seat lock</span><b>60 sec</b></div></div>;
}

createRoot(document.getElementById("root")).render(<App/>);
