export default function AnimatedBackground({ isPlaying }) {
  return (
    <div className={`animated-bg ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />
      <div className="bg-grid" />
    </div>
  );
}
