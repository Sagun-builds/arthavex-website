import type { NextPage } from 'next';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProblemStatement from '@/components/ProblemStatement';
import HubSpoke from '@/components/HubSpoke';
import ServiceShowcase from '@/components/ServiceShowcase';
import WhyArthavex from '@/components/WhyArthavex';
import EngagementModels from '@/components/EngagementModels';
import Footer from '@/components/Footer';

// Lazy-load below-fold heavy sections
const SocialProof = dynamic(() => import('@/components/SocialProof'), { ssr: false });
const FAQ = dynamic(() => import('@/components/FAQ'), { ssr: false });
const CTASection = dynamic(() => import('@/components/CTASection'));

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://arthavex.com';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ARTHAVEX Systems',
  url: siteUrl,
  logo: `${siteUrl}/icons/logo.svg`,
  description: 'Enterprise-grade IT, Finance, and BPO outsourcing from Nepal. 60-70% cost savings, zero quality compromise.',
  email: 'hello@arthavex.com',
  foundingLocation: { '@type': 'Place', name: 'Kathmandu, Nepal' },
  areaServed: ['US', 'GB', 'AU', 'CA', 'SG', 'EU'],
  sameAs: ['https://linkedin.com/company/arthavex-systems'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Outsourcing Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'IT Delivery Centers' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Finance & Accounting Outsourcing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'HR Outsourcing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'BPO Back-Office Operations' } },
    ],
  },
};

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>ARTHAVEX Systems — Outsource with Confidence | IT, Finance & BPO from Nepal</title>
        <meta
          name="description"
          content="Enterprise-grade IT, Finance, and BPO outsourcing from Nepal. 60-70% cost savings, SOC2-compliant, 24/7 global coverage. Trusted by 50+ enterprise clients in US, UK, AU, SG, CA."
        />
        <meta name="keywords" content="IT outsourcing Nepal, finance outsourcing, BPO services, offshore development center, enterprise outsourcing, cost savings outsourcing" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content="ARTHAVEX Systems — Outsource with Confidence" />
        <meta property="og:description" content="Enterprise IT, Finance & BPO outsourcing from Nepal. 60-70% cost savings. Zero quality compromise." />
        <meta property="og:image" content={`${siteUrl}/images/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="ARTHAVEX Systems" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ARTHAVEX Systems — Outsource with Confidence" />
        <meta name="twitter:description" content="Enterprise IT, Finance & BPO outsourcing from Nepal. 60-70% cost savings." />
        <meta name="twitter:image" content={`${siteUrl}/images/og-image.jpg`} />

        <link rel="canonical" href={siteUrl} />

        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      {/* Skip to main content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] btn-primary text-sm"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <ProblemStatement />
        <HubSpoke />
        <ServiceShowcase />
        <WhyArthavex />
        <EngagementModels />
        <SocialProof />
        <FAQ />
        <CTASection />
      </main>

      <Footer />
    </>
  );
};

export default Home;
