import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError('');
    setSummary('');
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const apiUrl = (window._env_ && window._env_.VITE_API_URL) || import.meta.env.VITE_API_URL || 'http://localhost:8080/api/summarize';
      console.log(apiUrl);
      
      const response = await axios.post(apiUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      // Axios automatically parses the response into the .data property
      setSummary(response.data);
      
    } catch (err) {
      console.error("Error uploading file:", err);
      // Axios attaches backend error responses to err.response
      const backendErrorData = err.response?.data;
      
      setError(
        typeof backendError === "string" && backendError != ""
          ? backendError 
          : "Failed to generate summary. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="display-5 fw-bold text-primary">Paper Summarizer</h1>
            <p className="text-muted">Upload a research paper in PDF format to get an AI-generated summary.</p>
          </div>

          {/* Upload Card */}
          <div className="card shadow-sm mb-4">
            <div className="card-body p-4">
              <form onSubmit={handleUpload}>
                <div className="mb-3">
                  <label htmlFor="formFile" className="form-label fw-semibold">
                    Select PDF Document
                  </label>
                  <input 
                    className="form-control" 
                    type="file" 
                    id="formFile" 
                    accept="application/pdf" 
                    onChange={(e) => setFile(e.target.files[0])} 
                    required
                  />
                </div>
                
                <div className="d-grid">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg" 
                    disabled={loading || !file}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Summarizing...
                      </>
                    ) : (
                      'Upload & Summarize'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {/* Summary Output Card */}
          {summary && (
            <div className="card shadow-sm border-success">
              <div className="card-header bg-success text-white fw-bold">
                AI Summary
              </div>
              <div className="card-body bg-light">
                <p className="card-text" style={{ whiteSpace: 'pre-wrap' }}>
                  {summary}
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;