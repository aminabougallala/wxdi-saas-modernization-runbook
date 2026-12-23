import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

// Stage status: set ready: true when a stage is complete, or partial: true while pages are still being added.
const phases = [
  {
    name: 'Set up',
    summary: 'Provision the platform and add your team.',
    stages: [
      {n: 1, title: 'Get started', to: '/get-started', ready: true, text: 'Apply a subscription code, provision the service, and log in.'},
      {n: 2, title: 'Access and projects', to: '/access-and-projects', partial: true, text: 'Create projects and give your team access.'},
      {n: 3, title: 'Remote engine', to: '/remote-engine', text: 'Deploy the remote engine that runs your jobs.'},
      {n: 4, title: 'Connections and environments', to: '/connections-and-environments', text: 'Connect to data sources and set up your environments.'},
    ],
  },
  {
    name: 'Modernize',
    summary: 'Migrate your legacy jobs.',
    stages: [
      {n: 5, title: 'Assess', to: '/assess', text: 'Inventory your legacy jobs and identify required rework.'},
      {n: 6, title: 'Migrate', to: '/migrate', text: 'Migrate jobs and resolve conversion issues.'},
      {n: 7, title: 'Orchestrate', to: '/orchestrate', text: 'Rebuild sequences, schedules, and parameters.'},
    ],
  },
  {
    name: 'Go live',
    summary: 'Validate the migration and switch to production.',
    stages: [
      {n: 8, title: 'Test', to: '/test', text: 'Validate results and performance against your legacy environment.'},
      {n: 9, title: 'Promote to production', to: '/promote', text: 'Promote work between environments with a repeatable process.'},
      {n: 10, title: 'Cut over', to: '/cut-over', text: 'Run in parallel, then switch to production.'},
    ],
  },
  {
    name: 'Run',
    summary: 'Monitor and maintain the deployment.',
    stages: [
      {n: 11, title: 'Operate', to: '/operate', text: 'Monitor, upgrade, scale, and back up the deployment.'},
    ],
  },
];

function StageCard({n, title, to, text, ready, partial}) {
  return (
    <Link to={to} className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.num}>{String(n).padStart(2, '0')}</span>
        <span className={ready ? styles.badgeReady : partial ? styles.badgePartial : styles.badgeSoon}>
          {ready ? 'Available' : partial ? 'In progress' : 'Coming soon'}
        </span>
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{text}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout title="Home" description="How to modernize to watsonx.data integration on the fully managed control plane, from account setup to production operations.">
      <header className={styles.hero}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>IBM watsonx.data integration</p>
          <h1 className={styles.heroTitle}>SaaS Modernization Runbook</h1>
          <p className={styles.heroText}>
            This runbook describes how to modernize to watsonx.data integration on the fully managed control plane, from
            account setup to production operations.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryBtn} to="/get-started">Get started</Link>
            <Link className={styles.secondaryBtn} to="/troubleshooting">Troubleshooting</Link>
          </div>
        </div>
      </header>

      <main className={styles.inner}>
        <section className={styles.journey}>
          <h2 className={styles.sectionTitle}>Stages</h2>
          <p className={styles.sectionText}>The runbook has 11 stages in four phases. Complete the stages in order.</p>

          {phases.map((phase, i) => (
            <div key={phase.name} className={styles.phase}>
              <div className={styles.phaseHead}>
                <span className={styles.phaseTag}>Phase {i + 1}</span>
                <h3 className={styles.phaseName}>{phase.name}</h3>
                <p className={styles.phaseSummary}>{phase.summary}</p>
              </div>
              <div className={styles.grid}>
                {phase.stages.map((s) => <StageCard key={s.n} {...s} />)}
              </div>
            </div>
          ))}
        </section>

        <section className={styles.support}>
          <Link to="/troubleshooting" className={styles.wide}>
            <h3 className={styles.cardTitle}>Troubleshooting</h3>
            <p className={styles.cardText}>Known issues, with the symptom, cause, and resolution for each.</p>
          </Link>
          <Link to="/reference" className={styles.wide}>
            <h3 className={styles.cardTitle}>Reference</h3>
            <p className={styles.cardText}>Checklists, security information, a glossary, and links to IBM documentation.</p>
          </Link>
        </section>
      </main>
    </Layout>
  );
}
