import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout, getCurrentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // TODO: Fetch current user data on component mount
    // getCurrentUser();
  }, []);

  const handleLogout = async () => {
    try {
      // TODO: Call logout function from auth context
      // await logout();
      // navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
      <div>
        <h2>Welcome!</h2>
        {/* TODO: Display user information */}
        {/* {user && (
          <div>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default Dashboard;

