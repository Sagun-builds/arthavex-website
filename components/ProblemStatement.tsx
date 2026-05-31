'use client';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const problems = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: 'Quality Risk',
    tagline: '"We tried offshore before — it failed."',
    desc: 'Inconsistent output, high turnover, opaque processes. The fear of sending work abroad is real — and it\'s held back thousands of growth-stage companies.',
    pain: 'We lost 3 months re-doing work from our last offshore partner.',
    color: 'from-danger/10 to-danger/5',
    border: 'border-danger/20',
    icon_bg: 'bg-danger/10 text-danger',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Communication Friction',
    tagline: '"12-hour time zone gaps are killing velocity."',
    desc: 'Async-only workflows, overnight blockers, miscommunication across cultures. By the time your answer arrives, the whole sprint is off-track.',
    pain: 'We\'re waiting 24 hours for simple clarifications.',
    color: 'from-warning/10 to-warning/5',
    border: 'border-warning/20',
    icon_bg: 'bg-warning/10 text-warning',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: 'Hidden Complexity',
    tagline: '"Compliance, contracts, and data security — too much risk."',
    desc: 'GDPR, SOC 2, local labor laws, IP protection — the legal and security overhead of offshore feels overwhelming without the right partner.',
    pain: 'Our legal team blocked the deal over data sovereignty concerns.',
    color: 'from-primary/10 to-primary/5',
    border: 'border-primary/20',
    icon_bg: 'bg-primary/10 text-primary',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function ProblemStatement() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="problems" className="section-padding bg-secondary-900/50" aria-labelledby="problems-heading">
      <div className="container-custom">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="section-eyebrow">The Outsourcing Problem</span>
          <h2 id="problems-heading" className="section-title mb-4">
            Why Companies Fear <span className="text-gradient">Offshore Outsourcing</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            These concerns are valid. They&apos;re also exactly what ARTHAVEX was built to solve.
          </p>
        </div>

        {/* Problem cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {problems.map((problem) => (
            <motion.div
              key={problem.title}
              variants={cardVariants}
              className={`relative p-6 rounded-2xl bg-gradient-to-br ${problem.color} border ${problem.border} group hover:-translate-y-1 transition-transform duration-300`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${problem.icon_bg} flex items-center justify-center mb-5`}>
                {problem.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">{problem.title}</h3>
              <p className="text-sm font-medium text-secondary-400 italic mb-3">{problem.tagline}</p>
              <p className="text-secondary-300 text-sm leading-relaxed mb-4">{problem.desc}</p>

              {/* Real pain quote */}
              <blockquote className="border-l-2 border-secondary-600 pl-3 text-xs text-secondary-400 italic">
                &ldquo;{problem.pain}&rdquo;
              </blockquote>
            </motion.div>
          ))}
        </motion.div>

        {/* Transition statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-primary/10 border border-primary/25 rounded-2xl">
            <span className="text-primary text-xl">→</span>
            <p className="text-base font-semibold text-white">
              ARTHAVEX eliminates all three risks — enterprise security, real-time collaboration, and guaranteed quality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
