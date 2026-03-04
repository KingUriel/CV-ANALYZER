import React, { useState } from 'react';

const IMPACT_COLORS = {
  high: ['#f43f5e', 'rgba(244,63,94,0.08)'],
  medium: ['#f59e0b', 'rgba(245,158,11,0.08)'],
  low: ['#10b981', 'rgba(16,185,129,0.08)'],
};

const TIMEFRAME_ICONS = {
  immediate: '⚡',
  'short-term': '📅',
  'long-term': '🎯',
};

const CAT_COLORS = {
  skills: '#00e5ff',
  experience: '#8b5cf6',
  presentation: '#10b981',
  networking: '#f59e0b',
};

const s = {
  page: { display: 'flex', flexDirection: 'column', gap: '20px' },
  card: {
    background: '#111120',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '20px',
    padding: '32px',
    animation: 'fadeInUp 0.6s ease forwards',
    opacity: 0,
  },
  label: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '10px',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: '#8888aa',
    marginBottom: '4px',
  },
  title: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '18px',
    letterSpacing: '-0.3px',
    marginBottom: '24px',
  },
  adviceBox: {
    padding: '20px',
    background: 'rgba(139,92,246,0.05)',
    border: '1px solid rgba(139,92,246,0.15)',
    borderRadius: '14px',
    marginBottom: '24px',
    fontSize: '14px',
    color: '#e8e8f0',
    lineHeight: '1.65',
    borderLeft: '4px solid #8b5cf6',
  },
  actionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '14px',
  },
  actionCard: (impact) => ({
    padding: '18px',
    background: IMPACT_COLORS[impact]?.[1] || 'rgba(255,255,255,0.02)',
    border: `1px solid ${IMPACT_COLORS[impact]?.[0] || '#44445a'}25`,
    borderRadius: '12px',
    position: 'relative',
    overflow: 'hidden',
  }),
  actionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
    gap: '8px',
  },
  impactBadge: (impact) => ({
    padding: '2px 8px',
    background: `${IMPACT_COLORS[impact]?.[0] || '#8888aa'}15`,
    borderRadius: '5px',
    fontSize: '10px',
    color: IMPACT_COLORS[impact]?.[0] || '#8888aa',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    flexShrink: 0,
  }),
  timeframeBadge: {
    fontSize: '11px',
    color: '#8888aa',
  },
  actionText: {
    fontSize: '13px',
    color: '#e8e8f0',
    lineHeight: '1.55',
    marginBottom: '8px',
  },
  catChip: (cat) => ({
    display: 'inline-block',
    padding: '2px 8px',
    background: `${CAT_COLORS[cat] || '#8888aa'}10`,
    borderRadius: '5px',
    fontSize: '10px',
    color: CAT_COLORS[cat] || '#8888aa',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '0.5px',
  }),
  skillCard: {
    padding: '16px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '12px',
    marginBottom: '12px',
  },
  skillName: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '15px',
    color: '#00e5ff',
    marginBottom: '6px',
  },
  skillReason: {
    fontSize: '13px',
    color: '#8888aa',
    marginBottom: '10px',
    lineHeight: '1.5',
  },
  resourcesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  resource: {
    fontSize: '12px',
    color: '#8888aa',
    fontFamily: 'DM Mono, monospace',
    paddingLeft: '10px',
    position: 'relative',
  },
  tipsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  tipItem: {
    padding: '10px 14px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '8px',
    fontSize: '13px',
    color: '#e8e8f0',
    borderLeft: '3px solid rgba(0,229,255,0.3)',
    lineHeight: '1.5',
  },
  keywordWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  keywordChip: {
    padding: '5px 11px',
    background: 'rgba(0,229,255,0.06)',
    border: '1px solid rgba(0,229,255,0.15)',
    borderRadius: '6px',
    fontSize: '12px',
    color: '#00e5ff',
    fontFamily: 'DM Mono, monospace',
  },
};

export default function Improvements({ improvements, matchResult }) {
  const [activeSection, setActiveSection] = useState('actions');
  const imp = improvements || {};

  const sections = [
    { key: 'actions', label: 'Priority Actions', count: imp.priority_actions?.length },
    { key: 'skills', label: 'Skills to Learn', count: imp.skills_to_learn?.length },
    { key: 'content', label: 'CV Content', count: imp.content_improvements?.length },
    { key: 'keywords', label: 'ATS Keywords', count: imp.keywords_to_add?.length },
  ];

  return (
    <div style={s.page}>
      {/* Overall advice */}
      {imp.overall_advice && (
        <div style={{ ...s.card, opacity: 1 }}>
          <div style={s.label}>Strategic Advice</div>
          <div style={{ ...s.adviceBox, marginBottom: 0 }}>{imp.overall_advice}</div>
        </div>
      )}

      {/* Tabs */}
      <div style={s.card}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {sections.map((sec) => (
            <button
              key={sec.key}
              onClick={() => setActiveSection(sec.key)}
              style={{
                padding: '7px 14px',
                borderRadius: '8px',
                background: activeSection === sec.key ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.03)',
                border: activeSection === sec.key ? '1px solid rgba(0,229,255,0.25)' : '1px solid rgba(255,255,255,0.06)',
                color: activeSection === sec.key ? '#00e5ff' : '#8888aa',
                fontSize: '12px',
                cursor: 'pointer',
                fontFamily: 'DM Mono, monospace',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {sec.label}
              {sec.count > 0 && (
                <span style={{
                  padding: '1px 6px',
                  background: activeSection === sec.key ? 'rgba(0,229,255,0.15)' : 'rgba(255,255,255,0.08)',
                  borderRadius: '4px',
                  fontSize: '10px',
                  color: activeSection === sec.key ? '#00e5ff' : '#44445a',
                }}>{sec.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* Priority Actions */}
        {activeSection === 'actions' && (
          <>
            <div style={s.label}>Priority Actions</div>
            <div style={s.title}>What to Do Next</div>
            {imp.priority_actions?.length > 0 ? (
              <div style={s.actionGrid}>
                {imp.priority_actions.map((action, i) => (
                  <div key={i} style={s.actionCard(action.impact)}>
                    <div style={s.actionHeader}>
                      <span style={s.timeframeBadge}>
                        {TIMEFRAME_ICONS[action.timeframe] || '•'} {action.timeframe}
                      </span>
                      <span style={s.impactBadge(action.impact)}>{action.impact} impact</span>
                    </div>
                    <div style={s.actionText}>{action.action}</div>
                    {action.category && <span style={s.catChip(action.category)}>{action.category}</span>}
                  </div>
                ))}
              </div>
            ) : <div style={{ color: '#44445a', fontFamily: 'DM Mono, monospace', fontSize: '13px' }}>No specific actions suggested.</div>}
          </>
        )}

        {/* Skills to Learn */}
        {activeSection === 'skills' && (
          <>
            <div style={s.label}>Learning Roadmap</div>
            <div style={s.title}>Skills to Develop</div>
            {imp.skills_to_learn?.length > 0 ? (
              imp.skills_to_learn.map((item, i) => (
                <div key={i} style={s.skillCard}>
                  <div style={s.skillName}>{item.skill}</div>
                  <div style={s.skillReason}>{item.reason}</div>
                  {item.resources?.length > 0 && (
                    <div style={s.resourcesList}>
                      {item.resources.map((r, j) => (
                        <div key={j} style={s.resource}>· {r}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : <div style={{ color: '#44445a', fontFamily: 'DM Mono, monospace', fontSize: '13px' }}>No skills learning suggestions available.</div>}
          </>
        )}

        {/* Content improvements */}
        {activeSection === 'content' && (
          <>
            <div style={s.label}>CV Optimization</div>
            <div style={s.title}>Content Improvements</div>
            <div style={{ ...s.tipsList, marginBottom: '24px' }}>
              {(imp.content_improvements || []).map((tip, i) => (
                <div key={i} style={s.tipItem}>{tip}</div>
              ))}
            </div>
            {imp.cv_formatting_tips?.length > 0 && (
              <>
                <div style={{ ...s.label, marginTop: '8px' }}>Formatting Tips</div>
                <div style={s.tipsList}>
                  {imp.cv_formatting_tips.map((tip, i) => (
                    <div key={i} style={{ ...s.tipItem, borderLeftColor: 'rgba(139,92,246,0.4)' }}>{tip}</div>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* ATS keywords */}
        {activeSection === 'keywords' && (
          <>
            <div style={s.label}>ATS Optimization</div>
            <div style={s.title}>Keywords to Include</div>
            <p style={{ fontSize: '13px', color: '#8888aa', marginBottom: '20px', lineHeight: '1.6' }}>
              Add these keywords to your CV to improve ATS (Applicant Tracking System) compatibility and visibility.
            </p>
            {imp.keywords_to_add?.length > 0 ? (
              <div style={s.keywordWrap}>
                {imp.keywords_to_add.map((kw, i) => (
                  <span key={i} style={s.keywordChip}>{kw}</span>
                ))}
              </div>
            ) : <div style={{ color: '#44445a', fontFamily: 'DM Mono, monospace', fontSize: '13px' }}>No keyword suggestions available.</div>}
          </>
        )}
      </div>
    </div>
  );
}
