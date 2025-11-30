const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;
const port = process.env.PORT || 5000;
app.listen(port, () => console.log('Server running on', port));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// In-memory storage (replace with database in production)
let professionals = [];
let jobSeekers = [];

// Login endpoint
app.post('/api/login', (req, res) => {
  const { userType, email, password } = req.body;
  
  // Simple authentication (demo mode)
  res.json({
    success: true,
    message: 'Login successful',
    userType: userType
  });
});

// Get professionals endpoint
app.get('/api/professionals', (req, res) => {
  // Combine job seekers data with demo data
  const demoProfessionals = [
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
    }
  ];
  
  res.json([...demoProfessionals, ...jobSeekers]);
});

// Submit job seeker profile
app.post('/api/job-seekers', upload.single('image'), (req, res) => {
  const profileData = {
    id: Date.now(),
    ...req.body,
    image: req.file ? `/uploads/${req.file.filename}` : 'https://via.placeholder.com/400',
    createdAt: new Date().toISOString()
  };
  
  jobSeekers.push(profileData);
  professionals.push(profileData);
  
  res.json({
    success: true,
    message: 'Profile created successfully',
    data: profileData
  });
});

// Recruit endpoint
app.post('/api/recruit', (req, res) => {
  const { professionalId } = req.body;
  
  res.json({
    success: true,
    message: 'Professional recruited successfully',
    professionalId: professionalId
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});