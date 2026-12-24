import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiDownload, FiExternalLink, FiMenu, FiX, FiMapPin } from 'react-icons/fi';
import './App.css';

const links = {
  github: 'https://github.com/Nareshk-97',
  linkedin: 'https://www.linkedin.com/in/nareshkille/',
  leetcode: 'https://leetcode.com/u/Naresh_97/',
  email: 'mailto:nareshkkille97@gmail.com',
};

const projects = [
  { id: '01', name: 'Code Reviewer AI', kind: 'DEVELOPER TOOL / AI', summary: 'An AI-assisted code review platform built to inspect source code, surface potential issues and return useful developer feedback.', problem: 'Make code review feedback more accessible while helping developers spot issues earlier.', implementation: 'React and Vite frontend connected to a Python Flask backend, with MySQL-backed application data and an AI review workflow.', stack: ['Python', 'Flask', 'React', 'Vite', 'JavaScript', 'MySQL'], repo: 'https://github.com/Nareshk-97/Code-Reviewer-AI', visual: 'code' },
  { id: '02', name: 'Business Process SLA & Bottleneck Analytics Platform', kind: 'BUSINESS INTELLIGENCE / FULL STACK', summary: 'A workflow analytics platform that tracks stage-level processing times, SLA violations and operational bottlenecks.', problem: 'Give teams visibility into where requests slow down and which process stages repeatedly miss their targets.', implementation: 'A Flask API and React dashboard model business processes, stages, requests, SLA rules and analytics across historical workflow data.', stack: ['Python', 'Flask', 'React', 'MySQL', 'Analytics', 'REST API'], visual: 'flow' },
  { id: '03', name: 'Student Management System', kind: 'EDUCATION / WEB APPLICATION', summary: 'A role-aware student management application with separate account roles and student records.', problem: 'Organise student information and role-specific access in one application.', implementation: 'Django application using a custom Account model, role choices and a one-to-one Student profile relationship.', stack: ['Python', 'Django', 'Database', 'HTML', 'CSS'], repo: 'https://github.com/Nareshk-97/Student-Management-System', visual: 'student' },
  { id: '04', name: 'Pattern-Sense', kind: 'COMPUTER VISION / DEEP LEARNING', summary: 'A fabric pattern classification system that uses deep learning to recognise and classify fabric pattern categories.', problem: 'Automate the recognition of fabric patterns from image input.', implementation: 'A convolutional neural network developed with TensorFlow and Keras, supported by OpenCV and NumPy image processing.', stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV', 'NumPy'], repo: 'https://github.com/Nareshk-97/Pattern-Sence-Classifying-Fabric-Patterns-Using-Deep-Learning', visual: 'fabric' },
  { id: '05', name: 'Gemini Pro Financial Decoder', kind: 'GENERATIVE AI / DATA', summary: 'An AI-powered financial analysis experience designed to turn complex financial information into clearer, actionable insights.', problem: 'Make dense financial information easier to interpret and explore.', implementation: 'A Python and Streamlit application integrating Gemini with data handling through Pandas.', stack: ['Python', 'Gemini', 'Generative AI', 'Streamlit', 'Pandas'], repo: 'https://github.com/Nareshk-97/Gemini-pro-financial-decoder-Transforming-complex-data-into-actionable-insights', visual: 'finance' },
];

const skillGroups = [
  ['01', 'Programming', ['Python', 'Java', 'JavaScript', 'C', 'C++']],
  ['02', 'Frontend', ['React.js', 'HTML', 'CSS', 'Vite']],
  ['03', 'Backend', ['Python', 'Flask', 'Django', 'Node.js']],
  ['04', 'Database', ['MySQL']],
  ['05', 'AI & Data', ['Generative AI', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Pandas']],
  ['06', 'Tools', ['Git', 'GitHub', 'VS Code']],
];

const credentials = [
  ['Artificial Intelligence & Machine Learning', 'AI & Machine Learning', 'https://drive.google.com/file/d/1kHa47ATjvthFf-vBfewfJZfBru4VLahC/view'],
  ['Google Cloud Generative AI', 'Google Cloud', 'https://drive.google.com/file/d/1WieR36KOtNy45nfcytCblmm6VF_8P65d/view'],
  ['Python', 'HackerRank', 'https://www.hackerrank.com/certificates/5533ad2c12ba'],
  ['Google Cloud Computing', 'Google Cloud', 'https://www.credly.com/badges/b2438ea0-d5a7-4778-8cca-7905093ed97e/linked_in_profile'],
  ['ServiceNow Platform Fundamentals', 'ServiceNow', null],
];

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } };

function ProjectArtwork({ type }) {
  if (type === 'code') return <div className="art-code"><div className="art-window"><div className="art-windowbar"><i/><i/><i/><span>review_engine.py</span></div><pre><b>def</b> review_code(source):{'\n'}  issues = analyze(source){'\n'}  <em>return</em> feedback(issues){'\n'}{'\n'}<small># clarity over noise</small></pre><div className="art-check">✓ <span>REVIEW READY</span></div></div><span className="art-side-label">SOURCE → SIGNAL → FEEDBACK</span></div>;
  if (type === 'flow') return <div className="art-flow"><div className="flow-head">OPERATIONS / LIVE VIEW <span>● SYSTEM ACTIVE</span></div><div className="flow-metric"><strong>04</strong><span>STAGES<br/>TRACKED</span></div><div className="flow-bars">{[72, 48, 91, 34].map((v, i) => <div key={i}><span>STAGE 0{i + 1}</span><i><b style={{ width: `${v}%` }}/></i><small>{v}%</small></div>)}</div><div className="flow-foot">REQUEST FLOW <b>01 ━ 02 ━ 03 ━ 04</b></div></div>;
  if (type === 'student') return <div className="art-student"><div className="student-rail">CAMPUS<br/>RECORDS<br/><br/>01 / 04</div><div className="student-card"><span>STUDENT / PROFILE</span><strong>Academic<br/><i>workspace.</i></strong><div className="student-avatar">S</div><div className="student-rule"/><div className="student-meta"><span>STUDENT ID<br/><b>STU — 2026</b></span><span>STATUS<br/><b>ACTIVE</b></span></div></div></div>;
  if (type === 'fabric') return <div className="art-fabric"><div className="fabric-swatch swatch-a"/><div className="fabric-swatch swatch-b"/><div className="fabric-swatch swatch-c"/><div className="fabric-swatch swatch-d"/><div className="fabric-caption">PATTERN<br/>RECOGNITION<br/><b>01 — 04</b></div></div>;
  return <div className="art-finance"><span>FINANCIAL SIGNALS / 01</span><strong>Make data<br/><i>make sense.</i></strong><div className="finance-curve">∿ ∿ ∿ ∿ ∿</div><div className="finance-orb">✳</div></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const nav = [['About', 'about'], ['Capabilities', 'capabilities'], ['Skills', 'skills'], ['Work', 'projects'], ['Approach', 'approach'], ['Journey', 'journey'], ['Credentials', 'certifications'], ['Focus', 'focus'], ['Contact', 'contact']];
  const motionProps = reduce ? {} : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: .16 }, variants: fadeUp };

  return <div className="portfolio">
    <header className="top-nav">
      <a href="#home" className="monogram">NK<span>®</span></a>
      <span className="nav-descriptor">SOFTWARE DEVELOPER / INDIA</span>
      <nav className={menuOpen ? 'nav-items nav-items-open' : 'nav-items'}>{nav.map(([label, id], i) => <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}><small>0{i + 1}</small>{label}</a>)}</nav>
      <a className="nav-contact" href={links.email}>LET’S TALK <FiArrowUpRight/></a>
      <button className="nav-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <FiX/> : <FiMenu/>}</button>
    </header>

    <main>
      <section className="hero-scene hero-studio" id="home">

  {/* Background texture */}
  <div className="hero-grain" aria-hidden="true" />

  {/* Top information */}
  <div className="hero-meta">
    <span>PORTFOLIO / 2026</span>
    <span>INDEPENDENT DEVELOPER · INDIA</span>
  </div>

  <div className="hero-studio-layout">

    {/* LEFT CONTENT */}
    <div className="hero-studio-copy">

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="hero-overline"
      >
        <span className="hero-status-dot" />
        HELLO, I'M NARESH KILLE
      </motion.div>

      {/* Main typography */}
      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <span className="hero-name-line">
          NARESH
        </span>

        <span className="hero-name-line hero-name-outline">
          KILLE<span className="hero-period">.</span>
        </span>
      </motion.h1>

      {/* Professional information */}
      <div className="hero-studio-bottom">

        <div className="hero-role-block">

          <span className="hero-role-label">
            MY DISCIPLINE
          </span>

          <strong>SOFTWARE DEVELOPER</strong>

          <strong>PYTHON FULL STACK DEVELOPER</strong>

        </div>

        <p>
          I build useful digital products through thoughtful
          interfaces, dependable Python systems and practical
          problem-solving.

          <br /><br />

          Interested in backend engineering, full-stack
          development and applying emerging technologies
          to real-world problems.
        </p>

      </div>

      {/* Action buttons */}
      <div className="hero-ctas">

        <a href="#projects" className="cta-blue">
          EXPLORE PROJECTS
          <FiArrowUpRight />
        </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="cta-quiet"
        >
          <FiDownload />
          DOWNLOAD RESUME
        </a>

      </div>

    </div>

    {/* RIGHT CREATIVE ARTWORK */}
    <motion.div
      className="hero-art-direction"
      aria-hidden="true"

      initial={reduce ? false : {
        opacity: 0,
        scale: 0.8,
        rotate: -10
      }}

      animate={{
        opacity: 1,
        scale: 1,
        rotate: 0
      }}

      transition={{
        duration: 1.2,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1]
      }}
    >

      <div className="hero-art-top">
        <span>
          CREATIVE<br />
          ENGINEERING
        </span>

        <span>NK / 001</span>
      </div>

      {/* Orbital graphics */}
      <div className="hero-orbit orbit-a" />
      <div className="hero-orbit orbit-b" />
      <div className="hero-orbit orbit-c" />

      {/* Central monogram */}
      <div className="hero-art-core">
        <span>NK</span>
        <i>✳</i>
      </div>

      {/* Decorative elements */}
      <div className="hero-art-cross cross-one">✳</div>
      <div className="hero-art-cross cross-two">+</div>

      <div className="hero-art-bottom">

        <span>
          IDEAS INTO<br />
          INTERFACES
        </span>

        <span>PYTHON × REACT</span>

      </div>

    </motion.div>

  </div>

  {/* Bottom navigation */}
  <div className="hero-bottomline">

    <a href="#about">
      SCROLL TO DISCOVER
      <FiArrowDown />
    </a>

    <div>

      <a
        href={links.github}
        target="_blank"
        rel="noreferrer"
      >
        <FiGithub />
        GITHUB
      </a>

      <a
        href={links.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        <FiLinkedin />
        LINKEDIN
      </a>

      <a
        href={links.leetcode}
        target="_blank"
        rel="noreferrer"
      >
        LEETCODE ↗
      </a>

    </div>

    <span>01 — 09</span>

  </div>

</section>
     
      <section className="about-scene" id="about">
        <div className="about-index"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE CODE</span></div>
        <div className="about-editorial"><div className="about-left"><p className="paper-kicker">A SHORT INTRODUCTION</p><h2>Curious<br/>by <i>nature.</i><br/>Developer<br/>by <i>practice.</i></h2><div className="about-vertical">COMPUTER SCIENCE & ENGINEERING · 2026</div></div>
          <div className="about-right"><div className="about-note">A PROFILE IN<br/>PROGRESS <span>✳</span></div><p className="about-lead">I’m a Computer Science and Engineering developer interested in building useful, well-considered digital products.</p><p>I enjoy working across the stack: shaping interfaces, designing backend logic, connecting databases and exploring how AI can solve practical problems. My projects span developer tooling, workflow analytics, education applications, computer vision and generative AI.</p><p>I value clear problem-solving, continuous learning and software that feels as considered under the hood as it does on screen. I’m looking to grow as a software developer while contributing to meaningful engineering work.</p>
            <div className="about-details"><div><small>EDUCATION</small><b>B.Tech / Computer Science & Engineering</b></div><div><small>INTERESTS</small><b>Python · Full Stack · AI</b></div><div><small>LOCATION</small><b><FiMapPin/> India</b></div></div><a href="/resume.pdf" target="_blank" rel="noreferrer" className="paper-link">OPEN RESUME <FiArrowUpRight/></a>
          </div></div>
      </section>

      <section className="capabilities-scene" id="capabilities">
        <div className="capabilities-top"><span>02 / WHAT I BUILD</span><span>FROM PROBLEM TO PRODUCT</span></div>
        <div className="capabilities-heading"><p>ENGINEERING INTERESTS</p><h2>Ideas need<br/><em>architecture.</em></h2><div className="capabilities-intro">My projects bring together application logic, usable interfaces and data-driven features. These are the kinds of problems I enjoy exploring.</div></div>
        <div className="capability-list">
          <article><span className="capability-index">01</span><div><h3>Backend systems<br/><i>that make sense.</i></h3><p>Building application foundations with Python, Flask and Django: structuring routes, handling requests, connecting databases and keeping business logic understandable. Projects such as the Student Management System and Code Reviewer AI reflect this full-stack backend direction.</p><div className="capability-tags">PYTHON / FLASK / DJANGO / REST APIS / MYSQL</div></div><b className="capability-glyph">{`{ }`}</b></article>
          <article><span className="capability-index">02</span><div><h3>Interfaces with<br/><i>a clear purpose.</i></h3><p>Creating responsive web experiences where hierarchy, navigation and feedback help people understand what an application does. React, JavaScript, HTML and CSS form the frontend toolkit represented across the portfolio.</p><div className="capability-tags">REACT / JAVASCRIPT / HTML / CSS / VITE</div></div><b className="capability-glyph">↗</b></article>
          <article><span className="capability-index">03</span><div><h3>Intelligence from<br/><i>data and models.</i></h3><p>Exploring practical AI and data applications, from fabric-pattern classification with a CNN to generative-AI-assisted financial interpretation and code-review workflows.</p><div className="capability-tags">TENSORFLOW / KERAS / OPENCV / PANDAS / GENERATIVE AI</div></div><b className="capability-glyph">∿</b></article>
        </div>
        <div className="capabilities-foot"><span>SELECTED CAPABILITIES — GROUNDED IN PROJECT WORK</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="skills-scene" id="skills">
        <div className="skills-top"><span>03 / TECHNICAL ARSENAL</span><span>TOOLS ARE A VOCABULARY.</span></div>
        <div className="skills-intro"><h2>Things I<br/><i>work with.</i></h2><p>Technologies I use across product development, backend engineering and intelligent applications. No invented scores or percentages — just the tools in my working vocabulary.</p></div>
        <div className="skills-board">{skillGroups.map(([num, title, items], index) => <motion.article {...motionProps} className={`skill-cell skill-cell-${index + 1}`} key={num}><span className="skill-cell-no">{num} / 06</span><h3>{title}</h3><div className="skill-cloud">{items.map((item, itemIndex) => <span key={item} style={{ '--item': itemIndex }}>{item}</span>)}</div><b className="skill-cell-mark">↗</b></motion.article>)}</div>
        <div className="skills-endnote"><span>LEARNING IS PART OF THE STACK.</span><span>ALWAYS ITERATING <b>↗</b></span></div>
      </section>

      <section className="work-scene" id="projects">
        <div className="work-masthead"><div><span>04 / SELECTED WORK</span><h2>Built for<br/><i>real problems.</i></h2></div><p>Experiments and applications across developer experience, operations, education, computer vision and data.</p><b className="work-stamp">CASE<br/>FILES<br/><strong>05</strong></b></div>
        <div className="work-list">{projects.map((project, index) => <motion.article {...motionProps} className={`work-case work-case-${index + 1}`} key={project.id}>
          <div className="case-number">{project.id}<span> / 05</span></div><div className="case-art"><ProjectArtwork type={project.visual}/><span className="case-type">{project.kind}</span></div>
          <div className="case-copy"><p className="case-category">FEATURED PROJECT / {project.kind}</p><h3>{project.name}</h3><p className="case-summary">{project.summary}</p><div className="case-explain"><div><small>THE PROBLEM</small><p>{project.problem}</p></div><div><small>IMPLEMENTATION</small><p>{project.implementation}</p></div></div><div className="case-tech">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="case-actions">{project.repo ? <a href={project.repo} target="_blank" rel="noreferrer">EXPLORE REPOSITORY <FiArrowUpRight/></a> : <span>REPOSITORY LINK NOT PROVIDED</span>}<span>CASE STUDY / {project.id}</span></div></div>
        </motion.article>)}</div>
        <div className="other-work"><div><span>OUTSIDE THE MAIN FRAME</span><h3>More from<br/><i>the workshop.</i></h3></div><div className="other-projects"><article><small>EXPERIMENT / 01</small><h4>HabitSphere</h4><p>A Python-based habit tracking application focused on helping users build consistent habits, track progress and improve daily routines.</p><div>PYTHON · BACKEND · DATABASE</div><a href="https://github.com/Nareshk-97/HabitSphere" target="_blank" rel="noreferrer">VIEW REPOSITORY <FiArrowUpRight/></a></article><article><small>EXPERIMENT / 02</small><h4>FedGT</h4><p>A federated learning system designed to identify malicious clients while preserving data privacy through secure aggregation.</p><div>PYTHON · FLASK · FEDERATED LEARNING · SCIKIT-LEARN</div><a href="https://github.com/Nareshk-97/Identification-Of-Malicious-Clients-In-Federated-Learning-With-Secure-Aggregation" target="_blank" rel="noreferrer">VIEW REPOSITORY <FiArrowUpRight/></a></article></div></div>
        <a className="github-wide" href="https://github.com/Nareshk-97?tab=repositories" target="_blank" rel="noreferrer"><span>SEE WHAT ELSE I’VE BEEN BUILDING</span><b>ALL GITHUB REPOSITORIES <FiArrowUpRight/></b></a>
      </section>

      <section className="approach-scene" id="approach">
        <div className="approach-header"><span>05 / HOW I APPROACH A BUILD</span><span>A SIMPLE WORKING FRAMEWORK</span></div>
        <div className="approach-title"><h2>Make it<br/><i>work well.</i></h2><p>A thoughtful build is more than a finished screen. It starts with understanding the problem and continues through implementation, validation and refinement.</p></div>
        <div className="approach-steps">
          <article><span>01 / DEFINE</span><div className="step-mark">⌕</div><h3>Understand<br/>the problem.</h3><p>Clarify the user, the goal and the constraints. Identify what the application must do before deciding how it should look or which tools it needs.</p></article>
          <article><span>02 / STRUCTURE</span><div className="step-mark">⌘</div><h3>Plan the<br/>system.</h3><p>Break the work into components, data models, routes and interactions. Keep responsibilities clear so the solution can grow without becoming difficult to follow.</p></article>
          <article><span>03 / BUILD</span><div className="step-mark">✳</div><h3>Connect the<br/>pieces.</h3><p>Implement the interface and application logic, connect data where required, and make the main user journey usable from beginning to end.</p></article>
          <article><span>04 / REFINE</span><div className="step-mark">↗</div><h3>Test. Improve.<br/>Repeat.</h3><p>Check expected behaviour, address edge cases, improve clarity and verify the production build before considering the work ready to share.</p></article>
        </div>
      </section>

      <section className="journey-scene" id="journey">
        <div className="journey-top"><span>06 / THE JOURNEY</span><span>LEARNING IN MOTION</span></div><div className="journey-title"><h2>Still<br/><i>becoming.</i></h2><p>A growing path through computer science, software development and cloud-based generative AI.</p><div className="journey-orbit">LEARN<br/>BUILD<br/>REPEAT</div></div>
        <div className="journey-track"><article className="journey-entry"><div className="journey-date">DEC 2025 — MAR 2026</div><div className="journey-node">01</div><div className="journey-body"><span>GENERATIVE AI / PROFESSIONAL EXPERIENCE</span><h3>Google Cloud<br/>Generative AI</h3><h4>Smartbridgonal Services Pvt Ltd <i>· Hyderabad</i></h4><p>Worked on backend development and AI-driven financial analysis solutions using Python, REST APIs and cloud-based infrastructure. Work included API development, dataset processing, validation and transformation logic, and integrating AI models into backend services.</p><div>PYTHON <b>·</b> REST APIS <b>·</b> GENERATIVE AI <b>·</b> CLOUD <b>·</b> BACKEND</div></div></article>
          <article className="journey-entry"><div className="journey-date">ACADEMIC FOUNDATION</div><div className="journey-node">02</div><div className="journey-body"><span>EDUCATION / UNDERGRADUATE</span><h3>B.Tech — Computer Science & Engineering</h3><h4>Undergraduate education</h4><p>Built a foundation in computer science and developed practical skills through software projects spanning Python, full-stack development, databases and AI.</p><div>COMPUTER SCIENCE <b>·</b> SOFTWARE ENGINEERING <b>·</b> PROJECT-BASED LEARNING</div></div></article></div>
        <div className="journey-foot">THE NEXT CHAPTER IS BEING WRITTEN <span>↗</span></div>
      </section>

      <section className="credentials-scene" id="certifications">
        <div className="credentials-header"><div><span>07 / CREDENTIALS & MILESTONES</span><h2>Proof of<br/><i>practice.</i></h2></div><p>Selected credentials recorded in the original portfolio. Follow the available links to view the issuing source.</p></div>
        <div className="credential-grid">{credentials.map(([name, issuer, url], index) => <article className="credential-tile" key={name}><div className="credential-tile-top"><span>0{index + 1}</span><span>{issuer}</span></div><div className="credential-symbol">{index === 0 ? '✳' : index === 1 ? 'G' : index === 2 ? 'Py' : index === 3 ? '☁' : 'S'}</div><h3>{name}</h3>{url ? <a href={url} target="_blank" rel="noreferrer">VIEW CREDENTIAL <FiExternalLink/></a> : <span className="credential-missing">LINK NOT PROVIDED</span>}</article>)}</div>
        <div className="milestone-band"><strong>100<span>DAYS</span></strong><div><small>LEETCODE MILESTONE</small><p>100 days badge achievement</p></div><a href={links.leetcode} target="_blank" rel="noreferrer">VIEW LEETCODE PROFILE <FiArrowUpRight/></a></div>
      </section>

      <section className="focus-scene" id="focus">
        <div className="focus-kicker"><span>08 / CURRENT CURIOSITIES</span><span>THE WORK DOESN’T STOP AT THE PORTFOLIO</span></div>
        <div className="focus-main"><div><p>AREAS I WANT TO KEEP EXPLORING</p><h2>Stay<br/><i>curious.</i></h2></div><p className="focus-summary">I’m interested in the space where solid software engineering meets useful, emerging technology. The themes below connect naturally to the projects and tools shown across this portfolio.</p></div>
        <div className="focus-grid"><article><span>01</span><h3>Python-first<br/>engineering</h3><p>Writing readable backend code, building APIs and understanding how complete applications are structured and maintained.</p></article><article><span>02</span><h3>Full-stack<br/>product building</h3><p>Connecting React interfaces with backend services and databases to create complete, usable application flows.</p></article><article><span>03</span><h3>Applied AI<br/>& retrieval</h3><p>Exploring generative AI, language-model applications and ways to connect useful context with reliable software workflows.</p></article><article><span>04</span><h3>Engineering<br/>quality</h3><p>Improving testing, debugging, code review and the small implementation decisions that make software more dependable.</p></article></div>
        <div className="focus-footer"><span>LEARN WITH INTENT. BUILD WITH CARE.</span><a href="#projects">REVISIT THE PROJECTS ↗</a></div>
      </section>

      <section className="contact-scene" id="contact">
        <div className="contact-index"><span>09 / OPEN CHANNEL</span><span>GOOD WORK STARTS WITH A CONVERSATION.</span></div><p className="contact-eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s make<br/><i>it matter.</i></h2><div className="contact-bottom"><p>Have an idea, an opportunity or a problem worth solving? I’d be glad to hear about it.</p><a className="contact-mail" href={links.email}><span>nareshkkille97@gmail.com</span><FiArrowUpRight/></a><div className="contact-socials"><a href={links.linkedin} target="_blank" rel="noreferrer">LINKEDIN <FiArrowUpRight/></a><a href={links.github} target="_blank" rel="noreferrer">GITHUB <FiArrowUpRight/></a><a href={links.leetcode} target="_blank" rel="noreferrer">LEETCODE <FiArrowUpRight/></a></div></div><div className="contact-asterisk">✳</div>
      </section>
    </main>
    <footer className="site-footer"><a href="#home" className="footer-mark">NK<span>®</span></a><span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span><a href="#home">BACK TO TOP ↑</a><small>© 2026 NARESH KILLE</small></footer>
  </div>;
}

export default App;
