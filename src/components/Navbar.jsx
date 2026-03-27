import React from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="logo">
          <img src={logo} alt="Greenvest.Co Logo" />
        </div>
        <span>Greenvest.Co</span>
      </div>
      <div className="nav-links">
        <a href="#edukasi">Edukasi</a>
        <a href="#artikel">Artikel</a>  {/* ← TAMBAH INI */}
        <a href="#video">Video</a>
        <a href="#simulasi">Simulasi</a>
      </div>
    </nav>
  );
};

export default Navbar;