import React from 'react';

const cards = [
  {
    icon: '♻️',
    title: 'Investasi Berkelanjutan',
    desc: 'Investasi yang mempertimbangkan dampak lingkungan jangka panjang',
    color: 'green'
  },
  {
    icon: '🌊',
    title: 'Energi Terbarukan',
    desc: 'Obligasi hijau, saham energi surya dan angin',
    color: 'blue'
  },
  {
    icon: '🌳',
    title: 'Carbon Credit',
    desc: 'Perdagangan kredit karbon sebagai instrumen investasi',
    color: 'green'
  }
];

const WhatIsGreen = () => {
  return (
    <section className="what-is" id="edukasi">
      <h2>Apa itu Green Investment?</h2>
      <div className="cards-grid">
        {cards.map((card, idx) => (
          <div key={idx} className={`card ${card.color}`}>
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatIsGreen;