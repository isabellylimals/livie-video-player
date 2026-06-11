import VideoPlayer from '../components/VideoPlayer';
import IsaBackground from '../components/IsaBackground';

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      background: 'linear-gradient(135deg, #FFF0F5 0%, #FFE4E9 50%, #FFD6E3 100%)',
    }}>
      <IsaBackground />
      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: '20px',
      }}>
        <VideoPlayer />
      </div>
    </main>
  );
}