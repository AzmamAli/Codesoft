import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Link } from 'react-router-dom';
import ProjectForm from '../components/ProjectForm';

export default function Projects(){
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);

  async function fetchProjects(){
    const res = await api.get('/projects');
    setProjects(res.data);
  }
  useEffect(()=>{ fetchProjects(); }, []);

  async function handleCreate(project){
    await api.post('/projects', project);
    fetchProjects();
  }

  async function handleDelete(id){
    await api.delete(`/projects/${id}`);
    fetchProjects();
  }

  return (
    <div>
      <h3>Projects</h3>
      <ProjectForm onSubmit={handleCreate} />
      <ul>
        {projects.map(p => (
          <li key={p._id} style={{ marginBottom: 10 }}>
            <Link to={`/projects/${p._id}`}><strong>{p.title}</strong></Link>
            <div>Due: {p.dueDate ? new Date(p.dueDate).toLocaleDateString() : '—'}</div>
            <div style={{ marginTop:6 }}>
              <button onClick={()=>handleDelete(p._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}