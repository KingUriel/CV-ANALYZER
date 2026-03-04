import React, { useState, useCallback, useRef } from 'react';

const s = {
  page: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '60px 24px',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '56px',
    animation: 'fadeInUp 0.6s ease forwards',
  },
  heroTag: {
    display: 'inline-block',
    padding: '6px 16px',
    background: 'rgba(139,92,246,0.1)',
    border: '1px solid rgba(139,92,246,0.25)',
    borderRadius: '20px',
    color: '#8b5cf6',
    fontSize: '12px',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    marginBottom: '24px',
  },
  heroTitle: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '800',
    fontSize: 'clamp(32px, 5vw, 52px)',
    lineHeight: '1.1',
    marginBottom: '16px',
    letterSpacing: '-1.5px',
    background: 'linear-gradient(135deg, #e8e8f0 0%, #8888aa 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSub: {
    fontSize: '16px',
    color: '#8888aa',
    maxWidth: '520px',
    margin: '0 auto',
    lineHeight: '1.7',
  },
  card: {
    background: '#111120',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '20px',
    padding: '40px',
    marginBottom: '20px',
  },
  sectionLabel: {
    fontFamily: 'DM Mono, monospace',
    fontSize: '11px',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: '#8888aa',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  sectionDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: '#00e5ff',
    flexShrink: 0,
  },
  dropzone: (isDragging, hasFile) => ({
    border: `2px dashed ${isDragging ? '#00e5ff' : hasFile ? 'rgba(16,185,129,0.5)' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: '16px',
    padding: '40px 20px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    background: isDragging
      ? 'rgba(0,229,255,0.04)'
      : hasFile
      ? 'rgba(16,185,129,0.04)'
      : 'rgba(255,255,255,0.02)',
    position: 'relative',
    overflow: 'hidden',
  }),
  dropIcon: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  dropTitle: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: '600',
    fontSize: '17px',
    marginBottom: '6px',
  },
  dropSub: {
    fontSize: '13px',
    color: '#8888aa',
    marginBottom: '16px',
  },
  fileChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'rgba(16,185,129,0.1)',
    border: '1px solid rgba(16,185,129,0.3)',
    borderRadius: '8px',
    fontSize: '13px',
    color: '#10b981',
    fontFamily: 'DM Mono, monospace',
  },
  browseBtn: {
    padding: '10px 24px',
    background: 'rgba(0,229,255,0.08)',
    border: '1px solid rgba(0,229,255,0.2)',
    borderRadius: '8px',
    color: '#00e5ff',
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: 'DM Sans, sans-serif',
    transition: 'all 0.2s ease',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    margin: '20px 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    background: 'rgba(255,255,255,0.07)',
  },
  dividerText: {
    fontSize: '11px',
    color: '#44445a',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '1px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  inputLabel: {
    fontSize: '13px',
    color: '#8888aa',
    fontFamily: 'DM Mono, monospace',
  },
  input: {
    width: '100%',
    padding: '14px 18px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    color: '#e8e8f0',
    fontSize: '14px',
    fontFamily: 'DM Sans, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '14px 18px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    color: '#e8e8f0',
    fontSize: '14px',
    fontFamily: 'DM Sans, sans-serif',
    outline: 'none',
    resize: 'vertical',
    minHeight: '140px',
    transition: 'border-color 0.2s ease',
    lineHeight: '1.6',
    boxSizing: 'border-box',
  },
  orBadge: {
    textAlign: 'center',
    padding: '8px 0',
    fontSize: '12px',
    color: '#44445a',
    fontFamily: 'DM Mono, monospace',
    letterSpacing: '1px',
  },
  submitBtn: (disabled) => ({
    width: '100%',
    padding: '18px',
    background: disabled
      ? 'rgba(255,255,255,0.05)'
      : 'linear-gradient(135deg, #00e5ff 0%, #8b5cf6 100%)',
    border: 'none',
    borderRadius: '12px',
    color: disabled ? '#44445a' : '#07070d',
    fontSize: '16px',
    fontWeight: '700',
    fontFamily: 'Syne, sans-serif',
    letterSpacing: '0.5px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.25s ease',
    marginTop: '8px',
  }),
  error: {
    padding: '14px 18px',
    background: 'rgba(244,63,94,0.08)',
    border: '1px solid rgba(244,63,94,0.25)',
    borderRadius: '10px',
    color: '#f43f5e',
    fontSize: '14px',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
  },
  fetchBtn: {
    padding: '14px 20px',
    background: 'rgba(139,92,246,0.1)',
    border: '1px solid rgba(139,92,246,0.25)',
    borderRadius: '10px',
    color: '#8b5cf6',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: 'DM Sans, sans-serif',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    transition: 'all 0.2s ease',
  },
  urlRow: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-end',
  },
};

export default function UploadForm({ onAnalyze, error }) {
  const [cvFile, setCvFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [jobUrl, setJobUrl] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [fetchingUrl, setFetchingUrl] = useState(false);
  const [urlFetched, setUrlFetched] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      setCvFile(file);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => setIsDragging(false), []);

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) setCvFile(file);
  };

  const handleFetchUrl = async () => {
    if (!jobUrl.trim()) return;
    setFetchingUrl(true);
    try {
      const res = await fetch('/api/fetch-job/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: jobUrl }),
      });
      const data = await res.json();
      if (data.success) {
        setJobDescription(data.job_description);
        setUrlFetched(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setFetchingUrl(false);
    }
  };

  const handleSubmit = () => {
    if (!cvFile) return;
    const jd = jobDescription.trim();
    if (!jd && !jobUrl.trim()) return;

    const formData = new FormData();
    formData.append('cv_file', cvFile);
    if (jobUrl.trim() && !urlFetched) {
      formData.append('job_url', jobUrl.trim());
    } else {
      formData.append('job_description', jd);
    }
    onAnalyze(formData);
  };

  const canSubmit = cvFile && (jobDescription.trim() || jobUrl.trim());
  const formatSize = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

  return (
    <div style={s.page}>
      {/* Hero */}
      <div style={s.hero}>
        <div style={s.heroTag}>AI-Supported Analysis</div>
        <h1 style={s.heroTitle}>Decode Your Career<br />Match Score</h1>
        <p style={s.heroSub}>
          Upload your CV and a job description — We will automatically score compatibility,
          extract skills, and suggest concrete improvements.
        </p>
      </div>

      {error && (
        <div style={s.error}>
          <span>⚠</span>
          <span>{error}</span>
        </div>
      )}

      {/* CV Upload */}
      <div style={{ ...s.card, animationDelay: '0.1s', animation: 'fadeInUp 0.6s ease forwards' }}>
        <div style={s.sectionLabel}>
          <div style={s.sectionDot} />
          Upload Resume / CV
        </div>
        <div
          style={s.dropzone(isDragging, !!cvFile)}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !cvFile && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            style={{ display: 'none' }}
            onChange={handleFileInput}
          />
          {cvFile ? (
            <>
              <div style={s.dropIcon}>✅</div>
              <div style={s.fileChip}>
                <span>📄</span>
                <span>{cvFile.name}</span>
                <span style={{ opacity: 0.6 }}>{formatSize(cvFile.size)}</span>
              </div>
              <div style={{ marginTop: '12px' }}>
                <button
                  style={{ ...s.browseBtn, marginTop: '8px' }}
                  onClick={(e) => { e.stopPropagation(); setCvFile(null); fileInputRef.current?.click(); }}
                >
                  Replace file
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={s.dropIcon}>{isDragging ? '📂' : '📄'}</div>
              <div style={s.dropTitle}>{isDragging ? 'Drop it here!' : 'Drag & drop your CV'}</div>
              <div style={s.dropSub}>PDF only · Max 20MB · Multi-page & scanned PDFs supported</div>
              <button style={s.browseBtn} onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                Browse file
              </button>
            </>
          )}
        </div>
      </div>

      {/* Job Description */}
      <div style={{ ...s.card, animationDelay: '0.2s', animation: 'fadeInUp 0.6s ease forwards' }}>
        <div style={s.sectionLabel}>
          <div style={{ ...s.sectionDot, background: '#8b5cf6' }} />
          Job Description
        </div>

        <div style={s.inputGroup}>
          <label style={s.inputLabel}>Job posting URL (optional)</label>
          <div style={s.urlRow}>
            <input
              style={{ ...s.input, flex: 1 }}
              type="url"
              placeholder="https://company.com/jobs/position..."
              value={jobUrl}
              onChange={(e) => { setJobUrl(e.target.value); setUrlFetched(false); }}
            />
            <button
              style={s.fetchBtn}
              onClick={handleFetchUrl}
              disabled={fetchingUrl || !jobUrl.trim()}
            >
              {fetchingUrl ? '...' : urlFetched ? '✓ Fetched' : 'Fetch'}
            </button>
          </div>
        </div>

        <div style={s.orBadge}>— OR PASTE MANUALLY —</div>

        <div style={s.inputGroup}>
          <label style={s.inputLabel}>Job description text</label>
          <textarea
            style={s.textarea}
            placeholder="Paste the full job description here — requirements, responsibilities, qualifications..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
      </div>

      <button style={s.submitBtn(!canSubmit)} onClick={handleSubmit} disabled={!canSubmit}>
        {canSubmit ? '⚡ Analyze CV Match' : 'Upload CV & add job description to continue'}
      </button>
    </div>
  );
}
