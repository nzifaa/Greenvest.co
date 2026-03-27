import React from 'react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="badge">Green Investment Education</div>
      <h1>Investasi Cerdas,<br />Bumi Lebih Sehat</h1>
      <p>Pelajari cara berinvestasi yang menguntungkan sekaligus ramah lingkungan. Mulai perjalananmu bersama Greenvest.Co</p>
      <div className="hero-buttons">
        <button className="btn-primary" onClick={() => scrollToSection('artikel')}>
          Mulai Belajar
        </button>
        <button className="btn-secondary" onClick={() => scrollToSection('simulasi')}>
          Coba Simulasi
        </button>
      </div>
    </section>
  );
};

export default Hero;