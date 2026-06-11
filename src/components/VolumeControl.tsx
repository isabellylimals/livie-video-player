'use client';

interface VolumeControlProps {
  volume: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleMute?: () => void;
  isMuted?: boolean;
}

export default function VolumeControl({ 
  volume, 
  onChange, 
  onToggleMute, 
  isMuted 
}: VolumeControlProps) {
  return (
    <div className="volume-container" style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(8px)',
      padding: '8px 16px',
      borderRadius: '40px',
    }}>
      {onToggleMute && (
        <button onClick={onToggleMute} style={{
          background: 'none',
          border: 'none',
          fontSize: '18px',
          cursor: 'pointer',
          opacity: 0.8
        }}>
          {isMuted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
        </button>
      )}
      
      <div style={{ flex: 1, position: 'relative', height: '4px', background: 'rgba(255, 107, 157, 0.2)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{
          width: `${volume * 100}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #FF6B9D, #FF3388)',
          borderRadius: '4px',
          pointerEvents: 'none'
        }} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={onChange}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            opacity: 0,
            cursor: 'pointer',
            top: 0,
            left: 0
          }}
        />
      </div>
      
      <span style={{ color: '#FF6B9D', fontSize: '11px', fontWeight: '500', minWidth: '45px' }}>
        {Math.round(volume * 100)}%
      </span>
    </div>
  );
}