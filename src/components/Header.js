import React from 'react';

export default function Header(){
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo highlight-title">Jarurat Care</div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#patients">Patients</a>
          <a href="#about">About</a>
        </nav>
      </div>
    </header>
  );
}
