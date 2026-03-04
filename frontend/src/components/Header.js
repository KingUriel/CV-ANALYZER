import React from 'react';

const styles = {
  header: {
    padding: '24px 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    background: 'rgba(10,10,20,0.8)',
    backdropFilter: 'blur(20px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    background: 'linear-gradient(135deg, #00e5ff, #8b5cf6)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: '800',
    color: '#07070d',
    fontFamily: 'Syne, sans-serif',
    flexShrink: 0,
  },
  logoText: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: '20px',
    letterSpacing: '-0.5px',
    color: '#e8e8f0',
  },
  logoSub: {
    fontSize: '11px',
    color: '#8888aa',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  badge: {
    padding: '5px 12px',
    background: 'rgba(0,229,255,0.08)',
    border: '1px solid rgba(0,229,255,0.2)',
    borderRadius: '20px',
    fontSize: '12px',
    color: '#00e5ff',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '0.5px',
  },
};

export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>CV</div>
        <div>
          <div style={styles.logoText}>CVScan</div>
          <div style={styles.logoSub}>Resume Analyzer</div>
        </div>
      </div>
      <div style={styles.badge}>By Uriel</div>
    </header>
  );
}
