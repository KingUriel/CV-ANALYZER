import React, { useState } from 'react';
import Header from './components/Header';
import UploadForm from './components/UploadForm';
import ResultsDashboard from './components/ResultsDashboard';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingStage, setLoadingStage] = useState('');

  const handleAnalysis = async (formData) => {
    setLoading(true);
    setError(null);
    setResults(null);

    const stages = [
      { msg: 'Uploading your CV...', duration: 800 },
      { msg: 'Extracting text from PDF...', duration: 1200 },
      { msg: 'Running AI analysis...', duration: 2000 },
      { msg: 'Scoring job match...', duration: 1500 },
      { msg: 'Generating insights...', duration: 1000 },
    ];

    let stageIndex = 0;
    const cycleStage = () => {
      if (stageIndex < stages.length) {
        setLoadingStage(stages[stageIndex].msg);
        stageIndex++;
        setTimeout(cycleStage, stages[stageIndex - 1]?.duration || 1000);
      }
    };
    cycleStage();

    try {
      const response = await fetch('/api/analyze/', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed. Please try again.');
      }

      setResults(data);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
      setLoadingStage('');
    }
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '0 0 60px 0' }}>
        {loading && <LoadingScreen stage={loadingStage} />}
        {!loading && !results && (
          <UploadForm onAnalyze={handleAnalysis} error={error} />
        )}
        {!loading && results && (
          <ResultsDashboard results={results} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}

export default App;
