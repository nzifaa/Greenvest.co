import React from 'react';

const investments = [
  {
    icon: '⚡',
    title: 'Green Bonds (Obligasi Hijau)',
    desc: 'Surat utang untuk proyek energi terbarukan',
    risk: 'Low Risk',
    color: 'green'
  },
  {
    icon: '☀️',
    title: 'Saham Energi Surya',
    desc: 'Saham perusahaan panel surya & EBT',
    risk: 'Med Risk',
    color: 'blue'
  },
  {
    icon: '🌿',
    title: 'Reksa Dana ESG',
    desc: 'Portofolio perusahaan dengan skor ESG tinggi',
    risk: 'Low Risk',
    color: 'green'
  }
];

const InvestmentTypes = () => {
  return (
    <section className="investments">
      <h2>Contoh Investasi Ramah Lingkungan</h2>
      <p className="subtitle">Pilihan instrumen yang bisa kamu mulai sekarang</p>
      <div className="investment-list">
        {investments.map((inv, idx) => (
          <div key={idx} className="investment-item">
            <div className={`inv-icon ${inv.color}`}>{inv.icon}</div>
            <div className="inv-content">
              <h3>{inv.title}</h3>
              <p>{inv.desc}</p>
            </div>
            <span className={`risk-badge ${inv.color}`}>{inv.risk}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InvestmentTypes;