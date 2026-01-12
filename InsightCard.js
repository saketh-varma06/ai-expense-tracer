import React from 'react';

// InsightCard component to display AI-generated insights
const InsightCard = ({ insight }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'success':
        return '✅';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
      default:
        return 'priority-low';
    }
  };

  return (
    <div className={`insight-card ${getPriorityClass(insight.priority)}`}>
      <div className="insight-header">
        <span className="insight-icon">{getIcon(insight.type)}</span>
        <h4 className="insight-title">{insight.title}</h4>
      </div>
      <p className="insight-message">{insight.message}</p>
    </div>
  );
};

export default InsightCard;

