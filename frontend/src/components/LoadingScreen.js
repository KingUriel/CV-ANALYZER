import React, { useEffect, useState } from 'react';

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 'calc(100vh - 90px)',
    padding: '40px 24px',
    textAlign: 'center',
  },
  orb: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(139,92,246,0.15))',
    border: '2px solid rgba(0,229,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '40px',
    position: 'relative',
    animation: 'pulse-glow 2s ease-in-out infinite',
  },
  orbInner: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    border: '3px solid transparent',
    borderTopColor: '#00e5ff',
    borderRightColor: '#8b5cf6',
    animation: 'spin 1.2s linear infinite',
  },
  orbCore: {
    position: 'absolute',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(0,229,255,0.4) 0%, transparent 70%)',
  },
  title: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '28px',
    letterSpacing: '-0.5px',
    marginBottom: '12px',
    color: '#e8e8f0',
  },
  stage: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '13px',
    color: '#00e5ff',
    letterSpacing: '0.5px',
    height: '20px',
    transition: 'opacity 0.3s ease',
    marginBottom: '40px',
  },
  track: {
    width: '100%',
    maxWidth: '300px',
    height: '2px',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  fill: (pct) => ({
    height: '100%',
    background: 'linear-gradient(90deg, #00e5ff, #8b5cf6)',
    borderRadius: '2px',
    width: `${pct}%`,
    transition: 'width 1s ease',
  }),
  steps: {
    marginTop: '40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
    maxWidth: '300px',
  },
  step: (active, done) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    opacity: done ? 0.5 : active ? 1 : 0.25,
    transition: 'opacity 0.4s ease',
  }),
  stepDot: (active, done) => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
    background: done ? '#10b981' : active ? '#00e5ff' : '#44445a',
    boxShadow: active ? '0 0 8px #00e5ff' : 'none',
    transition: 'all 0.3s ease',
  }),
  stepText: {
    fontSize: '13px',
    fontFamily: 'DM Mono, monospace',
    color: '#8888aa',
    textAlign: 'left',
  },
};

const STEPS = [
  'Parsing PDF document',
  'Extracting text & skills',
  'Running AI model',
  'Scoring job match',
  'Generating report',
];

export default function LoadingScreen({ stage }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + (Math.random() * 3);
        return Math.min(next, 92);
      });
      setCurrentStep((s) => Math.min(s + 0.4, STEPS.length - 1));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  const stepIndex = Math.floor(currentStep);

  return (
    <div style={styles.container}>
      <div style={styles.orb}>
        <div style={styles.orbInner} />
        <div style={styles.orbCore} />
      </div>
      <h2 style={styles.title}>Analyzing Your CV</h2>
      <div style={styles.stage}>{stage || 'Processing...'}</div>
      <div style={styles.track}>
        <div style={styles.fill(progress)} />
      </div>
      <div style={styles.steps}>
        {STEPS.map((step, i) => (
          <div key={step} style={styles.step(i === stepIndex, i < stepIndex)}>
            <div style={styles.stepDot(i === stepIndex, i < stepIndex)} />
            <span style={styles.stepText}>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
