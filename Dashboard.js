import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { expenseAPI } from '../services/api';
import ChartCard from '../components/ChartCard';

// Dashboard page component
const Dashboard = ({ user }) => {
  const [expenses, setExpenses] = useState([]);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const data = await expenseAPI.getAll();
      setExpenses(data.expenses || []);
      setTotalExpenses(data.total || 0);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  // Prepare category chart data
  const categoryData = {
    labels: [],
    datasets: [{
      label: 'Expenses by Category',
      data: [],
      backgroundColor: [
        '#FF6B6B',
        '#4ECDC4',
        '#FFE66D',
        '#95E1D3',
        '#F38181',
        '#AA96DA',
        '#FCBAD3',
        '#A8E6CF',
      ],
    }],
  };

  const categoryTotals = {};
  expenses.forEach(expense => {
    categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
  });

  categoryData.labels = Object.keys(categoryTotals);
  categoryData.datasets[0].data = Object.values(categoryTotals);

  // Prepare monthly trend data (last 6 months)
  const monthlyData = {
    labels: [],
    datasets: [{
      label: 'Monthly Expenses',
      data: [],
      borderColor: '#4ECDC4',
      backgroundColor: 'rgba(78, 205, 196, 0.1)',
      tension: 0.4,
    }],
  };

  const monthlyTotals = {};
  expenses.forEach(expense => {
    const date = new Date(expense.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyTotals[monthKey] = (monthlyTotals[monthKey] || 0) + expense.amount;
  });

  const sortedMonths = Object.keys(monthlyTotals).sort().slice(-6);
  monthlyData.labels = sortedMonths.map(month => {
    const [year, mon] = month.split('-');
    return new Date(year, parseInt(mon) - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  });
  monthlyData.datasets[0].data = sortedMonths.map(month => monthlyTotals[month]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#E0E0E0',
        },
      },
    },
  };

  const lineChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#E0E0E0',
        },
        grid: {
          color: 'rgba(224, 224, 224, 0.1)',
        },
      },
      x: {
        ticks: {
          color: '#E0E0E0',
        },
        grid: {
          color: 'rgba(224, 224, 224, 0.1)',
        },
      },
    },
  };

  const incomePercentage = user.monthlyIncome > 0 
    ? ((totalExpenses / user.monthlyIncome) * 100).toFixed(1)
    : 0;

  return (
    <div className="dashboard-page">
      <div className="dashboard-banner">
        <div className="banner-content">
          <h1>Expense Dashboard</h1>
          <p>Track your spending and manage your finances</p>
        </div>
      </div>

      <div className="dashboard-container">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <h3>Total Expenses</h3>
              <p className="stat-value">₹{totalExpenses.toFixed(2)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>Total Transactions</h3>
              <p className="stat-value">{expenses.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💵</div>
            <div className="stat-info">
              <h3>Monthly Income</h3>
              <p className="stat-value">₹{user.monthlyIncome?.toFixed(2) || '0.00'}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-info">
              <h3>Income Spent</h3>
              <p className="stat-value">{incomePercentage}%</p>
            </div>
          </div>
        </div>

        <div className="charts-grid">
          {categoryData.labels.length > 0 && (
            <ChartCard
              title="Expenses by Category"
              type="doughnut"
              data={categoryData}
              options={chartOptions}
            />
          )}
          {monthlyData.labels.length > 0 && (
            <ChartCard
              title="Monthly Expense Trend"
              type="line"
              data={monthlyData}
              options={lineChartOptions}
            />
          )}
        </div>

        <div className="dashboard-actions">
          <Link to="/add-expense" className="action-button primary">
            + Add New Expense
          </Link>
          <Link to="/expenses" className="action-button secondary">
            View All Expenses
          </Link>
          <Link to="/insights" className="action-button secondary">
            View AI Insights
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

