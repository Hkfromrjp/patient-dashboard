import React, { useEffect, useState, useMemo } from 'react';
import PatientCard from './PatientCard';
import PatientModal from './PatientModal';
import AddPatientForm from './AddPatientForm';

function randomAge() {
  return Math.floor(Math.random() * 60) + 18; // 18-77
}

export default function PatientsPage(){
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

 useEffect(() => {
  const myPatients = [
    { id: 1, name: "Kunuku Harikrishna", age: 22, contact: "6301142338", email: "7864harikrishna@gmail.com", address: "Srikakulam", company: "Jarurat Care" },
    { id: 2, name: "Jarugulla Harish", age: 21, contact: "7036216306", email: "jarugullaharish198@gmail.com", address: "Srikakulam", company: "Jarurat Care" },
    { id: 3, name: "Priyanka", age: 25, contact: "8765432109", email: "priyanka123@gmail.com.com", address: "Visakhapatnam", company: "Jarurat Care" },
    { id: 4, name: "Lakshmi Devi", age: 38, contact: "9012345678", email: "lakshmi.d@example.com", address: "Srikakulam", company: "Jarurat Care" },
    { id: 5, name: "Venkatesh Rao", age: 50, contact: "9345678901", email: "venkatesh.r@example.com", address: "Kakinada", company: "Jarurat Care" },
  ];

  setPatients(myPatients);
  setLoading(false);
}, []);


  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if(!q) return patients;
    return patients.filter(p => p.name.toLowerCase().includes(q));
  }, [patients, query]);

  function openDetails(patient){
    setSelected(patient);
    setShowModal(true);
  }

  function closeModal(){
    setShowModal(false);
    setSelected(null);
  }

  function addPatient(newPatient){
    // assign a temporary unique id
    const id = (patients.length ? Math.max(...patients.map(p=>p.id)) + 1 : 1);
    setPatients(prev => [{ ...newPatient, id }, ...prev]);
  }

  return (
    <section id="patients" className="patients-page">
      <div className="page-header">
        <h2>Patient Records</h2>
        <div className="controls">
          <input
            placeholder="Search by name..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="search"
          />
        </div>
      </div>

      <AddPatientForm onAdd={addPatient} />

      {loading && <div className="info">Loading patients...</div>}
      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="info">No patients found.</div>
      )}

      <div className="grid">
        {filtered.map(p => (
          <PatientCard key={p.id} patient={p} onView={() => openDetails(p)} />
        ))}
      </div>

      {showModal && selected && (
        <PatientModal patient={selected} onClose={closeModal} />
      )}
    </section>
  );
}
