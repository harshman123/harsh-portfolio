import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiExternalLink, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import Navbar from './components/Navbar';
import Section from './components/Section';
import { achievements, certification, profileLinks, projects, responsibility, skillGroups } from './data/portfolio';

const cardClass = 'rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-slate-950/20';

function Hero() {
  return (
    <section id="home" className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: 'easeOut' }}>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-300">Available for developer roles</p>
        <h1 className="mt-5 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">Harsh Kumar</h1>
        <p className="mt-5 text-xl font-semibold text-slate-200 sm:text-2xl">Software Developer / Full Stack Developer</p>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          B.Tech Computer Science graduate/final-year student building practical, responsive, and maintainable web applications with React, Node.js, databases, and clean user experiences.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:ring-offset-2 focus:ring-offset-slate-950">
            View Projects <FiArrowRight aria-hidden="true" />
          </a>
          <span className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-white/80" title="Add a resume file to the project to enable this download" aria-disabled="true">
            Download Resume <FiDownload aria-hidden="true" />
          </span>
        </div>
        <div className="mt-7 flex gap-4" aria-label="Profile links">
          <a aria-label="GitHub profile" href={profileLinks.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-teal-300/60 hover:text-white"><FiGithub /></a>
          <a aria-label="LinkedIn profile" href={profileLinks.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-teal-300/60 hover:text-white"><FiLinkedin /></a>
          <a aria-label="LeetCode profile" href={profileLinks.leetcode} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-teal-300/60 hover:text-white"><SiLeetcode /></a>
          <a href={profileLinks.resume} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2 focus:ring-offset-slate-950">
            Download Resume <FiDownload aria-hidden="true" />
          </a>
        </div>
        <div className="mt-7 flex gap-4" aria-label="Profile links">
          <a aria-label="GitHub profile" href={profileLinks.github} className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-teal-300/60 hover:text-white"><FiGithub /></a>
          <a aria-label="LinkedIn profile" href={profileLinks.linkedin} className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-teal-300/60 hover:text-white"><FiLinkedin /></a>
          <a aria-label="LeetCode profile" href={profileLinks.leetcode} className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-teal-300/60 hover:text-white"><SiLeetcode /></a>
        </div>
      </motion.div>
      <motion.div className={`${cardClass} relative overflow-hidden`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}>
        <div className="absolute inset-x-0 top-0 h-1 bg-teal-300" />
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Portfolio focus</p>
        <div className="mt-6 space-y-4">
          {['Frontend engineering', 'Full stack development', 'Problem solving', 'Clean, accessible UI'].map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-slate-900/70 p-4 text-slate-200">{item}</div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`${cardClass} flex h-full flex-col`}>
      <div className={`mb-6 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br ${project.accent} border border-white/10`}>
        <span className="px-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Project screenshot placeholder</span>
      </div>
      <h3 className="text-xl font-bold text-white">{project.title}</h3>
      <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => <span key={tech} className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">{tech}</span>)}
      </div>
      <ul className="mt-5 space-y-2 text-sm text-slate-300">
        {project.features.map((feature) => <li key={feature}>• {feature}</li>)}
      </ul>
      <div className="mt-auto flex gap-3 pt-6">
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-950">Live Demo <FiExternalLink /></a>
        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-bold text-white">GitHub <FiGithub /></a>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Section id="about" eyebrow="About" title="Developer focused on practical, user-friendly web products" description="Harsh Kumar is a Computer Science and Engineering graduate targeting Software Developer, Full Stack Developer, and Frontend Developer roles. His work spans REST APIs, database management, software development, debugging, testing, and SDLC." />
          <Section id="skills" eyebrow="Skills" title="Core technologies">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.category} className={cardClass}>
                  <h3 className="text-lg font-bold text-white">{group.category}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => <span key={skill} className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Section>
          <Section id="experience" eyebrow="Experience" title="Professional experience">
            <div className={cardClass}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row"><div><h3 className="text-xl font-bold text-white">Software Engineer Intern</h3><p className="mt-1 text-slate-300">STC Northern Railway, Lucknow</p><p className="mt-3 font-semibold text-slate-200">Project: CRM / Lead Management System</p></div><p className="font-semibold text-teal-300">June 2025 – July 2025</p></div><ul className="mt-5 space-y-2 text-sm leading-6 text-slate-300"><li>• Developed a full-stack CRM (Lead Management System) using React.js, Node.js, Express.js and MongoDB.</li><li>• Implemented JWT authentication and role-based access control for Admin and Member users.</li><li>• Built lead creation, assignment, status tracking and dashboard modules.</li><li>• Used Git for version control, testing and debugging.</li><li>• Deployed the application using Vercel and Render.</li></ul>
            </div>
          </Section>
          <Section id="projects" eyebrow="Projects" title="Selected project work" description="Full-stack and frontend projects with verified live demo and GitHub links.">
            <div className="grid gap-6 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
          </Section>
          <Section id="leetcode" eyebrow="Problem solving" title="LeetCode / Problem Solving" description="LeetCode statistics are intentionally not listed until verified numbers are provided.">
            <div className={`${cardClass} text-center`}><p className="text-slate-300">LeetCode statistics are intentionally not displayed until verified counts, rankings, or ratings are provided.</p><a href={profileLinks.leetcode} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-bold text-slate-950">View LeetCode Profile <SiLeetcode /></a></div>
          </Section>
          <Section id="achievements" eyebrow="Achievements" title="Achievements & certification">
            <div className="grid gap-6 md:grid-cols-2">
              <div className={cardClass}><h3 className="text-xl font-bold text-white">Achievement</h3><ul className="mt-4 space-y-2 text-slate-300">{achievements.map((item) => <li key={item}>• {item}</li>)}</ul></div>
              <div className={cardClass}><h3 className="text-xl font-bold text-white">Certification</h3><p className="mt-4 font-semibold text-slate-200">{certification.title}</p><p className="mt-2 text-slate-300">{certification.focus}</p><p className="mt-2 text-slate-300">{certification.issuer}</p><p className="mt-2 font-semibold text-teal-300">{certification.year}</p></div>
            </div>
          </Section>
          <Section id="education" eyebrow="Education" title="Academic background">
            <div className={cardClass}><h3 className="text-xl font-bold text-white">B.Tech in Computer Science and Engineering</h3><p className="mt-2 text-slate-300">University of Lucknow</p><p className="mt-2 font-semibold text-teal-300">2022–2026</p><p className="mt-2 text-slate-300">CGPA: 7.6</p></div>
          </Section>
          <Section id="responsibility" eyebrow="Responsibility" title="Position of responsibility">
            <div className={cardClass}><h3 className="text-xl font-bold text-white">{responsibility.role}</h3><p className="mt-2 text-slate-300">{responsibility.organization}</p><p className="mt-4 leading-7 text-slate-300">{responsibility.description}</p></div>
          </Section>
          <Section id="contact" eyebrow="Contact" title="Let’s connect" description="Use the verified links below to reach Harsh Kumar.">
            <div className="flex flex-col justify-center gap-3 sm:flex-row"><a href={profileLinks.email} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-bold text-slate-950"><FiMail /> Email</a><a href={profileLinks.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-bold text-white"><FiLinkedin /> LinkedIn</a><a href={profileLinks.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-bold text-white"><FiGithub /> GitHub</a></div>
          </Section>
        </div>
      </main>
      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">© 2026 Harsh Kumar. Built with React, Vite, Tailwind CSS, and Framer Motion.</footer>
    </div>
  );
}
