import type { NextPage } from 'next';
import Head from 'next/head';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';

const caseStudies = [
  {
    id: 'cloudscale-finance',
    tag: 'Finance & Accounting',
    tagColor: 'text-success border-success/30 bg-success/10',
    client: 'CloudScale SaaS',
    industry: 'B2B SaaS · 500 employees',
    challenge: 'Month-end close took 3 weeks, finance team of 8 was maxed out, and 30% of the CFO\'s time was spent on reconciliation issues.',
    solution: 'ARTHAVEX deployed a 6-person dedicated finance team including 2 senior accountants, 2 AP/AR specialists, and a financial analyst. Implemented automation for reconciliation using their existing ERP.',
    results: [
      { metric: '65%', label: 'Cost Reduction' },
      { metric: '5 Days', label: 'Month-End Close' },
      { metric: '99.9%', label: 'Accuracy Rate' },
      { metric: '3 Weeks', label: 'Onboarded' },
    ],
    quote: 'ARTHAVEX replaced our internal accounting team while cutting costs by 65%. The month-end close now takes 5 days instead of 3 weeks.',
    quoteName: 'Sarah Mitchell, CFO',
  },
  {
    id: 'fintech-engineering',
    tag: 'IT Delivery',
    tagColor: 'text-primary border-primary/30 bg-primary/10',
    client: 'FinTech Ventures Ltd',
    industry: 'Financial Services · 1,200 employees',
    challenge: 'Needed to scale engineering headcount by 800% in 12 months to support a platform rebuild. Hiring in London was taking 6 months per senior engineer.',
    solution: 'Built a dedicated 22-engineer Arthavex team covering React, Node.js, Python, and DevOps. Integrated directly with the London product team using their Jira, GitHub, and Slack setup.',
    results: [
      { metric: '22', label: 'Engineers in 6 Weeks' },
      { metric: '67%', label: 'Cost vs London' },
      { metric: '2x', label: 'Sprint Velocity' },
      { metric: '4.8/5', label: 'Internal Rating' },
    ],
    quote: 'We scaled from 3 to 22 engineers in 6 weeks without a single bad hire. The quality is indistinguishable from our in-house team.',
    quoteName: 'James Park, CTO',
  },
  {
    id: 'growthops-bpo',
    tag: 'BPO / Back-Office',
    tagColor: 'text-warning border-warning/30 bg-warning/10',
    client: 'GrowthOps UK',
    industry: 'Business Services · 300 employees',
    challenge: 'Customer support function was overwhelmed: 4-hour average response time, 72% CSAT, and a team burning out on ticket volume during peak seasons.',
    solution: 'Deployed a 15-agent hybrid BPO team — 8 core agents plus a 7-person surge pool. Implemented ARTHAVEX\'s quality monitoring framework and response templating system.',
    results: [
      { metric: '45 Min', label: 'Avg Response Time' },
      { metric: '94%', label: 'CSAT Score' },
      { metric: '58%', label: 'Cost Reduction' },
      { metric: '0', label: 'Peak Burnout Events' },
    ],
    quote: 'Nepal\'s timezone meant my London team gets customer issues resolved before 9am. Real-time collaboration, not async delays.',
    quoteName: 'Emma Thornton, COO',
  },
  {
    id: 'pacific-hr',
    tag: 'HR Outsourcing',
    tagColor: 'text-secondary-300 border-secondary-600 bg-secondary-700/30',
    client: 'Pacific Commerce Group',
    industry: 'Retail & E-commerce · 800 employees',
    challenge: 'HR team managing payroll for 800 employees across AU, SG, and NZ was spending 70% of time on admin tasks, leaving no bandwidth for strategic people initiatives.',
    solution: 'ARTHAVEX took over payroll processing, employee onboarding documentation, benefits administration, and compliance reporting. Team of 4 dedicated HR specialists.',
    results: [
      { metric: '70%', label: 'Admin Time Saved' },
      { metric: '100%', label: 'Payroll Accuracy' },
      { metric: '60%', label: 'HR Cost Reduction' },
      { metric: '3', label: 'Countries Covered' },
    ],
    quote: 'Our legal team was skeptical about data security. ARTHAVEX\'s SOC2 documentation satisfied every concern within a week.',
    quoteName: 'Michael Chen, VP Operations',
  },
];

const CaseStudiesPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Case Studies — ARTHAVEX Systems | Real Results from Real Clients</title>
        <meta name="description" content="See how ARTHAVEX has helped 50+ enterprise clients cut costs by 60-70% across IT, Finance, HR, and BPO outsourcing. Real numbers, real outcomes." />
        <link rel="canonical" href="https://arthavex.com/case-studies" />
      </Head>

      <Header />

      <main id="main-content">
        {/* Hero */}
        <section className="pt-28 pb-16 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
          <div className="container-custom relative">
            <div className="max-w-3xl">
              <span className="section-eyebrow mb-4">Case Studies</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Real Results. <span className="text-gradient">Real Clients.</span>
              </h1>
              <p className="text-lg text-secondary-300 max-w-2xl leading-relaxed">
                Four detailed case studies showing how enterprise teams across FinTech, SaaS, Retail, and Business Services achieved measurable outcomes with ARTHAVEX.
              </p>
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section className="section-padding">
          <div className="container-custom flex flex-col gap-16">
            {caseStudies.map((cs, i) => (
              <motion.article
                key={cs.id}
                id={cs.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-8 bg-secondary-800/40 border border-secondary-700 rounded-2xl"
                aria-labelledby={`cs-${cs.id}-heading`}
              >
                {/* Left: story (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`badge text-xs ${cs.tagColor}`}>{cs.tag}</span>
                    <span className="text-secondary-500 text-xs">{cs.industry}</span>
                  </div>

                  <h2 id={`cs-${cs.id}-heading`} className="text-2xl md:text-3xl font-black text-white">{cs.client}</h2>

                  <div>
                    <h3 className="text-xs font-semibold text-secondary-400 uppercase tracking-widest mb-2">The Challenge</h3>
                    <p className="text-secondary-300 text-sm leading-relaxed">{cs.challenge}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-secondary-400 uppercase tracking-widest mb-2">The Solution</h3>
                    <p className="text-secondary-300 text-sm leading-relaxed">{cs.solution}</p>
                  </div>

                  {/* Quote */}
                  <blockquote className="mt-auto p-4 bg-primary/8 border border-primary/20 rounded-xl">
                    <p className="text-white font-medium text-sm italic mb-2">&ldquo;{cs.quote}&rdquo;</p>
                    <cite className="text-primary text-xs font-semibold not-italic">— {cs.quoteName}</cite>
                  </blockquote>
                </div>

                {/* Right: results (2 cols) */}
                <div className="lg:col-span-2 grid grid-cols-2 gap-4 content-start">
                  <div className="col-span-2">
                    <p className="text-xs font-semibold text-secondary-400 uppercase tracking-widest mb-3">Results</p>
                  </div>
                  {cs.results.map((result) => (
                    <div
                      key={result.label}
                      className="p-4 bg-secondary-700/40 border border-secondary-700 rounded-xl text-center"
                    >
                      <div className="text-2xl font-black text-gradient mb-1">{result.metric}</div>
                      <div className="text-xs text-secondary-400 leading-tight">{result.label}</div>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </>
  );
};

export default CaseStudiesPage;
