'use client';

import { useRef, useState, useEffect } from 'react';

export default function TesteVideoPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  // Use seu vídeo local
  const videoUrl = "/videos/dejavu.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleError = () => {
      console.error('Erro no vídeo:', video.error);
      setError(`Erro: ${video.error?.message || 'Não foi possível carregar'}`);
    };

    const handleCanPlay = () => {
      console.log('Vídeo pronto para tocar');
      setError('');
    };

    video.addEventListener('error', handleError);
    video.addEventListener('canplay', handleCanPlay);

    return () => {
      video.removeEventListener('error', handleError);
      video.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch((e) => {
        console.error('Erro ao tocar:', e);
        setError('Erro ao tocar: ' + e.message);
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1a0a2e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '20px',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>TESTE VÍDEO LOCAL</h2>
        
        {error && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '10px',
            borderRadius: '10px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}
        
        <video
          ref={videoRef}
          style={{
            width: '100%',
            borderRadius: '10px',
            marginBottom: '20px',
            background: '#000',
            minHeight: '200px'
          }}
          controls={false}
        >
          <source src={videoUrl} type="video/mp4" />
          Seu navegador não suporta vídeo.
        </video>
        
        <button
          onClick={togglePlay}
          style={{
            width: '100%',
            padding: '10px',
            background: '#FF6B9D',
            border: 'none',
            borderRadius: '10px',
            color: 'white',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          {isPlaying ? 'PAUSAR' : 'PLAY'}
        </button>
        
        <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '12px', color: '#666' }}>
          Vídeo: {videoUrl}
        </p>
      </div>
    </div>
  );
}