import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './RecruiterDashboard.css';

const RecruiterDashboard = () => {
  const [professionals, setProfessionals] = useState([]);
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [recruited, setRecruited] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfessionals();
  }, []);

  const fetchProfessionals = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/professionals');
      setProfessionals(response.data);
    } catch (error) {
      // Demo data if backend is not available
      setProfessionals([
        {
          id: 1,
          name: 'Sarah Johnson',
          role: 'Full Stack Developer',
          experience: '5 years',
          skills: 'React, Node.js, MongoDB',
          location: 'San Francisco, CA',
          image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
        },
        {
          id: 2,
          name: 'Michael Chen',
          role: 'UI/UX Designer',
          experience: '4 years',
          skills: 'Figma, Adobe XD, Prototyping',
          location: 'New York, NY',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
        },
        {
          id: 3,
          name: 'Emily Rodriguez',
          role: 'Data Scientist',
          experience: '6 years',
          skills: 'Python, ML, TensorFlow',
          location: 'Seattle, WA',
          image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop'
        },
        {
          id: 4,
          name: 'David Kim',
          role: 'DevOps Engineer',
          experience: '5 years',
          skills: 'AWS, Docker, Kubernetes',
          location: 'Austin, TX',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
        },
        {
          id: 5,
          name: 'Lisa Anderson',
          role: 'Product Manager',
          experience: '7 years',
          skills: 'Agile, Strategy, Leadership',
          location: 'Boston, MA',
          image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop'
        },
        {
          id: 6,
          name: 'James Wilson',
          role: 'Mobile Developer',
          experience: '4 years',
          skills: 'React Native, Swift, Kotlin',
          location: 'Chicago, IL',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleRecruit = async (professional) => {
    setSelectedProfessional(professional);
    setRecruited(false);
    
    try {
      await axios.post('http://localhost:5000/api/recruit', {
        professionalId: professional.id
      });
    } catch (error) {
      console.log('Recruitment request sent (demo mode)');
    }
    
    setTimeout(() => {
      setRecruited(true);
    }, 500);
  };

  if (loading) {
    return <div className="loading">Loading professionals...</div>;
  }

  if (recruited && selectedProfessional) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h1>Successfully Recruited!</h1>
          <p>{selectedProfessional.name} has been added to your team.</p>
          <button onClick={() => { setRecruited(false); setSelectedProfessional(null); }}>
            View More Professionals
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>👔 Recruiter Dashboard</h1>
        <p>Find the perfect professional for your team</p>
      </div>

      <div className="professionals-grid">
        {professionals.map((professional) => (
          <div key={professional.id} className="professional-card">
            <div className="professional-image-container">
              <img src={professional.image} alt={professional.name} className="professional-image" />
              <div className="image-overlay"></div>
            </div>
            <div className="professional-info">
              <h2>{professional.name}</h2>
              <p className="professional-role">{professional.role}</p>
              <p className="professional-experience">💼 {professional.experience}</p>
              <p className="professional-skills">🛠️ {professional.skills}</p>
              <p className="professional-location">📍 {professional.location}</p>
              <button
                className="recruit-button"
                onClick={() => handleRecruit(professional)}
              >
                🎯 Recruit Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecruiterDashboard;