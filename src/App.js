import React from 'react';
import Header from './components/Header';
import PatientsPage from './components/PatientsPage';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <PatientsPage />
      </main>
    </div>
  );
}

export default App;
