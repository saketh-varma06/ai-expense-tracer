import React, { useState, useEffect } from 'react';
import { insightsAPI } from '../services/api';
import InsightCard from '../components/InsightCard';

// Insights page component
const Insights = () => {
  const [insights, setInsights] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const data = await insightsAPI.getInsights();
      setInsights(data.insights || []);
      setSummary(data.summary || null);
    } catch (err) {
      setError(err.message || 'Failed to fetch insights');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="page-container"><div className="loading">Generating insights...</div></div>;
  }

  return (
    <div className="insights-page">
      <div className="insights-banner">
        <div className="banner-content">
          <h1>AI-Powered Insights</h1>
          <p>Get intelligent analysis of your spending patterns</p>
        </div>
      </div>

      <div className="insights-container">
        {error && <div className="error-message">{error}</div>}

        {summary && (
          <div className="insights-summary">
            <h2>Summary Statistics</h2>
            <div className="summary-grid">
              <div className="summary-card">
                <h3>Current Month Total</h3>
                <p className="summary-value">₹{summary.currentMonthTotal.toFixed(2)}</p>
              </div>
              <div className="summary-card">
                <h3>Last Month Total</h3>
                <p className="summary-value">₹{summary.lastMonthTotal.toFixed(2)}</p>
              </div>
              <div className="summary-card">
                <h3>Change Percentage</h3>
                <p className={`summary-value ${parseFloat(summary.changePercentage) > 0 ? 'positive' : 'negative'}`}>
                  {summary.changePercentage}%
                </p>
              </div>
              <div className="summary-card">
                <h3>Income Spent</h3>
                <p className="summary-value">{summary.incomePercentage}%</p>
              </div>
            </div>
          </div>
        )}

        <div className="insights-section">
          <h2>Insights & Recommendations</h2>
          <div className="insights-grid">
            {insights.length === 0 ? (
              <div className="empty-state">
                <p>No insights available. Add more expenses to receive personalized insights.</p>
              </div>
            ) : (
              insights.map((insight, index) => (
                <InsightCard key={index} insight={insight} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;

