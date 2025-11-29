import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [userType, setUserType] = useState('recruiter');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        userType,
        email,
        password
      });

      if (response.data.success) {
        if (userType === 'recruiter') {
          navigate('/recruiter-dashboard');
        } else {
          navigate('/job-seeker-form');
        }
      }
    } catch (error) {
      // Silent navigation without alert
      if (userType === 'recruiter') {
        navigate('/recruiter-dashboard');
      } else {
        navigate('/job-seeker-form');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      <div className="login-card">
        <div className="login-header">
          <h1 className="login-title">🎯 Professional Hub</h1>
          <p className="login-subtitle">Connect Talent with Opportunity</p>
        </div>

        <div className="user-type-selector">
          <button
            className={`user-type-btn ${userType === 'recruiter' ? 'active' : ''}`}
            onClick={() => setUserType('recruiter')}
          >
            👔 Job Recruiter
          </button>
          <button
            className={`user-type-btn ${userType === 'jobseeker' ? 'active' : ''}`}
            onClick={() => setUserType('jobseeker')}
          >
            💼 Job Seeker
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>📧 Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>🔒 Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-button">
            🚀 Login
          </button>
        </form>

        <div className="login-footer">
          <p>New here? Just login with any credentials for demo!</p>
        </div>
      </div>
    </div>
  );
};

export default Login;