import type { NextPage, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import servicesData from '@/data/services.json';

type Service = typeof servicesData.services[0];

interface Props {
  services: Service[];
}

function ServiceSection({ service, index }: { service: Service; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const isEven = index % 2 === 0;

  return (
    <section
      id={service.id}
      ref={ref}
      className="py-16 border-b border-secondary-800 last:border-0"
      aria-labelledby={`service-${service.id}-heading`}
    >
      <div className="container-custom">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -32 : 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={!isEven ? 'lg:col-start-2' : ''}
          >
            <span className="section-eyebrow mb-4">{service.category}</span>
            <h2 id={`service-${service.id}-heading`} className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              {service.name}
            </h2>
            <p className="text-lg text-secondary-300 mb-6 leading-relaxed">{service.fullDesc}</p>

            {/* Metrics row */}
            <div className="flex flex-wrap gap-4 mb-6">
              {Object.entries(service.metrics).map(([key, value]) => (
                <div key={key} className="text-center px-4 py-3 bg-secondary-800/60 border border-secondary-700 rounded-xl min-w-[90px]">
                  <div className="text-xl font-black text-gradient">{value}</div>
                  <div className="text-xs text-secondary-400 capitalize mt-0.5">{key.replace(/([A-Z])/g, ' $1')}</div>
                </div>
              ))}
            </div>

            <Link
              href="/#contact"
              className="btn-primary inline-flex"
            >
              {service.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </motion.div>

          {/* Capabilities card */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 32 : -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className={`p-6 lg:p-8 bg-secondary-800/50 border border-secondary-700 rounded-2xl ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}
          >
            <h3 className="font-bold text-white mb-5 text-lg">What&apos;s Included</h3>

            <div className="mb-6">
              <p className="text-xs text-secondary-500 uppercase tracking-widest mb-3 font-medium">Capabilities</p>
              <div className="flex flex-wrap gap-2">
                {service.capabilities.map((cap) => (
                  <span key={cap} className="text-sm px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium">
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-secondary-500 uppercase tracking-widest mb-3 font-medium">Technologies / Tools</p>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span key={tech} className="text-sm px-3 py-1.5 bg-secondary-700/60 border border-secondary-600 rounded-full text-secondary-300 font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-secondary-700 flex items-center justify-between">
              <div>
                <div className="text-sm text-secondary-400">Team size range</div>
                <div className="font-bold text-white">{service.teamSize}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-secondary-400">Average savings</div>
                <div className="font-black text-gradient text-xl">{service.savings}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const ServicesPage: NextPage<Props> = ({ services }) => {
  return (
    <>
      <Head>
        <title>Services — ARTHAVEX Systems | IT, Finance, HR & BPO Outsourcing</title>
        <meta name="description" content="Explore ARTHAVEX's four service lines: IT Delivery Centers, Finance & Accounting, HR Outsourcing, and BPO/Back-Office — all from Nepal at 60-70% cost savings." />
        <link rel="canonical" href="https://arthavex.com/services" />
      </Head>

      <Header />

      <main id="main-content">
        {/* Page hero */}
        <section className="pt-28 pb-16 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
          <div className="container-custom relative">
            <div className="max-w-3xl">
              <span className="section-eyebrow mb-4">Our Services</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                Four Service Lines.<br />
                <span className="text-gradient">One Trusted Partner.</span>
              </h1>
              <p className="text-lg text-secondary-300 leading-relaxed mb-8 max-w-2xl">
                Whether you need a 50-person engineering team or a 3-person finance function, every ARTHAVEX engagement
                delivers the same standard: enterprise security, measurable quality, and guaranteed cost savings.
              </p>
              <div className="flex flex-wrap gap-3">
                {services.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="btn-secondary text-sm py-2">
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service sections */}
        {services.map((service, i) => (
          <ServiceSection key={service.id} service={service} index={i} />
        ))}

        <CTASection />
      </main>

      <Footer />
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: { services: servicesData.services },
  };
};

export default ServicesPage;
