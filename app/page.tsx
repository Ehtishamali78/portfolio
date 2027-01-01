import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "EdgeSynth",
    type: "Generative AI · MSc Dissertation",
    description:
      "Explored transformer-based generation of synthetic IoT sensor data, with a focus on edge-oriented data workflows and privacy-aware experimentation.",
    stack: ["Python", "PyTorch", "GPT-2", "Hugging Face", "Streamlit"],
    link: "https://github.com/Ehtishamali78/EdgeSynth",
    label: "Research project",
    image: "/portfolio/images/projects/EdgeSynth.jpeg",
  },
  {
    number: "02",
    name: "Wandermigo",
    type: "Full-stack web application · Freelance",
    description:
      "A travel and social networking platform concept designed to help independent travellers discover companions, plan journeys and connect through shared routes and experiences.",
    stack: ["PHP", "Laravel", "Vue.js", "JavaScript", "MySQL", "Tailwind CSS"],
    link: "",
    label: "Client project",
    image: "/portfolio/images/projects/Wandermigo.png",
  },
  {
    number: "03",
    name: "201LYVN",
    type: "Business website · Freelance",
    description:
      "Designed and developed a responsive website from scratch for a London-based residential and hospitality property furnishing company, organising its sectors, services, process and project case studies.",
    stack: ["PHP", "Laravel", "Vue.js", "JavaScript", "MySQL", "Tailwind CSS"],
    link: "",
    label: "Client website",
    image: "", // Falls back to the animated orbit graphic
  },
  {
    number: "04",
    name: "CNEC International",
    type: "Business website · Freelance",
    description:
      "Designed and developed a responsive website for a London-based luxury concierge, marketing and lifestyle firm, presenting its services and clear consultation journeys.",
    stack: ["PHP", "Laravel", "Vue.js", "JavaScript", "MySQL", "Tailwind CSS"],
    link: "",
    label: "Client website",
    image: "", // Falls back to the animated orbit graphic
  },
  {
    number: "05",
    name: "Video Sharing Platform",
    type: "Full-stack application · Academic",
    description:
      "Developed a video-sharing application with a modern React interface, Node.js services, cloud object storage and a document database.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Azure Blob Storage", "Docker"],
    link: "",
    label: "Full-stack project",
    image: "/portfolio/images/projects/VideoSharingApp.jpeg",
  },
  {
    number: "06",
    name: "Tesla Data Analysis",
    type: "Data analysis · Python",
    description:
      "Analysed Tesla’s digital transformation, revenue trends (2015–2024), 2025–2027 forecasts, and X sentiment on Tesla AI using Python.",
    stack: ["Python", "Pandas", "Sentiment Analysis", "Forecasting"],
    link: "https://github.com/Ehtishamali78/tesla-analysis",
    label: "Data project",
    image: "/portfolio/images/projects/TeslaAnalysis.jfif",
  },
  {
    number: "07",
    name: "Grid World Q-Learning Agent",
    type: "Reinforcement Learning · MSc Project",
    description:
      "Implemented a Q-learning agent to solve grid-based path planning with obstacles and special transitions using ε-greedy exploration and value iteration.",
    stack: ["Python", "NumPy", "Matplotlib", "Seaborn", "Q-Learning", "MDP"],
    link: "https://github.com/Ehtishamali78/gridworld-qlearning",
    label: "Academic project",
    image: "/portfolio/images/projects/GridWorld.jpeg",
    fit: "contain",
  },
  {
    number: "08",
    name: "London Stop-and-Search Analysis",
    type: "Big Data & Analytics · MSc Project",
    description:
      "Analysed London stop-and-search crime records (2014–2017) using distributed processing and SQL analytics to uncover demographic disparities and arrest-rate trends.",
    stack: ["Apache Spark", "HDFS", "SQL", "Apache Zeppelin", "Python"],
    link: "",
    label: "Academic project",
    image: "/portfolio/images/projects/LondonCrimeAnalysis.jpeg",
    fit: "contain",
  },
  {
    number: "09",
    name: "Mental Health Treatment Prediction",
    type: "Data Science & Machine Learning · MSc Group Project",
    description:
      "Collaborated in a team of three to develop machine learning models for predicting employees' mental health treatment needs using workplace survey data. Compared Random Forest, Logistic Regression and XGBoost, applying SHAP-based explainability, feature importance analysis and gender bias assessment to explore responsible AI in healthcare-related applications.",
    stack: [
      "R",
      "Tidyverse",
      "Caret",
      "Random Forest",
      "Logistic Regression",
      "XGBoost",
      "SHAP",
      "Explainable AI",
      "Data Visualisation",
    ],
    link: "",
    label: "MSc group project",
    image: "/portfolio/images/projects/MentalHealth.jpeg",
    fit: "contain",
  },

];


const skillGroups = [
  {
    title: "Software engineering",
    icon: Code2,
    skills: ["PHP", "Laravel", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Node.js", "REST APIs"],
  },
  {
    title: "AI & data",
    icon: BrainCircuit,
    skills: ["Python", "PyTorch", "Hugging Face", "Generative AI", "NLP", "Pandas", "Apache Spark", "SQL"],
  },
  {
    title: "Cloud & infrastructure",
    icon: Cloud,
    skills: ["AWS", "Microsoft Azure", "Docker", "CI/CD", "GitHub Actions", "Redis"],
  },
  {
    title: "Databases & tools",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Git", "Power BI", "Tableau", "Streamlit"],
  },
];

const experience = [
  {
    role: "Full-stack Developer",
    company: "Japan Station",
    period: "Oct 2021 – Sep 2024",
    details: [
      "Developed and maintained web applications using PHP, Laravel, React and Next.js.",
      "Modernised a legacy Japanese tax system by moving business logic into Laravel APIs and building a Next.js interface.",
      "Worked with REST APIs, relational databases, Redis, Docker and cloud services.",
      "Improved data retrieval performance by approximately 40% through application and database optimisation.",
    ],
  },
  {
    role: "Junior JavaScript Developer",
    company: "IDprop · Property Management Software, UK",
    period: "Jun 2021 – Oct 2021",
    details: [
      "Built interactive frontend components with JavaScript, jQuery, HTML and CSS, including reusable KnockoutJS components using MVVM architecture.",
      "Developed questionnaire, multiple-choice and Likert-scale modules and integrated frontend features with PHP and SQL services.",
      "Worked with Agile teams and UK-based stakeholders on feature enhancements and issue resolution.",
    ],
  },
  {
    role: "Junior Web Developer",
    company: "Mega IT Solutions · Rawalpindi, Pakistan",
    period: "Oct 2018 – Mar 2019",
    details: [
      "Developed responsive PHP and CodeIgniter web applications with MySQL, JavaScript, jQuery, Bootstrap, HTML and CSS.",
      "Implemented authentication, session management and CRUD functionality, and improved database queries and secure input handling.",
      "Achieved 94% in a technical certification assessment.",
    ],
  },
  {
    role: "Freelance Full-stack Developer",
    company: "Independent projects · Remote",
    period: "Jan 2020 – Present",
    details: [
      "Built and supported web experiences for clients using modern JavaScript frameworks and backend technologies.",
      "Explored practical LLM-assisted workflows, including using Claude to support system navigation, user creation and spreadsheet data preparation.",
      "Collaborated with clients to understand requirements and deliver practical solutions.",
    ],
  },
];

const education = [
  {
    degree: "MSc Computer Science and Technology",
    institution: "Ulster University",
    period: "2024 – 2025",
    result: "Distinction · 180 credits",
    note: "Dissertation: EdgeSynth — Leveraging Generative AI for Synthetic Edge Data.",
  },
  {
    degree: "BSc Computer Science",
    institution: "Federal Urdu University of Arts, Sciences & Technology",
    period: "2015 – 2019",
    // result: "2.96 / 4.00",
    note: "Final-year project: E-Commerce Theme Development Using WordPress.",
  },
];

const awards = [
  {
    name: "Dean’s List Award",
    detail: "Outstanding Academic Achievement · MSc Computer Science & Technology",
    year: "Academic year 2024/25",
    image: "/portfolio/awards/deanslistaward.webp",
    alt: "Ulster University Dean’s List Award certificate for outstanding academic achievement, academic year 2024/25.",
  },
  {
    name: "Michaela Keenan Award",
    detail: "School of Computing · Ulster University",
    year: "2026",
    image: "/portfolio/awards/michaelakeenanaward.webp",
    alt: "School of Computing certificate recognising Ehtisham Ali as recipient of the Michaela Keenan Award.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export default function Home() {
  const totalProjects = String(projects.length).padStart(2, "0");
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Ehtisham Ali home">
          <span className="brand-mark">EA</span>
          <span>Ehtisham Ali<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
        </nav>
        <a className="mobile-contact" href="#contact" aria-label="Contact"><Mail size={18} /></a>
      </header>

      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> SOFTWARE ENGINEERING · AI · DATA · CLOUD</div>
          <p className="hero-kicker">Hello, I&apos;m Ehtisham Ali</p>
          <h1>I build digital products <span>and intelligent solutions.</span></h1>
          <p className="hero-description">
            Software engineering professional with experience across full-stack development,
            data analytics and AI-driven projects. I enjoy turning complex problems into
            practical, scalable solutions.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>            <a className="button button-secondary" href="/cv.pdf" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={16} /></a>
            <a className="button button-secondary" href="#contact">Get in touch <ArrowRight size={16} /></a>
          </div>
          <div className="social-links">
            <a href="https://github.com/Ehtishamali78" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href="https://www.linkedin.com/in/ehtisham-ali-0112b2137/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="mailto:ehtishamali.developer@gmail.com"><Mail size={17} /> Email</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Decorative software engineering illustration">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="code-window">
            <div className="window-top"><span /><span /><span /><small>developer.ts</small></div>
            <div className="code-content">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</p>
              <p><span className="code-muted">02</span> &nbsp; name: <span className="code-green">&quot;Ehtisham&quot;</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; focus: [</p>
              <p><span className="code-muted">04</span> &nbsp;&nbsp; <span className="code-green">&quot;Software Engineering&quot;</span>,</p>
              <p><span className="code-muted">05</span> &nbsp;&nbsp; <span className="code-green">&quot;Artificial Intelligence&quot;</span>,</p>
              <p><span className="code-muted">06</span> &nbsp;&nbsp; <span className="code-green">&quot;Data & Cloud&quot;</span></p>
              <p><span className="code-muted">07</span> &nbsp; ],</p>
              <p><span className="code-muted">08</span> &nbsp; mindset: <span className="code-green">&quot;Always learning&quot;</span></p>
              <p><span className="code-muted">09</span> {"}"};</p>
              <p className="code-cursor"><span className="code-muted">10</span> <span /></p>
            </div>
          </div>
          <div className="floating-chip chip-top"><Sparkles size={15} /> Building with purpose</div>
          <div className="floating-chip chip-bottom"><Terminal size={15} /> Code · Create · Improve</div>
        </div>
        <a className="scroll-cue" href="#about"><span /> Scroll to explore <ArrowDown size={14} /></a>
      </section>

      <section className="intro-strip">
        <div className="page-wrap intro-grid">
          <div><strong>5+ years</strong><span>Professional development experience</span></div>
          <div><strong>MSc</strong><span>Computer Science · Distinction</span></div>
          <div><strong>Full-stack</strong><span>From interfaces to APIs and data</span></div>
          <div><strong>AI + Cloud</strong><span>Building beyond traditional applications</span></div>
        </div>
      </section>

      <section className="section page-wrap" id="about">
        <SectionHeading eyebrow="01 / ABOUT" title="A little about me" description="A practical engineer with a curiosity for emerging technology and a focus on solving real problems." />
        <div className="about-grid">
          <div className="about-main">
            <p className="large-copy">
              I&apos;m a software engineering professional with a background in building web
              applications, working with data and exploring applied AI.
            </p>
            <p>
              My experience spans backend development with PHP and Laravel, modern frontend
              development with React, Next.js and Vue, and data workflows using Python, SQL and
              Spark. Alongside professional work, I completed an MSc in Computer Science and
              Technology at Ulster University, graduating with Distinction.
            </p>
            <p>
              I&apos;m interested in thoughtful engineering, useful AI applications, cloud
              technologies and continuous learning.
            </p>
          </div>
          <aside className="about-note">
            <div className="note-icon"><BrainCircuit size={22} /></div>
            <p className="eyebrow">MY APPROACH</p>
            <h3>Curiosity meets practical engineering.</h3>
            <p>I value clean solutions, continuous improvement and technology that makes a meaningful difference.</p>
          </aside>
        </div>
      </section>

      <section className="section section-muted" id="experience">
        <div className="page-wrap">
          <SectionHeading eyebrow="02 / EXPERIENCE" title="Where I&apos;ve made an impact" description="Professional experience across product development, data analytics and client-focused freelance work." />
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={job.company}>
                <div className="timeline-period">{job.period}</div>
                <div className="timeline-marker"><span /></div>
                <div className="timeline-card">
                  <div className="timeline-title">
                    <div><h3>{job.role}</h3><p>{job.company}</p></div>
                    <BriefcaseBusiness size={20} />
                  </div>
                  <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-wrap" id="skills">
        <SectionHeading eyebrow="03 / TOOLKIT" title="Technologies I work with" description="A broad toolkit across application development, data, AI and cloud infrastructure." />
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-icon"><Icon size={21} /></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section-muted" id="projects">
        <div className="page-wrap">
          <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects & research" description="A selection of work spanning full-stack products, data analysis and generative AI research." />
          

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number} / {totalProjects}</span>
                  <span className="project-label">{project.label}</span>
                </div>

                <div className={`project-art ${project.image ? "has-image" : ""}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.name} project thumbnail`}
                      className="project-thumbnail"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <Code2 size={35} />
                      <span className="art-orbit" />
                      <span className="art-orbit art-orbit-two" />
                    </>
                  )}
                </div>

                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View project <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="project-link project-link-muted">
                    Project details available on request
                  </span>
                )}
              </article>
            ))}
          </div>

        </div>
      </section>

      <section className="section page-wrap" id="education">
        <SectionHeading eyebrow="05 / EDUCATION" title="Education & recognition" description="Academic foundations, research and achievements." />
        <div className="education-grid">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card" key={item.degree}>
                <div className="education-icon"><GraduationCap size={22} /></div>
                <div>
                  <p className="education-period">{item.period}</p>
                  <h3>{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  {item.result && <span className="education-result">{item.result}</span>}
                  <p className="education-note">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="awards-card">
            <div className="skill-icon"><Sparkles size={21} /></div>
            <p className="eyebrow">RECOGNITION</p>
            <h3>Academic awards</h3>
            <div className="award-list">
              {awards.map((award) => (
                <article className="award-item" key={award.name}>
                  <a href={award.image} target="_blank" rel="noreferrer" aria-label={`View ${award.name} certificate`}>
                    <img src={award.image} alt={award.alt} loading="lazy" />
                  </a>
                  <div>
                    <h4>{award.name}</h4>
                    <p>{award.detail}</p>
                    <span>{award.year}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted" id="research">
        <div className="page-wrap research-panel">
          <div>
            <p className="eyebrow">RESEARCH INTERESTS</p>
            <h2>Exploring the intersection of AI, data and edge computing.</h2>
            <p>My MSc dissertation, <em>EdgeSynth: Leveraging Generative AI for Synthetic Edge Data</em>, explored synthetic IoT data generation using transformer-based approaches. I&apos;m interested in generative AI, NLP, synthetic data and practical edge applications.</p>
            <a className="text-link" href="https://github.com/Ehtishamali78/EdgeSynth" target="_blank" rel="noreferrer">Explore EdgeSynth on GitHub <ArrowUpRight size={16} /></a>
          </div>
          <div className="research-visual"><BrainCircuit size={72} strokeWidth={1} /><span>GENERATIVE AI</span><span>SYNTHETIC DATA</span><span>EDGE COMPUTING</span></div>
        </div>
      </section>

      <section className="section page-wrap" id="contact">
        <div className="contact-panel">
          <p className="eyebrow">06 / CONTACT</p>
          <h2>Have a project or opportunity in mind?</h2>
          <p>I&apos;m always happy to connect with people working on interesting products, engineering challenges and emerging technologies.</p>
          <a className="button button-primary" href="mailto:ehtishamali.developer@gmail.com">Start a conversation <ArrowUpRight size={17} /></a>
          <div className="contact-links">
            <a href="mailto:ehtishamali.developer@gmail.com"><Mail size={17} /> ehtishamali.developer@gmail.com</a>
            <a href="https://www.linkedin.com/in/ehtisham-ali-0112b2137/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="https://github.com/Ehtishamali78" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          </div>
        </div>
      </section>

      <footer className="site-footer page-wrap">
        <a className="brand" href="#home"><span className="brand-mark">EA</span><span>Ehtisham Ali<span className="brand-dot">.</span></span></a>
        <p>Designed & built with care. © {new Date().getFullYear()} Ehtisham Ali.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
