import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import RecruiterDashboard from './components/RecruiterDashboard';
import JobSeekerForm from './components/JobSeekerForm';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route path="/job-seeker-form" element={<JobSeekerForm />} />
      </Routes>
    </Router>
  );
}

export default App;