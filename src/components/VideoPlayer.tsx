'use client';

import { useState, useEffect, useRef } from 'react';

interface Video {
  id: number;
  title: string;
  artist: string;
  src: string;
  duration: string;
}

const VIDEOS: Video[] = [
  { id: 1, title: "Dejavu", artist: "Olivia Rodrigo", src: "/videos/dejavu.mp4", duration: "3:51" },
  { id: 2, title: "Can't Catch Me Now", artist: "Olivia Rodrigo", src: "/videos/catchme.mp4", duration: "3:36" },
    { id: 3, title: "The Cure", artist: "Olivia Rodrigo", src: "/videos/thecure.mp4", duration: "4:56" },
];

const FILTER_STYLES: Record<string, string> = {
  normal: 'none',
  red: 'sepia(1) saturate(5) hue-rotate(-10deg)',
  blue: 'sepia(1) saturate(8) hue-rotate(180deg)',
  green: 'sepia(1) saturate(6) hue-rotate(80deg)',
  grayscale: 'grayscale(1)',
};

export default function VideoPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [filter, setFilter] = useState('normal');
  const [error, setError] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentVideo = VIDEOS[currentIndex];

  // Configurar eventos do vídeo
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleError = () => {
      console.error('Erro no vídeo:', video.error);
      setError(`Erro: ${video.error?.message || 'Não foi possível carregar o vídeo'}`);
    };

    const handleCanPlay = () => {
      console.log('Vídeo pronto:', currentVideo.title);
      setError('');
    };

    const handleTimeUpdate = () => {
      setProgress(video.currentTime);
    };

    const handleLoadedData = () => {
      setDuration(video.duration);
    };

    const handleEnded = () => {
      // Próximo vídeo
      setCurrentIndex((prev) => (prev + 1) % VIDEOS.length);
    };

    video.addEventListener('error', handleError);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('ended', handleEnded);

    // Força o carregamento
    video.load();

    return () => {
      video.removeEventListener('error', handleError);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('ended', handleEnded);
    };
  }, [currentIndex]);

  // Controle de volume
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((e) => {
          console.error('Erro ao tocar:', e);
          setError('Erro ao tocar: ' + e.message);
        });
    }
  };

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % VIDEOS.length);
    setIsPlaying(false);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev === 0 ? VIDEOS.length - 1 : prev - 1));
    setIsPlaying(false);
  };

  const forward10 = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(videoRef.current.currentTime + 10, duration);
    }
  };

  const backward10 = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(videoRef.current.currentTime - 10, 0);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = percent * duration;
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration ? (progress / duration) * 100 : 0;

  return (
    <div style={{
      maxWidth: '550px',
      margin: '0 auto',
      background: 'rgba(255,255,255,0.95)',
      borderRadius: '28px',
      padding: '20px',
      boxShadow: '0 20px 60px rgba(255,107,157,0.15)',
      border: '1px solid rgba(255,107,157,0.2)',
    }}>
      
      {/* Título */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '22px',
          background: 'linear-gradient(135deg, #FF6B9D, #FF3388)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}>ISA'S VIDEO PLAYER</h1>
        <div style={{
          width: '50px',
          height: '2px',
          background: '#FF6B9D',
          margin: '8px auto 0',
        }} />
      </div>

      {/* Mensagem de erro */}
      {error && (
        <div style={{
          background: '#ffebee',
          color: '#c62828',
          padding: '10px',
          borderRadius: '10px',
          marginBottom: '16px',
          textAlign: 'center',
          fontSize: '12px'
        }}>
          {error}
        </div>
      )}

      {/* Vídeo */}
      <video
        ref={videoRef}
        style={{
          width: '100%',
          borderRadius: '16px',
          marginBottom: '16px',
          background: '#000',
          filter: FILTER_STYLES[filter],
        }}
      >
        <source src={currentVideo.src} type="video/mp4" />
        Seu navegador não suporta vídeo.
      </video>

      {/* Info do vídeo */}
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <div style={{ color: '#FF6B9D', fontSize: '10px', letterSpacing: '2px' }}>NOW PLAYING</div>
        <h2 style={{ color: '#2D1B2E', fontSize: '18px', margin: '4px 0' }}>{currentVideo.title}</h2>
        <p style={{ color: '#FF6B9D', fontSize: '12px' }}>{currentVideo.artist}</p>
      </div>

      {/* Barra de progresso */}
      <div style={{ marginBottom: '16px' }}>
        <div 
          onClick={handleSeek}
          style={{
            height: '4px',
            background: '#FFB8D0',
            borderRadius: '4px',
            cursor: 'pointer',
            position: 'relative',
          }}
        >
          <div style={{
            width: `${progressPercent}%`,
            height: '100%',
            background: '#FF6B9D',
            borderRadius: '4px',
          }} />
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          color: '#FF6B9D',
          fontSize: '10px',
          marginTop: '6px',
        }}>
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Filtros */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '8px',
        marginBottom: '16px',
        flexWrap: 'wrap',
      }}>
        <button onClick={() => setFilter('normal')} style={{
          background: filter === 'normal' ? '#FF6B9D' : 'rgba(255,107,157,0.1)',
          border: 'none',
          padding: '6px 14px',
          borderRadius: '20px',
          color: filter === 'normal' ? 'white' : '#FF6B9D',
          fontSize: '11px',
          cursor: 'pointer',
        }}>Sem Filtro</button>
        
        <button onClick={() => setFilter('red')} style={{
          background: filter === 'red' ? '#FF6B9D' : 'rgba(255,107,157,0.1)',
          border: 'none',
          padding: '6px 14px',
          borderRadius: '20px',
          color: filter === 'red' ? 'white' : '#FF6B9D',
          fontSize: '11px',
          cursor: 'pointer',
        }}>Tom Vermelho</button>
        
        <button onClick={() => setFilter('blue')} style={{
          background: filter === 'blue' ? '#FF6B9D' : 'rgba(255,107,157,0.1)',
          border: 'none',
          padding: '6px 14px',
          borderRadius: '20px',
          color: filter === 'blue' ? 'white' : '#FF6B9D',
          fontSize: '11px',
          cursor: 'pointer',
        }}>Tom Azul</button>
        
        <button onClick={() => setFilter('green')} style={{
          background: filter === 'green' ? '#FF6B9D' : 'rgba(255,107,157,0.1)',
          border: 'none',
          padding: '6px 14px',
          borderRadius: '20px',
          color: filter === 'green' ? 'white' : '#FF6B9D',
          fontSize: '11px',
          cursor: 'pointer',
        }}>Tom Verde</button>
        
        <button onClick={() => setFilter('grayscale')} style={{
          background: filter === 'grayscale' ? '#FF6B9D' : 'rgba(255,107,157,0.1)',
          border: 'none',
          padding: '6px 14px',
          borderRadius: '20px',
          color: filter === 'grayscale' ? 'white' : '#FF6B9D',
          fontSize: '11px',
          cursor: 'pointer',
        }}>Tom Cinza</button>
      </div>

      {/* Controles +/-10 */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '16px',
      }}>
        <button onClick={backward10} style={{
          background: 'rgba(255,107,157,0.1)',
          border: '1px solid #FF6B9D',
          borderRadius: '30px',
          padding: '6px 20px',
          color: '#FF6B9D',
          cursor: 'pointer',
        }}>-10s</button>
        <button onClick={forward10} style={{
          background: 'rgba(255,107,157,0.1)',
          border: '1px solid #FF6B9D',
          borderRadius: '30px',
          padding: '6px 20px',
          color: '#FF6B9D',
          cursor: 'pointer',
        }}>+10s</button>
      </div>

      {/* Botões principais */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '30px',
        marginBottom: '20px',
      }}>
        <button onClick={prevVideo} style={{
          background: 'none',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          color: '#FF6B9D',
        }}>⏮</button>

        <button onClick={togglePlay} style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FF6B9D, #FF3388)',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          color: 'white',
        }}>
          {isPlaying ? '⏸' : '▶'}
        </button>

        <button onClick={nextVideo} style={{
          background: 'none',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          color: '#FF6B9D',
        }}>⏭</button>
      </div>

      {/* Volume */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: '#FF6B9D', fontSize: '12px' }}>🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            style={{ flex: 1 }}
          />
          <span style={{ color: '#FF6B9D', fontSize: '12px' }}>{Math.round(volume * 100)}%</span>
        </div>
      </div>

      {/* Playlist */}
      <div style={{ borderTop: '1px solid rgba(255,107,157,0.2)', paddingTop: '16px' }}>
        <h3 style={{ color: '#FF6B9D', fontSize: '11px', textAlign: 'center', marginBottom: '12px' }}>VIDEOS</h3>
        {VIDEOS.map((video, idx) => (
          <div
            key={video.id}
            onClick={() => {
              setCurrentIndex(idx);
              setIsPlaying(false);
            }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              borderRadius: '12px',
              cursor: 'pointer',
              background: idx === currentIndex ? 'rgba(255,107,157,0.1)' : 'transparent',
              marginBottom: '4px',
            }}
          >
            <div>
              <div style={{ color: idx === currentIndex ? '#FF6B9D' : '#2D1B2E', fontWeight: idx === currentIndex ? 'bold' : 'normal' }}>
                {video.title}
              </div>
              <div style={{ color: '#FFB8D0', fontSize: '11px' }}>{video.artist}</div>
            </div>
            <div style={{ color: '#FF6B9D', fontSize: '11px' }}>{video.duration}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        marginTop: '16px',
        paddingTop: '12px',
        color: '#FFB8D0',
        fontSize: '10px',
        borderTop: '1px solid rgba(255,107,157,0.1)',
      }}>
        isa's video player ✦
      </div>
    </div>
  );
}