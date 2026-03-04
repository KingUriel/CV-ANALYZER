import React, { useEffect, useState } from 'react';

const getScoreColor = (score) => {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#00e5ff';
  if (score >= 40) return '#f59e0b';
  return '#f43f5e';
};

const getGradeColor = (grade) => {
  const map = { A: '#10b981', B: '#00e5ff', C: '#f59e0b', D: '#f97316', F: '#f43f5e' };
  return map[grade?.[0]] || '#8888aa';
};

const s = {
  card: {
    background: '#111120',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '20px',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    animation: 'fadeInUp 0.6s ease forwards',
  },
  label: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '10px',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: '#8888aa',
    marginBottom: '20px',
  },
  ring: {
    position: 'relative',
    marginBottom: '20px',
  },
  scoreText: (color) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
  }),
  scoreNum: (color) => ({
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: '42px',
    lineHeight: '1',
    color: color,
  }),
  scoreSlash: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '13px',
    color: '#44445a',
  },
  grade: (color) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: `${color}15`,
    border: `2px solid ${color}40`,
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: '22px',
    color: color,
    marginBottom: '12px',
  }),
  verdict: {
    fontSize: '14px',
    color: '#8888aa',
    lineHeight: '1.5',
    marginBottom: '20px',
    maxWidth: '240px',
  },
  recommendation: (color) => ({
    padding: '8px 20px',
    background: `${color}15`,
    border: `1px solid ${color}35`,
    borderRadius: '20px',
    fontSize: '12px',
    fontFamily: 'DM Mono, monospace',
    color: color,
    letterSpacing: '0.5px',
  }),
  statsRow: {
    display: 'flex',
    gap: '20px',
    marginTop: '20px',
    justifyContent: 'center',
  },
  stat: {
    textAlign: 'center',
  },
  statNum: {
    fontFamily: 'DM Mono, monospace',
    fontWeight: '500',
    fontSize: '18px',
    color: '#e8e8f0',
  },
  statLabel: {
    fontSize: '11px',
    color: '#44445a',
    marginTop: '2px',
    fontFamily: 'DM Mono, monospace',
  },
};

function CircleProgress({ score, size = 160, color }) {
  const [displayed, setDisplayed] = useState(0);
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayed / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const step = () => {
        start += 2;
        setDisplayed(Math.min(start, score));
        if (start < score) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 300);
    return () => clearTimeout(timer);
  }, [score]);

  return (
    <div style={{ ...s.ring, width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.05s ease', filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div style={s.scoreText(color)}>
        <div style={s.scoreNum(color)}>{displayed}</div>
        <div style={s.scoreSlash}>/100</div>
      </div>
    </div>
  );
}

const recColor = (rec) => {
  if (!rec) return '#8888aa';
  const r = rec.toLowerCase();
  if (r.includes('strong yes')) return '#10b981';
  if (r.includes('yes')) return '#00e5ff';
  if (r.includes('maybe')) return '#f59e0b';
  return '#f43f5e';
};

export default function MatchScore({ matchResult }) {
  const score = matchResult?.overall_score || 0;
  const color = getScoreColor(score);
  const grade = matchResult?.grade || 'N/A';
  const rec = matchResult?.hire_recommendation || 'unknown';

  return (
    <div style={s.card}>
      <div style={s.label}>Match Score</div>
      <CircleProgress score={score} size={160} color={color} />
      <div style={s.grade(getGradeColor(grade))}>{grade?.[0] || '?'}</div>
      <div style={s.verdict}>{matchResult?.verdict || '—'}</div>
      <div style={s.recommendation(recColor(rec))}>
        {rec?.toUpperCase() || 'UNKNOWN'}
      </div>
      <div style={s.statsRow}>
        <div style={s.stat}>
          <div style={s.statNum}>{matchResult?.required_skills_coverage || 0}%</div>
          <div style={s.statLabel}>Skills covered</div>
        </div>
        <div style={s.stat}>
          <div style={s.statNum}>{matchResult?.matched_skills?.length || 0}</div>
          <div style={s.statLabel}>Matched</div>
        </div>
        <div style={s.stat}>
          <div style={s.statNum}>{matchResult?.missing_skills?.length || 0}</div>
          <div style={s.statLabel}>Missing</div>
        </div>
      </div>
    </div>
  );
}
