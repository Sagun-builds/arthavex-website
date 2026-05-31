'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const stats = [
  { value: '60-70%', label: 'Cost Savings' },
  { value: '100+', label: 'Professionals' },
  { value: '5 Days', label: 'Month-End Close' },
  { value: '24/7', label: 'Global Coverage' },
];

const trustBadges = [
  'SOC 2 Compliant',
  'GDPR Ready',
  'ISO 27001',
  'Enterprise Security',
];

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary"
      aria-label="Hero section"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/5 blur-3xl float pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl float-slow pointer-events-none" aria-hidden="true" />

      <div className="container-custom relative z-10 pt-24 pb-16 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          {/* Eyebrow badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <span className="badge-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
              Nepal-Based · Globally-Trusted · Enterprise-Grade
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.07] tracking-tight mb-6"
          >
            Outsource with{' '}
            <span className="text-gradient">Confidence</span>
            <br />
            <span className="text-white/90 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
              Enterprise-Grade IT &amp; Finance Teams.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-secondary-300 max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            Scale your operations with{' '}
            <strong className="text-white font-semibold">60% cost savings</strong> and zero quality compromise.
            Nepal-based delivery hub with local subsidiaries in{' '}
            <strong className="text-white font-semibold">SG, AU, UK, CA</strong> — optimal timezone coverage for every market.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
          >
            <a
              href="https://calendly.com/arthavex"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-lg pulse-glow"
            >
              <CalendarIcon />
              Schedule Free Consultation
            </a>
            <Link href="/#services" className="btn-secondary-lg">
              Explore Services
              <ArrowDownIcon />
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-2 mb-14"
          >
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-secondary-300"
              >
                <ShieldIcon />
                {badge}
              </span>
            ))}
          </motion.div>

          {/* Stats bar */}
          <motion.div variants={itemVariants}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 bg-secondary-800/60 backdrop-blur-sm border border-secondary-700 rounded-2xl p-6 md:divide-x md:divide-secondary-700">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center px-4">
                  <div className="metric-value mb-1">{stat.value}</div>
                  <div className="metric-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="text-xs text-secondary-500 uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-primary to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
