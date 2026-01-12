import React from 'react';

// ExpenseCard component to display individual expense
const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const categoryColors = {
    Food: '#FF6B6B',
    Travel: '#4ECDC4',
    Shopping: '#FFE66D',
    Bills: '#95E1D3',
    Entertainment: '#F38181',
    Healthcare: '#AA96DA',
    Education: '#FCBAD3',
    Other: '#A8E6CF',
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="expense-card">
      <div className="expense-card-header">
        <div className="expense-category-badge" style={{ backgroundColor: categoryColors[expense.category] || '#A8E6CF' }}>
          {expense.category}
        </div>
        <div className="expense-actions">
          <button onClick={() => onEdit(expense)} className="action-btn edit-btn">Edit</button>
          <button onClick={() => onDelete(expense._id)} className="action-btn delete-btn">Delete</button>
        </div>
      </div>
      <div className="expense-card-body">
        <h3 className="expense-title">{expense.title}</h3>
        {expense.description && (
          <p className="expense-description">{expense.description}</p>
        )}
        <div className="expense-footer">
          <span className="expense-amount">₹{expense.amount.toFixed(2)}</span>
          <span className="expense-date">{formatDate(expense.date)}</span>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCard;

