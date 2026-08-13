import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Section({ id, eyebrow, title, description, children, className = '' }) {
  return (
    <motion.section
      id={id}
      className={`scroll-mt-24 py-16 sm:py-20 ${className}`}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="mx-auto max-w-3xl text-center">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">{eyebrow}</p>
        ) : null}
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
        {description ? <p className="mt-4 text-base leading-7 text-slate-300">{description}</p> : null}
      </div>
      <div className="mt-10">{children}</div>
    </motion.section>
  );
}
