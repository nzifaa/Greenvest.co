import React from 'react';

const videos = [
  {
    title: 'Pengenalan Green Investment',
    author: 'Dr. Adi Santoso',
    duration: '24 menit',
    color: '#0F6E56'
  },
  {
    title: 'Cara Beli Green Bonds',
    author: 'Rina Kusuma',
    duration: '18 menit',
    color: '#185FA5'
  },
  {
    title: 'Reksa Dana ESG untuk Pemula',
    author: 'Budi Hartono',
    duration: '31 menit',
    color: '#085041'
  }
];

const VideoSection = () => {
  return (
    <section className="videos" id="video">
      <h2>Video Pemateri</h2>
      <p className="subtitle">Belajar langsung dari para ahli green investment</p>
      <div className="videos-grid">
        {videos.map((video, idx) => (
          <div key={idx} className="video-card">
            <div className="video-thumb" style={{ background: video.color }}>
              <div className="play-btn">▶</div>
            </div>
            <div className="video-info">
              <h3>{video.title}</h3>
              <p>{video.author} · {video.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VideoSection;