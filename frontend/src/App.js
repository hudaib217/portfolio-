import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [data, setData] = useState({
    about: null,
    skills: [],
    projects: [],
    experience: [],
    social: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [aboutRes, skillsRes, projectsRes, experienceRes, socialRes] = await Promise.all([
          fetch(`${API_URL}/about`),
          fetch(`${API_URL}/skills`),
          fetch(`${API_URL}/projects`),
          fetch(`${API_URL}/experience`),
          fetch(`${API_URL}/social`)
        ]);

        const about = await aboutRes.json();
        const skills = await skillsRes.json();
        const projects = await projectsRes.json();
        const experience = await experienceRes.json();
        const social = await socialRes.json();

        setData({ about, skills, projects, experience, social });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <main>
        <Hero about={data.about} social={data.social} />
        <About about={data.about} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <Experience experience={data.experience} />
        <Contact />
      </main>
      <Footer social={data.social} />
    </div>
  );
}

export default App;
