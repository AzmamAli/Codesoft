import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';

function TaskItem({ task, onUpdate, onDelete }){
  return (
    <div style={{ border:'1px solid #ddd', padding: 8, marginBottom: 8 }}>
      <div><strong>{task.title}</strong> — {task.status}</div>
      <div>Assignee: {task.assignee || '—'}</div>
      <div>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</div>
      <div style={{ marginTop:6 }}>
        <select value={task.status} onChange={e => onUpdate(task._id, { status: e.target.value })}>
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={()=>onDelete(task._id)} style={{ marginLeft: 8 }}>Delete</button>
      </div>
    </div>
  );
}

export default function ProjectDetails(){
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');

  async function load(){
    const res = await api.get(`/projects/${id}`);
    setProject(res.data.project);
    setTasks(res.data.tasks);
  }

  useEffect(()=>{ load(); }, [id]);

  async function addTask(e){
    e.preventDefault();
    if (!taskTitle) return;
    await api.post('/tasks', { project: id, title: taskTitle });
    setTaskTitle('');
    load();
  }

  async function updateTask(taskId, patch){
    await api.put(`/tasks/${taskId}`, patch);
    load();
  }

  async function deleteTask(taskId){
    await api.delete(`/tasks/${taskId}`);
    load();
  }

  if (!project) return <div>Loading...</div>;

  const progress = tasks.length === 0 ? 0 : Math.round((tasks.filter(t=>t.status==='done').length / tasks.length) * 100);

  return (
    <div>
      <h3>{project.title}</h3>
      <div>{project.description}</div>
      <div>Due: {project.dueDate ? new Date(project.dueDate).toLocaleDateString() : '—'}</div>
      <div style={{ margin:'12px 0' }}>
        <strong>Progress:</strong> {progress}%
        <div style={{ background:'#eee', height:10, width:300 }}>
          <div style={{ background:'#4caf50', height:10, width:`${progress}%` }} />
        </div>
      </div>

      <form onSubmit={addTask}>
        <input placeholder="Task title" value={taskTitle} onChange={e=>setTaskTitle(e.target.value)} />
        <button type="submit">Add Task</button>
      </form>

      <h4>Tasks</h4>
      {tasks.map(t => (
        <TaskItem key={t._id} task={t} onUpdate={updateTask} onDelete={deleteTask} />
      ))}
    </div>
  );
}