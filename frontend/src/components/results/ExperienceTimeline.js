import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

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
  timeline: {
    position: 'relative',
    paddingLeft: '32px',
  },
  timelineLine: {
    position: 'absolute',
    left: '11px',
    top: '8px',
    bottom: '8px',
    width: '2px',
    background: 'linear-gradient(to bottom, #8b5cf6, rgba(139,92,246,0))',
    borderRadius: '2px',
  },
  entry: {
    position: 'relative',
    marginBottom: '28px',
    opacity: 0,
    animation: 'fadeInUp 0.5s ease forwards',
  },
  dot: {
    position: 'absolute',
    left: '-26px',
    top: '6px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#8b5cf6',
    border: '2px solid #111120',
    boxShadow: '0 0 8px rgba(139,92,246,0.5)',
  },
  entryCard: {
    padding: '18px 20px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '12px',
    transition: 'border-color 0.2s ease',
  },
  entryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '6px',
    flexWrap: 'wrap',
    gap: '8px',
  },
  jobTitle: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '700',
    fontSize: '15px',
  },
  duration: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '11px',
    color: '#8b5cf6',
    padding: '3px 10px',
    background: 'rgba(139,92,246,0.1)',
    borderRadius: '5px',
  },
  company: {
    fontSize: '13px',
    color: '#8888aa',
    marginBottom: '10px',
  },
  highlights: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  highlight: {
    fontSize: '13px',
    color: '#8888aa',
    paddingLeft: '12px',
    position: 'relative',
    lineHeight: '1.5',
    '&::before': { content: '"·"', position: 'absolute', left: 0 },
  },
  eduGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '14px',
  },
  eduCard: {
    padding: '16px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  degreeIcon: {
    fontSize: '24px',
    marginBottom: '10px',
  },
  degree: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '600',
    fontSize: '14px',
    marginBottom: '4px',
  },
  institution: {
    fontSize: '12px',
    color: '#8888aa',
    fontFamily: 'DM Mono, monospace',
  },
  field: {
    fontSize: '11px',
    color: '#44445a',
    marginTop: '4px',
  },
};

const COLORS = ['#00e5ff', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e', '#f97316'];

export default function ExperienceTimeline({ cvData }) {
  const experience = cvData?.experience || [];
  const education = cvData?.education || [];

  const chartData = experience
    .filter((e) => e.years > 0)
    .map((e, i) => ({
      name: e.company || e.title?.split(' ')[0] || `Role ${i + 1}`,
      years: e.years || 1,
      title: e.title,
    }))
    .slice(0, 8);

  return (
    <div style={s.page}>
      {/* Work Experience Timeline */}
      {experience.length > 0 && (
        <div style={s.card}>
          <div style={s.label}>Career History</div>
          <div style={s.title}>Work Experience</div>
          <div style={s.timeline}>
            <div style={s.timelineLine} />
            {experience.map((exp, i) => (
              <div key={i} style={{ ...s.entry, animationDelay: `${i * 0.08}s` }}>
                <div style={s.dot} />
                <div style={s.entryCard}>
                  <div style={s.entryHeader}>
                    <div style={s.jobTitle}>{exp.title || 'Unknown Role'}</div>
                    {exp.duration && <span style={s.duration}>{exp.duration}</span>}
                  </div>
                  {exp.company && <div style={s.company}>@ {exp.company}</div>}
                  {exp.highlights?.length > 0 && (
                    <div style={s.highlights}>
                      {exp.highlights.slice(0, 3).map((h, j) => (
                        <div key={j} style={s.highlight}>· {h}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chart */}
      {chartData.length > 0 && (
        <div style={{ ...s.card, animationDelay: '0.2s' }}>
          <div style={s.label}>Duration Overview</div>
          <div style={s.title}>Years per Position</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ left: 0, right: 10 }}>
              <XAxis dataKey="name" tick={{ fill: '#8888aa', fontSize: 11, fontFamily: 'DM Mono, monospace' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#44445a', fontSize: 11 }} axisLine={false} tickLine={false} unit="y" />
              <Tooltip
                contentStyle={{ background: '#0e0e1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontFamily: 'DM Mono, monospace', fontSize: '12px' }}
                labelStyle={{ color: '#e8e8f0' }}
                itemStyle={{ color: '#00e5ff' }}
              />
              <Bar dataKey="years" radius={[6, 6, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div style={{ ...s.card, animationDelay: '0.3s' }}>
          <div style={s.label}>Academic Background</div>
          <div style={s.title}>Education</div>
          <div style={s.eduGrid}>
            {education.map((edu, i) => (
              <div key={i} style={s.eduCard}>
                <div style={s.degreeIcon}>🎓</div>
                <div style={s.degree}>{edu.degree || 'Degree'}</div>
                <div style={s.institution}>{edu.institution || '—'}</div>
                {edu.field && <div style={s.field}>{edu.field}</div>}
                {edu.year && (
                  <div style={{ marginTop: '8px', fontSize: '11px', color: '#8b5cf6', fontFamily: 'DM Mono, monospace' }}>
                    {edu.year}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {experience.length === 0 && education.length === 0 && (
        <div style={{ ...s.card, textAlign: 'center', color: '#44445a', fontFamily: 'DM Mono, monospace' }}>
          No experience or education data found in this CV.
        </div>
      )}
    </div>
  );
}
