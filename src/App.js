import React, { useState, useCallback, useMemo, useEffect } from 'react';
import './App.css';

const ANIMATION_DURATION_MS = 3200;
const ANIMATION_TYPES = ['confetti', 'popper', 'burst'];
const CONFETTI_COUNT = 80;
const PARTY_POPPER_COUNT = 24;
const COLORS = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', '#aa96da', '#fcbad3', '#a8d8ea'];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: CONFETTI_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.2 + Math.random() * 1.2,
        color: COLORS[i % COLORS.length],
        size: 6 + Math.random() * 8,
        rotation: Math.random() * 360,
        drift: (Math.random() - 0.5) * 80,
      })),
    []
  );

  return (
    <div className="animation-layer confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size * (Math.random() > 0.5 ? 1 : 0.6),
            '--drift': `${p.drift}px`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function PartyPopper() {
  const streamers = useMemo(
    () =>
      Array.from({ length: PARTY_POPPER_COUNT }, (_, i) => ({
        id: i,
        angle: (360 / PARTY_POPPER_COUNT) * i + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        delay: Math.random() * 0.15,
        length: 120 + Math.random() * 80,
      })),
    []
  );

  return (
    <div className="animation-layer popper-layer" aria-hidden="true">
      <div className="popper-origin" />
      {streamers.map((s) => (
        <div
          key={s.id}
          className="popper-streamer"
          style={{
            '--angle': `${s.angle}deg`,
            '--length': `${s.length}px`,
            backgroundColor: s.color,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function GlowingBurst() {
  return (
    <div className="animation-layer burst-layer" aria-hidden="true">
      <div className="burst-ring burst-ring-1" />
      <div className="burst-ring burst-ring-2" />
      <div className="burst-ring burst-ring-3" />
    </div>
  );
}

export function BackgroundAnimation({ type, onComplete }) {
  useEffect(() => {
    const t = setTimeout(() => onComplete?.(), ANIMATION_DURATION_MS);
    return () => clearTimeout(t);
  }, [type, onComplete]);

  if (type === 'confetti') return <Confetti />;
  if (type === 'popper') return <PartyPopper />;
  if (type === 'burst') return <GlowingBurst />;
  return null;
}

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [activeAnimation, setActiveAnimation] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);

  const clearAnimation = useCallback(() => setActiveAnimation(null), []);

  const handleGreet = useCallback(() => {
    const displayName = name.trim() || 'there';
    setGreeting(`Hello ${displayName}`);
    setActiveAnimation(null);
    setAnimationKey((k) => k + 1);
    const chosen = ANIMATION_TYPES[Math.floor(Math.random() * ANIMATION_TYPES.length)];
    requestAnimationFrame(() => {
      setActiveAnimation(chosen);
    });
  }, [name]);

  return (
    <div className="App">
      <div className="greeting-card">
        <label className="greeting-label" htmlFor="name-input">
          Enter Your Name
        </label>
        <input
          id="name-input"
          type="text"
          className="greeting-input"
          placeholder="Type your name here"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          aria-label="Your name"
        />
        <button type="button" className="greeting-button" onClick={handleGreet}>
          Greet
        </button>
        {greeting && <p className="greeting-message">{greeting}</p>}
      </div>

      {activeAnimation && (
        <BackgroundAnimation
          key={animationKey}
          type={activeAnimation}
          onComplete={clearAnimation}
        />
      )}
    </div>
  );
}

export default App;
