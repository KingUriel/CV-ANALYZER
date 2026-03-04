import React from 'react';

const s = {
  card: {
    background: '#111120',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '20px',
    padding: '32px',
    animation: 'fadeInUp 0.6s ease 0.1s forwards',
    opacity: 0,
  },
  label: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '10px',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: '#8888aa',
    marginBottom: '20px',
  },
  avatar: {
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    background: 'linear-gradient(135deg, #8b5cf6, #00e5ff)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: '22px',
    color: '#07070d',
    marginBottom: '16px',
    flexShrink: 0,
  },
  name: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '20px',
    letterSpacing: '-0.5px',
    marginBottom: '4px',
  },
  meta: {
    fontSize: '13px',
    color: '#8888aa',
    marginBottom: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'DM Mono, monospace',
    fontSize: '12px',
  },
  summary: {
    fontSize: '13px',
    color: '#8888aa',
    lineHeight: '1.6',
    padding: '14px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '10px',
    border: '1px solid rgba(255,255,255,0.04)',
    marginBottom: '20px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  infoBox: {
    padding: '14px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '10px',
    border: '1px solid rgba(255,255,255,0.04)',
  },
  infoVal: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '18px',
    color: '#00e5ff',
    marginBottom: '2px',
  },
  infoKey: {
    fontSize: '11px',
    color: '#44445a',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '0.5px',
  },
  expMatch: (type) => {
    const map = {
      perfect: ['#10b981', 'rgba(16,185,129,0.1)'],
      overqualified: ['#f59e0b', 'rgba(245,158,11,0.1)'],
      underqualified: ['#f43f5e', 'rgba(244,63,94,0.1)'],
      partial: ['#00e5ff', 'rgba(0,229,255,0.1)'],
    };
    const [color, bg] = map[type] || ['#8888aa', 'rgba(255,255,255,0.05)'];
    return {
      display: 'inline-flex',
      padding: '4px 10px',
      background: bg,
      borderRadius: '6px',
      fontSize: '11px',
      color,
      fontFamily: 'DM Mono, monospace',
      letterSpacing: '0.5px',
    };
  },
  certsList: {
    marginTop: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  certChip: {
    padding: '4px 10px',
    background: 'rgba(139,92,246,0.08)',
    border: '1px solid rgba(139,92,246,0.15)',
    borderRadius: '6px',
    fontSize: '11px',
    color: '#8b5cf6',
    fontFamily: 'DM Mono, monospace',
  },
};

export default function CandidateProfile({ cvData }) {
  if (!cvData) return null;
  const initials = (cvData.name || 'U')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div style={s.card}>
      <div style={s.label}>Candidate Profile</div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
        <div style={s.avatar}>{initials}</div>
        <div>
          <div style={s.name}>{cvData.name || 'Unknown'}</div>
          <div style={s.meta}>
            {cvData.email && <span style={s.metaItem}><span>✉</span>{cvData.email}</span>}
            {cvData.location && <span style={s.metaItem}><span>📍</span>{cvData.location}</span>}
          </div>
        </div>
      </div>

      {cvData.summary && <div style={s.summary}>{cvData.summary}</div>}

      <div style={s.infoGrid}>
        <div style={s.infoBox}>
          <div style={s.infoVal}>{cvData.total_experience_years ?? '—'}</div>
          <div style={s.infoKey}>Years exp.</div>
        </div>
        <div style={s.infoBox}>
          <div style={s.infoVal}>{cvData.education?.length ?? 0}</div>
          <div style={s.infoKey}>Degrees</div>
        </div>
        <div style={s.infoBox}>
          <div style={s.infoVal}>{cvData.experience?.length ?? 0}</div>
          <div style={s.infoKey}>Positions</div>
        </div>
        <div style={s.infoBox}>
          <div style={s.infoVal}>
            {(cvData.skills?.technical?.length || 0) +
              (cvData.skills?.tools?.length || 0)}
          </div>
          <div style={s.infoKey}>Tech skills</div>
        </div>
      </div>

      {cvData.certifications?.length > 0 && (
        <div style={s.certsList}>
          {cvData.certifications.slice(0, 4).map((c, i) => (
            <span key={i} style={s.certChip}>{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}
