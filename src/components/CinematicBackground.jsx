
const particles = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 23) % 100}%`,
  size: 2 + (i % 4),
  duration: 6 + (i % 9),
  delay: -(i % 10)
}));

export default function CinematicBackground() {
  return (
    <div className="cinematic-background" aria-hidden="true">

      <div className="red-glow glow-one" />
      <div className="red-glow glow-two" />

      <div className="cinematic-grid" />

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="red-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="cinematic-vignette" />

    </div>
  );
}
