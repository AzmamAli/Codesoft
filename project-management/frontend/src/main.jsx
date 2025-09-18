import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import './styles.css';

function App(){
  return (
    <BrowserRouter>
      <div style={{ maxWidth: 1000, margin: '20px auto', padding: 10 }}>
        <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <h2>Project Manager</h2>
          <nav>
            <Link to="/">Projects</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);