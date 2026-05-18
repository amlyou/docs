import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs">
            Get Started
          </Link>
          <Link
            className="button button--outline button--lg"
            style={{color: 'white', borderColor: 'rgba(255,255,255,0.4)'}}
            to="/docs/api-reference/overview">
            API Reference
          </Link>
        </div>
      </div>
    </header>
  );
}

type FeatureItem = {
  title: string;
  description: string;
  link: string;
  icon: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Simple API Keys',
    description: 'Create API keys from your dashboard and authenticate with a single header. Start analyzing wallets in minutes.',
    link: '/docs/authentication',
    icon: '\uD83D\uDD11',
  },
  {
    title: 'Multi-Chain Analytics',
    description: 'Analyze wallets across Ethereum, Polygon, BNB Chain, Arbitrum, Base, and TRON from a single API.',
    link: '/docs/api-reference/analysis',
    icon: '\uD83D\uDD17',
  },
  {
    title: 'Risk Scoring',
    description: 'Get comprehensive risk scores, flag detection, and compliance data for any blockchain address.',
    link: '/docs/api-reference/analysis#get-aggregated-report',
    icon: '\uD83D\uDEE1\uFE0F',
  },
  {
    title: 'Cost Transparency',
    description: 'Check analysis costs upfront before committing. Pay only for what you use with token-based billing.',
    link: '/docs/billing',
    icon: '\uD83D\uDCB3',
  },
  {
    title: 'Async Processing',
    description: 'Submit analysis jobs and poll for results. Built for production workloads with job status tracking.',
    link: '/docs/api-reference/analysis#get-job-status',
    icon: '\u26A1',
  },
  {
    title: 'Rate Limit Friendly',
    description: 'Clear rate limit headers on every response. Build resilient integrations with predictable quotas.',
    link: '/docs/rate-limits',
    icon: '\uD83D\uDCCA',
  },
];

function Feature({title, description, link, icon}: FeatureItem) {
  return (
    <div className="col col--4" style={{marginBottom: '1.5rem'}}>
      <div className={styles.featureCard}>
        <div className={styles.featureIcon}>{icon}</div>
        <Heading as="h3" className={styles.featureTitle}>{title}</Heading>
        <p className={styles.featureDescription}>{description}</p>
        <Link className={styles.featureLink} to={link}>Learn more &rarr;</Link>
      </div>
    </div>
  );
}

function QuickStartSection() {
  const code = `curl -H "X-API-Key: ak_live_your_key_here" \\
  "https://mvp.amlyou.com/api/analysis/0x742d...?networks=ethereum,polygon"`;

  return (
    <section className="padding-vert--xl">
      <div className="container">
        <div className={styles.quickStart}>
          <Heading as="h2" className={styles.quickStartTitle}>
            Quick Start
          </Heading>
          <p style={{textAlign: 'center', marginBottom: '1.5rem'}}>
            Get your API key from <a href="https://amlyou.com" target="_blank" rel="noopener noreferrer">amlyou.com</a>, then make your first request:
          </p>
          <CodeBlock language="bash">{code}</CodeBlock>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="API Documentation"
      description="AML You blockchain analytics API documentation — analyze the source of funds for any wallet address">
      <HomepageHeader />
      <main>
        <section className="padding-vert--xl">
          <div className="container">
            <div className="row">
              {FeatureList.map((props, idx) => (
                <Feature key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>
        <QuickStartSection />
      </main>
    </Layout>
  );
}
