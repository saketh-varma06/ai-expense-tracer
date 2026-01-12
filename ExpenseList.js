import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { expenseAPI } from '../services/api';
import ExpenseCard from '../components/ExpenseCard';

// ExpenseList page component
const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingExpense, setEditingExpense] = useState(null);
  const navigate = useNavigate();

  const categories = ['all', 'Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other'];

  useEffect(() => {
    fetchExpenses();
  }, []);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredExpenses(expenses);
    } else {
      setFilteredExpenses(expenses.filter(exp => exp.category === filter));
    }
  }, [filter, expenses]);

  const fetchExpenses = async () => {
    try {
      const data = await expenseAPI.getAll();
      setExpenses(data.expenses || []);
      setFilteredExpenses(data.expenses || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await expenseAPI.delete(id);
        fetchExpenses();
      } catch (err) {
        setError(err.message || 'Failed to delete expense');
      }
    }
  };

  const handleUpdate = async (updatedData) => {
    try {
      await expenseAPI.update(editingExpense._id, updatedData);
      setEditingExpense(null);
      fetchExpenses();
    } catch (err) {
      setError(err.message || 'Failed to update expense');
    }
  };

  if (loading) {
    return <div className="page-container"><div className="loading">Loading expenses...</div></div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>All Expenses</h1>
        <p>View and manage your expense history</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="expense-list-controls">
        <div className="filter-group">
          <label>Filter by Category:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>
        </div>
        <button onClick={() => navigate('/add-expense')} className="button primary">
          + Add New Expense
        </button>
      </div>

      {editingExpense && (
        <EditExpenseModal
          expense={editingExpense}
          onClose={() => setEditingExpense(null)}
          onUpdate={handleUpdate}
        />
      )}

      <div className="expenses-grid">
        {filteredExpenses.length === 0 ? (
          <div className="empty-state">
            <p>No expenses found. <button onClick={() => navigate('/add-expense')} className="link-button">Add your first expense</button></p>
          </div>
        ) : (
          filteredExpenses.map(expense => (
            <ExpenseCard
              key={expense._id}
              expense={expense}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Edit Expense Modal Component
const EditExpenseModal = ({ expense, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
    description: expense.description || '',
    date: new Date(expense.date).toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);

  const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Other'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onUpdate(formData);
    setLoading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Expense</h2>
          <button onClick={onClose} className="close-btn">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="expense-form">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Amount (₹) *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="button primary" disabled={loading}>
              {loading ? 'Updating...' : 'Update Expense'}
            </button>
            <button type="button" className="button secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseList;

