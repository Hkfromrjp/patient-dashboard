import React from 'react';

export default function PatientCard({ patient, onView }){
  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">{patient.name}</h3>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Contact:</strong> {patient.contact}</p>
        <div className="card-actions">
          <button onClick={onView} className="btn">View Details</button>
        </div>
      </div>
    </div>
  );
}
