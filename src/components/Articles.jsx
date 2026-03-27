import React from 'react';

const articles = [
  {
    id: 1,
    category: 'Pemula',
    title: 'Apa itu Investasi Hijau? Manfaat, Keunggulan, dan Contohnya',
    excerpt: 'Panduan lengkap untuk pemula: definisi investasi hijau, bedanya dengan investasi konvensional, serta bagaimana prinsip ESG diterapkan dalam portofolio.',
    source: 'DepositoBPR by Komunal',
    link: 'https://depositobpr.id/blog/apa-itu-investasi-hijau',
    readTime: '8 menit'
  },
{
    id: 2,
    category: 'Energi Terbarukan',
    title: 'Memanen Matahari: Peluang dan Tantangan Investasi PLTS Atap',
    excerpt: 'Analisis mendalam mengenai potensi bisnis panel surya di Indonesia, kebijakan pemerintah terkait transisi energi, dan nilai ekonomis bagi investor sektor riil.',
    source: 'Katadata (Green Section)',
    link: 'https://katadata.co.id/green',
    readTime: '8 menit'
  },
{
  id: 3,
  category: 'ESG',
  title: 'Membedah Implementasi ESG dalam Laporan Keberlanjutan Emiten',
  excerpt: 'Panduan mengenai bagaimana investor dapat menilai performa lingkungan, sosial, dan tata kelola sebuah perusahaan publik melalui Sustainability Report.',
  source: 'Bursa Efek Indonesia (IDX)',
  link: 'https://idx.co.id/id/berita/pengumuman',
  readTime: '6 menit'
},
{
  id: 4,
  category: 'Analisis',
  title: 'Mengenal Green Sukuk: Berinvestasi Sambil Memperbaiki Bumi',
  excerpt: 'Laman resmi pemerintah tentang Surat Berharga Syariah Negara (Sukuk) Hijau sebagai instrumen investasi untuk membiayai proyek ramah lingkungan di Indonesia.',
  source: 'Kemenkeu RI (DJPPR)',
  link: 'https://djppr.kemenkeu.go.id',
  readTime: '10 menit'
},
{
  id: 5,
  category: 'Carbon Credit',
  title: 'IDXCarbon: Mekanisme dan Peluang Bisnis di Bursa Karbon Indonesia',
  excerpt: 'Liputan mengenai peluncuran bursa karbon nasional, cara kerja perdagangan kredit karbon, dan potensinya terhadap ekonomi hijau di masa depan.',
  source: 'CNBC Indonesia',
  link: 'https://cnbcindonesia.com',
  readTime: '7 menit'
},
{
  id: 6,
  category: 'Tips',
  title: 'Waspada Greenwashing: Tips Memilih Saham Berkelanjutan yang Asli',
  excerpt: 'Panduan membedakan perusahaan yang benar-benar menerapkan prinsip hijau dengan yang hanya sekadar pencitraan (greenwashing).',
  source: 'Kontan.co.id',
  link: 'https://investasi.kontan.co.id',
  readTime: '5 menit'
}
];

const Articles = () => {
  const openArticle = (link) => {
    if (link !== '#') {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="articles" id="artikel">
      <div className="articles-header">
        <h2>Artikel & Edukasi</h2>
        <p className="subtitle">Kurasi artikel terbaik tentang green investment dari sumber terpercaya</p>
      </div>
      
      <div className="articles-list">
        {articles.map((article) => (
          <article 
            key={article.id} 
            className="article-row"
            onClick={() => openArticle(article.link)}
          >
            <div className="article-number">{article.id}</div>
            <div className="article-content-row">
              <div className="article-main">
                <span className="article-category-tag">{article.category}</span>
                <h3>{article.title}</h3>
                <p className="article-excerpt-row">{article.excerpt}</p>
              </div>
              <div className="article-meta-row">
                <span className="article-source">📰 {article.source}</span>
                <span className="article-dot">•</span>
                <span className="article-readtime">⏱️ {article.readTime}</span>
              </div>
            </div>
            <div className="article-arrow">→</div>
          </article>
        ))}
      </div>
      
      <div className="articles-footer">
        <p className="articles-note">💡 Klik artikel untuk membaca sumber lengkap</p>
      </div>
    </section>
  );
};

export default Articles;