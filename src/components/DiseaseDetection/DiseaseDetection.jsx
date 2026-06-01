import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { simulateDetection } from '../../data/diseaseData';
import './DiseaseDetection.css';

export default function DiseaseDetection() {
  const { diseaseHistory, addDiseaseRecord } = useApp();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null); // Clear previous output
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setAnalyzing(true);
    try {
      const diagnosis = await simulateDetection(selectedFile);
      setResult(diagnosis);
      addDiseaseRecord(diagnosis);
    } catch (err) {
      console.error('Simulation error:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const resetScanner = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
  };

  return (
    <div className="disease-container animate-fade-in" id="disease-detection-page">
      <header className="page-header">
        <h1>Plant Disease Diagnostic AI</h1>
        <p>Upload a clear photo of plant leaves to identify infections and receive treatment advice.</p>
      </header>

      <div className="disease-layout">
        {/* Scanner card */}
        <div className="card scanner-card">
          <h2>Leaf Scanner</h2>

          {!previewUrl ? (
            <div
              className="dropzone"
              id="image-dropzone"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
            >
              <div className="dropzone-content">
                <span className="upload-icon">📷</span>
                <p className="dropzone-text">Drag & drop plant leaf image here</p>
                <span className="dropzone-or">or</span>
                <button type="button" className="btn btn-secondary btn-sm">Browse Files</button>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden-file-input"
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
          ) : (
            <div className="preview-container">
              <img src={previewUrl} alt="Leaf upload preview" className="leaf-preview" />
              
              {!analyzing && !result && (
                <div className="preview-controls">
                  <button className="btn btn-primary" id="start-analysis-btn" onClick={handleAnalyze}>
                    🔬 Analyze Leaf
                  </button>
                  <button className="btn btn-secondary" onClick={resetScanner}>
                    Cancel
                  </button>
                </div>
              )}

              {analyzing && (
                <div className="analyzing-progress-overlay">
                  <div className="spinner-ring" />
                  <span className="progress-text">Diagnosing visual symptoms...</span>
                </div>
              )}

              {result && (
                <div className="preview-controls">
                  <button className="btn btn-secondary" onClick={resetScanner}>
                    Scan New Leaf
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Diagnosis Output Panel */}
        <div className="diagnosis-panel">
          {result ? (
            <div className="card result-card animate-fade-in" id="analysis-result-panel">
              <div className="result-header-block">
                <div className="result-title-row">
                  <span className="result-crop-icon">{result.disease.icon}</span>
                  <div>
                    <h3 className="result-plant">{result.disease.plant}</h3>
                    <h2 className="result-disease">{result.disease.disease}</h2>
                  </div>
                </div>
                <div className="confidence-badge">
                  <span className="conf-val">{result.confidence}%</span>
                  <span className="conf-label">Confidence</span>
                </div>
              </div>

              {result.disease.severity !== 'none' && (
                <div className="severity-banner-row">
                  <span className={`badge badge-${result.disease.severity === 'high' ? 'red' : 'amber'}`}>
                    {result.disease.severity.toUpperCase()} SEVERITY
                  </span>
                </div>
              )}

              <div className="result-section">
                <h4>Symptoms</h4>
                <p>{result.disease.symptoms}</p>
              </div>

              {result.disease.cause !== 'N/A' && (
                <div className="result-section">
                  <h4>Pathogen / Cause</h4>
                  <p>{result.disease.cause}</p>
                </div>
              )}

              <div className="result-section">
                <h4>Treatment Protocol</h4>
                <ol className="treatment-list">
                  {result.disease.treatment.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="result-section">
                <h4>Preventive Practices</h4>
                <p>{result.disease.prevention}</p>
              </div>
            </div>
          ) : (
            <div className="card empty-diagnosis">
              <span className="empty-diagnostic-icon">🔬</span>
              <h3>Awaiting Leaf Scan</h3>
              <p>Upload a leaf picture. Our CNN classification model will diagnose health metrics and suggest solutions.</p>
            </div>
          )}
        </div>
      </div>

      {/* History Log Section */}
      <section className="card history-log-card mt-lg" id="scan-history-section">
        <h2 className="panel-title mb-md">Diagnostic History</h2>
        {diseaseHistory.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">📋</span>
            <p>No leaf scans completed yet. Completed scans will show here.</p>
          </div>
        ) : (
          <div className="history-table-wrapper" aria-label="Farm Diagnostic Log">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Plant Species</th>
                  <th>Detected Condition</th>
                  <th>Confidence</th>
                  <th>Severity</th>
                </tr>
              </thead>
              <tbody>
                {diseaseHistory.map((item) => (
                  <tr key={item.id}>
                    <td>{new Date(item.date).toLocaleDateString()}</td>
                    <td>{item.disease.plant}</td>
                    <td>{item.disease.disease}</td>
                    <td className="monospace">{item.confidence}%</td>
                    <td>
                      <span className={`badge badge-${item.disease.severity === 'high' ? 'red' : item.disease.severity === 'medium' ? 'amber' : 'green'}`}>
                        {item.disease.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
