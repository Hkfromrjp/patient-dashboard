import React, { useState } from 'react';

export default function AddPatientForm({ onAdd }){
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');

  function handleSubmit(e){
    e.preventDefault();
    if(!name.trim()) return;
    const newPatient = {
      name: name.trim(),
      age: age ? Number(age) : Math.floor(Math.random()*50)+20,
      contact: contact || 'N/A',
      email: '',
      address: '',
      company: ''
    };
    onAdd(newPatient);
    setName(''); setAge(''); setContact('');
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h4>Add New Patient</h4>
      <div className="form-row">
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Age" value={age} onChange={e=>setAge(e.target.value)} />
        <input placeholder="Contact" value={contact} onChange={e=>setContact(e.target.value)} />
        <button className="btn" type="submit">Add Patient</button>
      </div>
    </form>
  );
}
