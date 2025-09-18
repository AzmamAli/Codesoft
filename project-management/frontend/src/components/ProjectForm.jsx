import React, { useState } from 'react';

export default function ProjectForm({ onSubmit }){
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [dueDate, setDueDate] = useState('');

  async function submit(e){
    e.preventDefault();
    if (!title) return alert('Title required');
    await onSubmit({ title, description: desc, dueDate: dueDate ? new Date(dueDate) : null });
    setTitle(''); setDesc(''); setDueDate('');
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <input placeholder="Project title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      <button type="submit">Create</button>
      <div><small>{desc}</small></div>
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
    </form>
  );
}