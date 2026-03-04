import React from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, Cell,
} from 'recharts';

const s = {
  card: {
    background: '#111120',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '20px',
    padding: '32px',
    animation: 'fadeInUp 0.6s ease 0.2s forwards',
    opacity: 0,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '24px',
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
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '32px',
    alignItems: 'center',
  },
  summaryBox: {
    padding: '16px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.04)',
    marginTop: '16px',
  },
  summaryText: {
    fontSize: '13px',
    color: '#8888aa',
    lineHeight: '1.65',
  },
};

const COLORS = {
  technical_skills: '#00e5ff',
  experience: '#8b5cf6',
  education: '#10b981',
  soft_skills: '#f59e0b',
  cultural_fit: '#f43f5e',
};

const LABELS = {
  technical_skills: 'Technical',
  experience: 'Experience',
  education: 'Education',
  soft_skills: 'Soft Skills',
  cultural_fit: 'Culture Fit',
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div style={{
        background: '#0e0e1a',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        padding: '10px 14px',
        fontSize: '13px',
        fontFamily: 'DM Mono, monospace',
        color: '#e8e8f0',
      }}>
        {payload[0].payload.category}: <strong style={{ color: '#00e5ff' }}>{payload[0].value}</strong>
      </div>
    );
  }
  return null;
};

export default function CategoryRadar({ matchResult }) {
  const scores = matchResult?.category_scores || {};

  const radarData = Object.entries(LABELS).map(([key, label]) => ({
    category: label,
    score: scores[key] || 0,
    fullMark: 100,
  }));

  const barData = Object.entries(LABELS).map(([key, label]) => ({
    name: label,
    score: scores[key] || 0,
    key,
  }));

  return (
    <div style={s.card}>
      <div style={s.header}>
        <div>
          <div style={s.label}>Category Breakdown</div>
          <div style={s.title}>Performance by Dimension</div>
        </div>
      </div>

      <div style={s.grid}>
        {/* Radar Chart */}
        <div>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis
                dataKey="category"
                tick={{ fill: '#8888aa', fontSize: 12, fontFamily: 'DM Mono, monospace' }}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#00e5ff"
                fill="#00e5ff"
                fillOpacity={0.12}
                strokeWidth={2}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar breakdown */}
        <div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} layout="vertical" margin={{ left: 10, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#44445a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#8888aa', fontSize: 12, fontFamily: 'DM Mono, monospace' }} axisLine={false} tickLine={false} width={80} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" radius={[0, 6, 6, 0]} background={{ fill: 'rgba(255,255,255,0.02)', radius: 6 }}>
                {barData.map((entry) => (
                  <Cell key={entry.key} fill={COLORS[entry.key] || '#00e5ff'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {matchResult?.summary && (
        <div style={s.summaryBox}>
          <div style={s.summaryText}>{matchResult.summary}</div>
        </div>
      )}
    </div>
  );
}
