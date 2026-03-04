import React, { useState } from 'react';

const s = {
  card: {
    background: '#111120',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '20px',
    padding: '32px',
    animation: 'fadeInUp 0.6s ease 0.3s forwards',
    opacity: 0,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '28px',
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
  },
  filterTabs: {
    display: 'flex',
    gap: '4px',
    flexWrap: 'wrap',
  },
  filterTab: (active) => ({
    padding: '5px 12px',
    borderRadius: '6px',
    background: active ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.03)',
    border: active ? '1px solid rgba(0,229,255,0.25)' : '1px solid rgba(255,255,255,0.05)',
    color: active ? '#00e5ff' : '#8888aa',
    fontSize: '11px',
    cursor: 'pointer',
    fontFamily: 'DM Mono, monospace',
    transition: 'all 0.2s ease',
  }),
  twoCol: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
  },
  section: {
    marginBottom: '20px',
  },
  sectionTitle: {
    fontSize: '12px',
    fontFamily: 'DM Mono, monospace',
    color: '#8888aa',
    marginBottom: '12px',
    letterSpacing: '0.5px',
  },
  skillsWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  chip: (type) => {
    const map = {
      matched: ['#10b981', 'rgba(16,185,129,0.1)', 'rgba(16,185,129,0.2)'],
      missing: ['#f43f5e', 'rgba(244,63,94,0.08)', 'rgba(244,63,94,0.2)'],
      technical: ['#00e5ff', 'rgba(0,229,255,0.08)', 'rgba(0,229,255,0.18)'],
      soft: ['#8b5cf6', 'rgba(139,92,246,0.08)', 'rgba(139,92,246,0.18)'],
      tools: ['#f59e0b', 'rgba(245,158,11,0.08)', 'rgba(245,158,11,0.18)'],
      languages: ['#f97316', 'rgba(249,115,22,0.08)', 'rgba(249,115,22,0.18)'],
    };
    const [color, bg, border] = map[type] || ['#8888aa', 'rgba(255,255,255,0.05)', 'rgba(255,255,255,0.1)'];
    return {
      padding: '5px 11px',
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '6px',
      fontSize: '12px',
      color,
      fontFamily: 'DM Mono, monospace',
      letterSpacing: '0.3px',
    };
  },
  progressBar: (value, color) => ({
    height: '6px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '3px',
    overflow: 'hidden',
    marginBottom: '16px',
    position: 'relative',
  }),
  progressFill: (value, color) => ({
    height: '100%',
    width: `${value}%`,
    background: color,
    borderRadius: '3px',
    transition: 'width 1.2s ease',
  }),
  statsRow: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
  },
  stat: (color) => ({
    flex: 1,
    padding: '14px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '10px',
    border: `1px solid ${color}20`,
    textAlign: 'center',
  }),
  statNum: (color) => ({
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '22px',
    color,
    marginBottom: '4px',
  }),
  statLabel: {
    fontSize: '11px',
    color: '#44445a',
    fontFamily: 'DM Mono, monospace',
  },
  empty: {
    fontSize: '13px',
    color: '#44445a',
    fontFamily: 'DM Mono, monospace',
    padding: '12px',
  },
};

const FILTERS = ['All', 'Technical', 'Soft Skills', 'Tools', 'Languages'];

export default function SkillsAnalysis({ cvData, matchResult, fullView }) {
  const [filter, setFilter] = useState('All');
  const skills = cvData?.skills || {};

  const matchedSkills = matchResult?.matched_skills || [];
  const missingSkills = matchResult?.missing_skills || [];

  const allTechnical = [...(skills.technical || []), ...(skills.languages || [])];
  const allSoft = skills.soft || [];
  const allTools = skills.tools || [];

  const getVisible = (list, type) => {
    if (filter === 'All') return list;
    const map = { Technical: allTechnical, 'Soft Skills': allSoft, Tools: allTools };
    return filter === type ? list : [];
  };

  return (
    <div style={s.card}>
      <div style={s.header}>
        <div>
          <div style={s.label}>Skills Matrix</div>
          <div style={s.title}>Skill Coverage Analysis</div>
        </div>
        <div style={s.filterTabs}>
          {FILTERS.map((f) => (
            <button key={f} style={s.filterTab(filter === f)} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={s.statsRow}>
        <div style={s.stat('#10b981')}>
          <div style={s.statNum('#10b981')}>{matchedSkills.length}</div>
          <div style={s.statLabel}>Matched skills</div>
        </div>
        <div style={s.stat('#f43f5e')}>
          <div style={s.statNum('#f43f5e')}>{missingSkills.length}</div>
          <div style={s.statLabel}>Missing skills</div>
        </div>
        <div style={s.stat('#00e5ff')}>
          <div style={s.statNum('#00e5ff')}>{allTechnical.length}</div>
          <div style={s.statLabel}>Technical</div>
        </div>
        <div style={s.stat('#8b5cf6')}>
          <div style={s.statNum('#8b5cf6')}>{allSoft.length}</div>
          <div style={s.statLabel}>Soft skills</div>
        </div>
      </div>

      {/* Coverage bar */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '12px', color: '#8888aa', fontFamily: 'DM Mono, monospace' }}>
            Required skills coverage
          </span>
          <span style={{ fontSize: '12px', color: '#10b981', fontFamily: 'DM Mono, monospace' }}>
            {matchResult?.required_skills_coverage || 0}%
          </span>
        </div>
        <div style={s.progressBar()}>
          <div style={s.progressFill(matchResult?.required_skills_coverage || 0, 'linear-gradient(90deg, #10b981, #00e5ff)')} />
        </div>
      </div>

      <div style={s.twoCol}>
        {/* Left: matched & missing */}
        <div>
          {(filter === 'All') && (
            <>
              <div style={s.section}>
                <div style={s.sectionTitle}>✓ Matched Skills ({matchedSkills.length})</div>
                {matchedSkills.length > 0 ? (
                  <div style={s.skillsWrap}>
                    {matchedSkills.map((sk, i) => (
                      <span key={i} style={s.chip('matched')}>{sk}</span>
                    ))}
                  </div>
                ) : <div style={s.empty}>No matched skills found</div>}
              </div>
              <div style={s.section}>
                <div style={s.sectionTitle}>✗ Missing Skills ({missingSkills.length})</div>
                {missingSkills.length > 0 ? (
                  <div style={s.skillsWrap}>
                    {missingSkills.map((sk, i) => (
                      <span key={i} style={s.chip('missing')}>{sk}</span>
                    ))}
                  </div>
                ) : <div style={s.empty}>No missing skills — great match!</div>}
              </div>
            </>
          )}
          {filter === 'Technical' && (
            <div style={s.section}>
              <div style={s.sectionTitle}>Technical Skills ({allTechnical.length})</div>
              <div style={s.skillsWrap}>
                {allTechnical.map((sk, i) => <span key={i} style={s.chip('technical')}>{sk}</span>)}
              </div>
            </div>
          )}
          {filter === 'Soft Skills' && (
            <div style={s.section}>
              <div style={s.sectionTitle}>Soft Skills ({allSoft.length})</div>
              <div style={s.skillsWrap}>
                {allSoft.map((sk, i) => <span key={i} style={s.chip('soft')}>{sk}</span>)}
              </div>
            </div>
          )}
          {filter === 'Tools' && (
            <div style={s.section}>
              <div style={s.sectionTitle}>Tools & Platforms ({allTools.length})</div>
              <div style={s.skillsWrap}>
                {allTools.map((sk, i) => <span key={i} style={s.chip('tools')}>{sk}</span>)}
              </div>
            </div>
          )}
          {filter === 'Languages' && (
            <div style={s.section}>
              <div style={s.sectionTitle}>Languages ({(skills.languages || []).length})</div>
              <div style={s.skillsWrap}>
                {(skills.languages || []).map((sk, i) => <span key={i} style={s.chip('languages')}>{sk}</span>)}
              </div>
            </div>
          )}
        </div>

        {/* Right: all CV skills by category */}
        <div>
          {(filter === 'All' || filter === 'Technical') && allTechnical.length > 0 && (
            <div style={s.section}>
              <div style={s.sectionTitle}>All Technical Skills</div>
              <div style={s.skillsWrap}>
                {allTechnical.map((sk, i) => <span key={i} style={s.chip('technical')}>{sk}</span>)}
              </div>
            </div>
          )}
          {(filter === 'All' || filter === 'Tools') && allTools.length > 0 && (
            <div style={s.section}>
              <div style={s.sectionTitle}>Tools & Platforms</div>
              <div style={s.skillsWrap}>
                {allTools.map((sk, i) => <span key={i} style={s.chip('tools')}>{sk}</span>)}
              </div>
            </div>
          )}
          {(filter === 'All' || filter === 'Soft Skills') && allSoft.length > 0 && (
            <div style={s.section}>
              <div style={s.sectionTitle}>Soft Skills</div>
              <div style={s.skillsWrap}>
                {allSoft.map((sk, i) => <span key={i} style={s.chip('soft')}>{sk}</span>)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      {matchResult && (
        <div style={{ ...s.twoCol, marginTop: '24px' }}>
          <div style={s.section}>
            <div style={s.sectionTitle}>💪 Strengths</div>
            {(matchResult.strengths || []).map((item, i) => (
              <div key={i} style={{ padding: '8px 12px', marginBottom: '6px', background: 'rgba(16,185,129,0.05)', borderLeft: '3px solid #10b981', borderRadius: '0 8px 8px 0', fontSize: '13px', color: '#e8e8f0' }}>
                {item}
              </div>
            ))}
          </div>
          <div style={s.section}>
            <div style={s.sectionTitle}>⚡ Gaps</div>
            {(matchResult.weaknesses || []).map((item, i) => (
              <div key={i} style={{ padding: '8px 12px', marginBottom: '6px', background: 'rgba(244,63,94,0.05)', borderLeft: '3px solid #f43f5e', borderRadius: '0 8px 8px 0', fontSize: '13px', color: '#e8e8f0' }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
