import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiExternalLink, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import Navbar from './components/Navbar';
import Section from './components/Section';
import { achievements, profileLinks, projects, skills } from './data/portfolio';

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
        <a href={project.liveUrl} className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-950">Live Demo <FiExternalLink /></a>
        <a href={project.githubUrl} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-bold text-white">GitHub <FiGithub /></a>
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
          <Section id="about" eyebrow="About" title="Developer focused on practical, user-friendly web products" description="Harsh Kumar is a B.Tech Computer Science student/graduate preparing for Software Developer, Frontend Developer, and Full Stack Developer roles. His work emphasizes readable code, responsive interfaces, and dependable application structure." />
          <Section id="skills" eyebrow="Skills" title="Core technologies">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill) => <div key={skill} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold text-slate-200">{skill}</div>)}
            </div>
          </Section>
          <Section id="experience" eyebrow="Experience" title="Professional experience">
            <div className={cardClass}>
              <div className="flex flex-col justify-between gap-3 sm:flex-row"><div><h3 className="text-xl font-bold text-white">Software Engineer Intern</h3><p className="mt-1 text-slate-300">STC Northern Railway, Lucknow</p></div><p className="font-semibold text-teal-300">June 2025 – July 2025</p></div>
            </div>
          </Section>
          <Section id="projects" eyebrow="Projects" title="Selected project work" description="Project links and screenshots are placeholders until final URLs and images are provided.">
            <div className="grid gap-6 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
          </Section>
          <Section id="leetcode" eyebrow="Problem solving" title="LeetCode / Problem Solving" description="LeetCode statistics are intentionally not listed until verified numbers are provided.">
            <div className={cardClass}><p className="text-center text-slate-300">Profile link placeholder is available in the hero section. Verified problem-solving highlights can be added later.</p></div>
          </Section>
          <Section id="achievements" eyebrow="Achievements" title="Achievements">
            <div className={cardClass}><ul className="space-y-2 text-slate-300">{achievements.map((item) => <li key={item}>• {item}</li>)}</ul></div>
          </Section>
          <Section id="education" eyebrow="Education" title="Academic background">
            <div className={cardClass}><h3 className="text-xl font-bold text-white">B.Tech Computer Science and Engineering</h3><p className="mt-2 text-slate-300">University of Lucknow</p><p className="mt-2 font-semibold text-teal-300">2022–2026</p></div>
          </Section>
          <Section id="contact" eyebrow="Contact" title="Let’s connect" description="Interested recruiters and collaborators can use the placeholders below until final contact links are added.">
            <div className="flex flex-col justify-center gap-3 sm:flex-row"><a href={profileLinks.email} className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 font-bold text-slate-950"><FiMail /> Email</a><a href={profileLinks.linkedin} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-bold text-white"><FiLinkedin /> LinkedIn</a></div>
          </Section>
        </div>
      </main>
      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-400">© 2026 Harsh Kumar. Built with React, Vite, Tailwind CSS, and Framer Motion.</footer>
    </div>
  );
}
