import React, { useState } from 'react';
import MatchScore from './results/MatchScore';
import SkillsAnalysis from './results/SkillsAnalysis';
import CategoryRadar from './results/CategoryRadar';
import ExperienceTimeline from './results/ExperienceTimeline';
import Improvements from './results/Improvements';
import CandidateProfile from './results/CandidateProfile';

const s = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 24px 60px',
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  topLeft: {},
  tag: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '11px',
    letterSpacing: '2px',
    color: '#10b981',
    textTransform: 'uppercase',
    marginBottom: '8px',
  },
  pageTitle: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: 'clamp(24px, 4vw, 36px)',
    letterSpacing: '-1px',
    lineHeight: '1.1',
  },
  resetBtn: {
    padding: '12px 24px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#8888aa',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: 'DM Sans, sans-serif',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  topGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '20px',
  },
  fullRow: {
    marginBottom: '20px',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    background: 'rgba(255,255,255,0.03)',
    padding: '4px',
    borderRadius: '12px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  tab: (active) => ({
    padding: '9px 18px',
    borderRadius: '8px',
    background: active ? 'rgba(0,229,255,0.1)' : 'transparent',
    border: active ? '1px solid rgba(0,229,255,0.2)' : '1px solid transparent',
    color: active ? '#00e5ff' : '#8888aa',
    fontSize: '13px',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '0.3px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  }),
};

const TABS = ['Overview', 'Skills', 'Experience', 'Improvements'];

export default function ResultsDashboard({ results, onReset }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const { cv_data, match_result, improvements } = results;

  return (
    <div style={s.container}>
      <div style={s.topBar}>
        <div style={s.topLeft}>
          <div style={s.tag}>✓ Analysis complete</div>
          <h1 style={s.pageTitle}>
            {cv_data?.name || 'Candidate'}<br />
            <span style={{ color: '#8888aa', fontWeight: '400', fontSize: '0.65em' }}>
              vs Job Description
            </span>
          </h1>
        </div>
        <button style={s.resetBtn} onClick={onReset}>
          <span>←</span> New Analysis
        </button>
      </div>

      <div style={s.tabs}>
        {TABS.map((tab) => (
          <button key={tab} style={s.tab(activeTab === tab)} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <>
          <div style={s.topGrid}>
            <MatchScore matchResult={match_result} />
            <CandidateProfile cvData={cv_data} />
          </div>
          <div style={s.fullRow}>
            <CategoryRadar matchResult={match_result} />
          </div>
          <div style={s.fullRow}>
            <SkillsAnalysis cvData={cv_data} matchResult={match_result} />
          </div>
        </>
      )}

      {activeTab === 'Skills' && (
        <SkillsAnalysis cvData={cv_data} matchResult={match_result} fullView />
      )}

      {activeTab === 'Experience' && (
        <ExperienceTimeline cvData={cv_data} />
      )}

      {activeTab === 'Improvements' && (
        <Improvements improvements={improvements} matchResult={match_result} />
      )}
    </div>
  );
}
