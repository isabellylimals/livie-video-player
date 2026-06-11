'use client';

interface Video {
  id: number;
  title: string;
  artist: string;
  src: string;
  duration: string;
}

interface PlaylistProps {
  videos: Video[];
  currentVideoIndex: number;
  isPlaying: boolean;
  onSelectVideo: (index: number) => void;
}

export default function Playlist({ 
  videos, 
  currentVideoIndex, 
  isPlaying, 
  onSelectVideo 
}: PlaylistProps) {
  return (
    <div className="playlist-section" style={{
      marginTop: '20px',
      paddingTop: '16px',
      borderTop: '1px solid rgba(255, 107, 157, 0.15)',
    }}>
      <h3 style={{
        color: '#FF6B9D',
        fontSize: '10px',
        letterSpacing: '2px',
        marginBottom: '12px',
        textAlign: 'center',
      }}>VIDEOS</h3>
      
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        maxHeight: '150px',
        overflowY: 'auto',
      }}>
        {videos.map((video, index) => (
          <div
            key={video.id}
            onClick={() => onSelectVideo(index)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 10px',
              borderRadius: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              background: index === currentVideoIndex ? 'rgba(255, 107, 157, 0.12)' : 'rgba(255, 107, 157, 0.03)',
              borderLeft: index === currentVideoIndex ? '2px solid #FF6B9D' : 'none',
            }}
          >
            <div style={{ width: '20px', textAlign: 'center' }}>
              {index === currentVideoIndex && isPlaying && (
                <div style={{
                  width: '6px',
                  height: '6px',
                  background: '#FF6B9D',
                  borderRadius: '50%',
                  margin: '0 auto',
                  animation: 'pulseLight 1s ease-in-out infinite',
                }} />
              )}
              {index === currentVideoIndex && !isPlaying && (
                <div style={{
                  width: '6px',
                  height: '6px',
                  background: '#FFB8D0',
                  borderRadius: '50%',
                  margin: '0 auto',
                }} />
              )}
              {index !== currentVideoIndex && (
                <span style={{ color: '#FFB8D0', fontSize: '12px' }}>♪</span>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                color: index === currentVideoIndex ? '#FF6B9D' : '#2D1B2E',
                fontSize: '12px',
                fontWeight: index === currentVideoIndex ? '600' : '500',
              }}>
                {video.title}
              </div>
              <div style={{ color: '#FFB8D0', fontSize: '9px' }}>{video.artist}</div>
            </div>
            <div style={{ color: '#FFB8D0', fontSize: '9px', fontFamily: 'monospace' }}>
              {video.duration}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes pulseLight {
          0%, 100% { opacity: 0.4; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}