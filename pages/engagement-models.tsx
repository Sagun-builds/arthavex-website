import type { NextPage } from 'next';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const models = [
  {
    id: 'dedicated',
    name: 'Dedicated Team',
    icon: '🏗️',
    tagline: 'A fully integrated extension of your company.',
    pricing: 'From $2,400 / FTE / month',
    commitment: '3-month minimum, then month-to-month',
    bestFor: ['Ongoing product development', 'Finance & accounting functions', 'Permanent operational teams', 'Teams that need deep integration'],
    notFor: ['One-time projects', 'Very short-term needs (<30 days)'],
    process: [
      { step: '1', title: 'Role Definition', desc: 'We match role profiles to your requirements within 48 hours.' },
      { step: '2', title: 'Candidate Shortlist', desc: 'Pre-vetted candidates presented for your final approval.' },
      { step: '3', title: 'Onboarding (5 days)', desc: 'Access provisioning, tools setup, intro calls, first sprint.' },
      { step: '4', title: 'Ongoing Management', desc: 'Weekly performance reviews, dedicated account manager, SLA reporting.' },
    ],
    includes: [
      'Exclusively assigned professionals',
      'Your tools, your processes, your IP',
      'Dedicated ARTHAVEX account manager',
      'Weekly KPI dashboards',
      'HR admin handled by ARTHAVEX',
      'Sick/leave coverage at no extra cost',
      'Monthly scale up/down flexibility',
      '30-day replacement guarantee',
    ],
    highlight: true,
  },
  {
    id: 'project',
    name: 'Project-Based',
    icon: '🎯',
    tagline: 'Fixed scope. Defined outcome. Clean engagement.',
    pricing: 'From $5,000 per project',
    commitment: 'No minimum — project duration only',
    bestFor: ['Software builds & migrations', 'Financial audits & reconciliation', 'Process automation implementations', 'One-time transformation projects'],
    notFor: ['Ongoing operations', 'Roles requiring daily presence'],
    process: [
      { step: '1', title: 'Scope Document', desc: 'We collaboratively define deliverables, milestones, and acceptance criteria.' },
      { step: '2', title: 'Fixed Quote', desc: 'Full cost transparency — no scope creep billing without approval.' },
      { step: '3', title: 'Milestone Delivery', desc: 'Phased delivery with sign-off gates at each milestone.' },
      { step: '4', title: 'Handover & Support', desc: '30-day post-launch support included. Clean knowledge transfer.' },
    ],
    includes: [
      'Fixed-price contract with milestones',
      'Dedicated project lead',
      'Weekly status reports',
      'Change request process',
      'Full documentation on handover',
      '30 days post-project support',
      'IP assignment at completion',
      'No lock-in after project end',
    ],
    highlight: false,
  },
  {
    id: 'hybrid',
    name: 'Hybrid Model',
    icon: '⚡',
    tagline: 'Core team permanence. Surge capacity on demand.',
    pricing: 'Custom (core + variable)',
    commitment: 'Core: 3-month · Surge: as-needed',
    bestFor: ['Seasonal demand spikes', 'Augmenting existing teams', 'Variable workloads', 'Multi-service needs'],
    notFor: ['Pure one-time projects', 'Very small teams (<2 core)'],
    process: [
      { step: '1', title: 'Core Team Design', desc: 'Build a permanent 2-5 person core team as your operational foundation.' },
      { step: '2', title: 'Surge Pool Setup', desc: 'Pre-vetted surge candidates ready for 48-hour activation.' },
      { step: '3', title: 'Demand Planning', desc: 'Monthly forecasting calls to plan capacity 4 weeks ahead.' },
      { step: '4', title: 'Elastic Scaling', desc: 'Scale up to 50+ in 48-72 hours. Wind down with 2-week notice.' },
    ],
    includes: [
      'Stable core team + elastic surge',
      'Priority 48-hour surge activation',
      'Blended rate optimization',
      'Multi-service team integration',
      'Dedicated account manager',
      'Real-time utilization dashboard',
      'Demand forecasting support',
      'Enterprise-level SLA',
    ],
    highlight: false,
  },
];

const comparisonRows = [
  { feature: 'Team assignment', dedicated: 'Exclusive', project: 'Project-only', hybrid: 'Core + surge' },
  { feature: 'Minimum commitment', dedicated: '3 months', project: 'None', hybrid: '3 months (core)' },
  { feature: 'Pricing model', dedicated: 'Per FTE/month', project: 'Fixed price', hybrid: 'Blended rate' },
  { feature: 'Scale flexibility', dedicated: 'Monthly', project: 'N/A', hybrid: '48 hours' },
  { feature: 'IP ownership', dedicated: 'You (immediate)', project: 'You (on completion)', hybrid: 'You (immediate)' },
  { feature: 'Dedicated account mgr', dedicated: '✓', project: '✓', hybrid: '✓' },
  { feature: 'SLA coverage', dedicated: '24/7', project: 'Business hours', hybrid: '24/7' },
  { feature: 'Best for', dedicated: 'Operations', project: 'Builds', hybrid: 'Variable demand' },
];

export default function EngagementModelsPage(): JSX.Element {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <Head>
        <title>Engagement Models — ARTHAVEX Systems | Dedicated, Project & Hybrid</title>
        <meta name="description" content="Three flexible outsourcing engagement models: Dedicated Team, Project-Based, and Hybrid. Choose the structure that fits your operation, budget, and risk tolerance." />
        <link rel="canonical" href="https://arthavex.com/engagement-models" />
      </Head>

      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="pt-28 pb-16 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
          <div className="container-custom relative">
            <div className="max-w-3xl">
              <span className="section-eyebrow mb-4">Engagement Models</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Work the Way <span className="text-gradient">You Need To</span>
              </h1>
              <p className="text-lg text-secondary-300 max-w-2xl leading-relaxed">
                No one-size-fits-all. Three engagement structures with clear pricing, clear processes, and no hidden complexity.
              </p>
            </div>
          </div>
        </section>

        {/* Model cards */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {models.map((model, i) => (
                <motion.div
                  key={model.id}
                  id={model.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className={`p-7 rounded-2xl border ${
                    model.highlight
                      ? 'bg-primary/8 border-primary/35 ring-1 ring-primary/20'
                      : 'bg-secondary-800/50 border-secondary-700'
                  }`}
                >
                  {model.highlight && (
                    <div className="-mt-10 mb-4">
                      <span className="badge bg-primary text-secondary-900 font-bold text-xs px-3 py-1">Most Popular</span>
                    </div>
                  )}
                  <div className="text-3xl mb-4" aria-hidden="true">{model.icon}</div>
                  <h2 className="text-2xl font-black text-white mb-1">{model.name}</h2>
                  <p className="text-secondary-400 text-sm mb-4">{model.tagline}</p>

                  <div className="mb-5 p-3 bg-secondary-700/40 rounded-xl">
                    <div className="font-bold text-primary">{model.pricing}</div>
                    <div className="text-xs text-secondary-400 mt-0.5">{model.commitment}</div>
                  </div>

                  <div className="mb-5">
                    <p className="text-xs font-semibold text-secondary-400 uppercase tracking-widest mb-2">Best for</p>
                    <ul className="space-y-1.5">
                      {model.bestFor.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-secondary-300">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success flex-shrink-0 mt-0.5" aria-hidden="true">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-secondary-500 uppercase tracking-widest mb-2">Process</p>
                    <ol className="space-y-2">
                      {model.process.map((p) => (
                        <li key={p.step} className="flex gap-3 text-sm">
                          <span className="w-5 h-5 rounded-full bg-primary/15 border border-primary/25 flex-shrink-0 flex items-center justify-center text-xs font-bold text-primary">{p.step}</span>
                          <div>
                            <span className="font-semibold text-white">{p.title}: </span>
                            <span className="text-secondary-400">{p.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <a
                    href="https://calendly.com/arthavex"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full text-center py-3 rounded-xl font-semibold text-sm block transition-all ${
                      model.highlight
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                  >
                    Get Started with {model.name}
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison table */}
        <section className="section-padding-sm bg-secondary-900/40">
          <div className="container-custom">
            <div className="text-center mb-10">
              <h2 className="section-title mb-3">Side-by-Side <span className="text-gradient">Comparison</span></h2>
              <p className="section-subtitle mx-auto text-center">All models include enterprise security, dedicated account management, and IP ownership.</p>
            </div>

            <div ref={ref} className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr>
                    <th className="text-left py-3 px-4 text-secondary-400 text-sm font-medium w-40">Feature</th>
                    {models.map((m) => (
                      <th key={m.id} className={`text-center py-3 px-4 text-sm font-bold ${m.highlight ? 'text-primary' : 'text-white'}`}>
                        {m.icon} {m.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <motion.tr
                      key={row.feature}
                      initial={{ opacity: 0, x: -16 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.04 }}
                      className={`border-t border-secondary-800 ${i % 2 === 0 ? 'bg-secondary-800/20' : ''}`}
                    >
                      <td className="py-3 px-4 text-secondary-400 text-sm font-medium">{row.feature}</td>
                      <td className="py-3 px-4 text-center text-sm text-white">{row.dedicated}</td>
                      <td className="py-3 px-4 text-center text-sm text-white">{row.project}</td>
                      <td className="py-3 px-4 text-center text-sm text-white">{row.hybrid}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </>
  );
}
