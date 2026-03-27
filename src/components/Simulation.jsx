import React, { useState } from 'react';

const Simulation = () => {
  const [years, setYears] = useState(5);
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Green Bonds');
  const [result, setResult] = useState(null);

  // Data return berdasarkan jenis investasi (perkiraan tahunan)
  const returns = {
    'Green Bonds': 0.06,      // 6% per tahun
    'Saham Energi Surya': 0.12,  // 12% per tahun
    'Reksa Dana ESG': 0.08    // 8% per tahun
  };

  const calculateInvestment = () => {
    const initialAmount = parseFloat(amount) || 1000000;
    const annualReturn = returns[type];
    const totalYears = parseInt(years);
    
    // Rumus bunga majemuk: A = P * (1 + r)^t
    const finalAmount = initialAmount * Math.pow((1 + annualReturn), totalYears);
    const totalProfit = finalAmount - initialAmount;
    
    setResult({
      initial: initialAmount,
      final: Math.round(finalAmount),
      profit: Math.round(totalProfit),
      returnRate: (annualReturn * 100),
      years: totalYears
    });
  };

  // Format rupiah
  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  return (
    <section className="simulation" id="simulasi">
      <h2>Simulasi Investasi Hijau</h2>
      <p className="subtitle">Hitung potensi keuntungan investasimu</p>
      
      <div className="sim-card">
        <div className="form-group">
          <label>Jenis Investasi</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Green Bonds</option>
            <option>Saham Energi Surya</option>
            <option>Reksa Dana ESG</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Modal Awal (Rp)</label>
          <input 
            type="number" 
            placeholder="1.000.000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        
        <div className="form-group">
          <label>Jangka Waktu: {years} tahun</label>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={years}
            onChange={(e) => setYears(e.target.value)}
          />
        </div>
        
        <button className="btn-calculate" onClick={calculateInvestment}>
          Hitung Sekarang ↗
        </button>

        {/* HASIL PERHITUNGAN */}
        {result && (
          <div className="result-box">
            <h3>📊 Hasil Simulasi</h3>
            <div className="result-grid">
              <div className="result-item">
                <span className="label">Modal Awal</span>
                <span className="value">{formatRupiah(result.initial)}</span>
              </div>
              <div className="result-item">
                <span className="label">Jangka Waktu</span>
                <span className="value">{result.years} tahun</span>
              </div>
              <div className="result-item">
                <span className="label">Return/Tahun</span>
                <span className="value">{result.returnRate}%</span>
              </div>
              <div className="result-item highlight">
                <span className="label">Total Keuntungan</span>
                <span className="value profit">+{formatRupiah(result.profit)}</span>
              </div>
              <div className="result-item total">
                <span className="label">Total Dana</span>
                <span className="value">{formatRupiah(result.final)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Simulation;