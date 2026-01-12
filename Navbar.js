import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Navbar component for navigation
const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          <span className="brand-icon">💰</span>
          AI Expense Tracker
        </Link>
        <div className="navbar-menu">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/expenses" className="nav-link">Expenses</Link>
          <Link to="/add-expense" className="nav-link">Add Expense</Link>
          <Link to="/insights" className="nav-link">Insights</Link>
          {user && (
            <div className="nav-user">
              <span className="user-name">{user.name}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

