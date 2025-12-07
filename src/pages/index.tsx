import type {ReactNode} from 'react';
import {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Timeline from '@site/src/components/Timeline';

import styles from './index.module.css';

function AnimatedCounter({target, suffix = ''}: {target: number; suffix?: string}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return <>{count}{suffix}</>;
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      {/* Background Outline Text */}
      <div className={styles.backgroundText}>
        <div className={styles.outlineText}>Physical AI</div>
        <div className={styles.outlineTextSecondary}>& Humanoid Robotics</div>
      </div>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          Master the Future of Physical AI & Humanoid Robotics
        </h1>
        <p className={styles.heroSubtitle}>
          Your Complete Guide to Building Intelligent Embodied Systems
        </p>
        <p className={styles.heroDescription}>
          Dive deep into the revolutionary world where artificial intelligence meets physical reality. 
          From foundational concepts to cutting-edge implementations, this comprehensive guide empowers 
          you to design, build, and deploy the next generation of intelligent robots that interact 
          seamlessly with the real world.
        </p>
        <div className={styles.buttons}>
          <Link
            className={styles.heroButton + ' ' + styles.primaryButton}
            to="/docs/intro">
            Start Learning Now →
          </Link>
          <Link
            className={styles.heroButton + ' ' + styles.secondaryButton}
            to="/blog">
            Explore Articles
          </Link>
        </div>
      </div>

      {/* Stats Section with Animated Counters */}
      <div className={styles.statsSection}>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>
            <AnimatedCounter target={10} suffix="+" />
          </span>
          <span className={styles.statLabel}>Chapters</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>
            <AnimatedCounter target={50} suffix="+" />
          </span>
          <span className={styles.statLabel}>Topics</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statNumber}>
            <AnimatedCounter target={100} suffix="%" />
          </span>
          <span className={styles.statLabel}>Practical</span>
        </div>
      </div>

    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Master Physical AI & Humanoid Robotics - A comprehensive guide to building intelligent embodied systems">
      <HomepageHeader />
      <main>
        <HomepageFeatures showFAQ={false} />
        <Timeline />
        <HomepageFeatures showOnlyFAQ={true} />
      </main>
    </Layout>
  );
}
