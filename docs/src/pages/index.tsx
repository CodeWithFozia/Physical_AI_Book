import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import ChatWidget from '../components/HomepageFeatures/ChatWidget';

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
            to="/docs/chapter1/lesson1">
            Start Reading 📖
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <section className={clsx('container margin-bottom--xl', styles.section)}>
          <div className="row">
            <div className="col col--6">
              <Heading as="h2">About the Physical AI Book</Heading>
              <p>
                Explore the groundbreaking intersection of Artificial Intelligence and the physical world. This comprehensive guide covers foundational concepts, advanced techniques, and real-world applications of Physical AI, from robotics to autonomous systems.
              </p>
              <p>
                Master the principles of embodied intelligence, delve into cutting-edge perception, cognition, and action mechanisms, and understand the ethical landscape of intelligent physical systems. Practical insights and project guidance empower you to build the future.
              </p>
            </div>
            <div className="col col--6">
              <Heading as="h2">Who Should Read This Book?</Heading>
              <ul>
                <li>Engineers and Researchers in AI & Robotics.</li>
                <li>Students of Mechatronics and Computer Science.</li>
                <li>Innovators building autonomous systems.</li>
                <li>Anyone eager to shape the future of physical intelligence.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={clsx('container text--center', styles.section)}>
          <Heading as="h2">Key Learning Outcomes</Heading>
          <div className="row">
            <div className="col col--4">
              <h3>Core Concepts</h3>
              <p>Understand the fusion of AI with physical embodiment.</p>
            </div>
            <div className="col col--4">
              <h3>Advanced Techniques</h3>
              <p>Master sophisticated perception, control, and learning algorithms.</p>
            </div>
            <div className="col col--4">
              <h3>Practical Expertise</h3>
              <p>Gain hands-on skills through projects and case studies.</p>
            </div>
          </div>
        </section>

        <section className={clsx('container text--center', styles.section)}>
          <div className={styles.buttons}>
            <Link
              className="button button--primary button--lg"
              to="/docs/chapter1/lesson1">
              Begin Your Exploration
            </Link>
          </div>
        </section>
      </main>
      <ChatWidget/>
    </Layout>
  );
}
