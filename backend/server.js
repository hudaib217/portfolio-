const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Portfolio data
const portfolioData = {
  about: {
    name: "John Doe",
    title: "Full Stack Developer",
    bio: "Passionate developer with experience in building web applications using modern technologies. I love creating clean, efficient, and user-friendly solutions.",
    email: "john.doe@example.com",
    location: "New York, USA"
  },
  skills: [
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "MongoDB", level: 75 },
    { name: "Express", level: 80 },
    { name: "CSS/SCSS", level: 85 }
  ],
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce application with user authentication, product management, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com",
      live: "https://example.com"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management tool with real-time updates and team features.",
      technologies: ["React", "Express", "Socket.io", "PostgreSQL"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com",
      live: "https://example.com"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A weather application that displays current conditions and forecasts for multiple locations.",
      technologies: ["React", "OpenWeather API", "Chart.js"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com",
      live: "https://example.com"
    }
  ],
  experience: [
    {
      id: 1,
      company: "Tech Company Inc.",
      position: "Senior Developer",
      duration: "2022 - Present",
      description: "Leading frontend development team and implementing new features."
    },
    {
      id: 2,
      company: "Startup XYZ",
      position: "Full Stack Developer",
      duration: "2020 - 2022",
      description: "Developed and maintained multiple web applications."
    }
  ],
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

// Routes
app.get('/api/about', (req, res) => {
  res.json(portfolioData.about);
});

app.get('/api/skills', (req, res) => {
  res.json(portfolioData.skills);
});

app.get('/api/projects', (req, res) => {
  res.json(portfolioData.projects);
});

app.get('/api/experience', (req, res) => {
  res.json(portfolioData.experience);
});

app.get('/api/social', (req, res) => {
  res.json(portfolioData.social);
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // In a real app, you would save to database or send email
  console.log('Contact form submission:', { name, email, message });

  res.json({ success: true, message: 'Message received! I will get back to you soon.' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
