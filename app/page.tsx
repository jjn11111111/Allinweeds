'use client'; // For client-side interactivity and hooks

import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import { useRef, useState, useEffect } from 'react';
import { animated } from '@react-spring/web';
import dynamic from 'next/dynamic';
import { loadSlim } from 'tsparticles-slim';

// Dynamically import the Particles module and handle different module shapes (default export vs named)
const Particles = dynamic(async () => {
  const mod = await import('@tsparticles/react').catch(() => import('react-tsparticles'));
  // module shapes vary: try .Particles, .default, or the module itself
  return (mod && (mod.Particles ?? mod.default ?? mod)) as any;
}, { ssr: false });

export default function Home() {
  const parallaxRef = useRef<any>(null);
  const [opacity, setOpacity] = useState(1); // Background starts fully visible
  const [reducedMotion, setReducedMotion] = useState(false);

  // UI toggles persisted in localStorage
  const [particlesEnabled, setParticlesEnabled] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem('pv:particles');
      return v == null ? true : v === '1';
    } catch { return true; }
  });
  const [animationsEnabled, setAnimationsEnabled] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem('pv:animations');
      return v == null ? true : v === '1';
    } catch { return true; }
  });

  // Sync initial values from prefers-reduced-motion and localStorage (runs client-side)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReducedMotion(Boolean(mq.matches));
    handleChange();
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, []);

  // Update localStorage when user toggles
  useEffect(() => {
    try { localStorage.setItem('pv:particles', particlesEnabled ? '1' : '0'); } catch {}
  }, [particlesEnabled]);
  useEffect(() => {
    try { localStorage.setItem('pv:animations', animationsEnabled ? '1' : '0'); } catch {}
  }, [animationsEnabled]);

  // Fade the background opacity on scroll (disabled when animations are disabled or reduced motion)
  useEffect(() => {
    if (!animationsEnabled || reducedMotion) return undefined;

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setOpacity(Math.max(1 - scrollTop / 600, 0.3));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animationsEnabled, reducedMotion]);

  return (
    <div style={{ width: '100%', height: '300vh', backgroundColor: '#000', position: 'relative' }}>
      {/* Toggle controls (persisted) */}
      <div style={{
        position: 'fixed',
        top: 12,
        right: 12,
        zIndex: 9999,
        display: 'flex',
        gap: 8,
        alignItems: 'center',
      }}>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(0,0,0,0.6)', padding: '6px 10px', borderRadius: 8, color: '#fff' }}>
          <input
            type="checkbox"
            checked={particlesEnabled}
            onChange={() => setParticlesEnabled(v => !v)}
            aria-label="Toggle particles"
          />
          Particles
        </label>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(0,0,0,0.6)', padding: '6px 10px', borderRadius: 8, color: '#fff' }}>
          <input
            type="checkbox"
            checked={animationsEnabled && !reducedMotion}
            onChange={() => setAnimationsEnabled(v => !v)}
            aria-label="Toggle animations"
            disabled={reducedMotion}
            title={reducedMotion ? 'Disabled by system reduced motion preference' : undefined}
          />
          Animations
        </label>
      </div>

      {/* Particles: only render if enabled */}
      {particlesEnabled && (
        <Particles
          id="tsparticles"
          init={async (engine) => await loadSlim(engine)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none', // let clicks pass through
            zIndex: 0,
          }}
          options={{
            particles: {
              number: { value: 50 },
              color: { value: '#ffffff' },
              shape: { type: 'circle' },
              opacity: { value: 0.5 },
              size: { value: { min: 1, max: 3 } },
              move: { enable: true, speed: 0.5, direction: 'none', random: true },
            },
            interactivity: { detectsOn: 'canvas', events: { onHover: { enable: false } }, modes: { push: { quantity: 4 } } },
          }}
        />
      )}

      <Parallax ref={parallaxRef} pages={3} style={{ position: 'relative', zIndex: 1 }}>
        {/* Fading, breathing gradient background layer */}
        <ParallaxLayer offset={0} speed={0.1}>
          <animated.div
            style={{
              background: 'linear-gradient(to bottom, #0f0c29, #302b63, #24243e)',
              width: '100%',
              height: '100%',
              opacity,
              animation: (animationsEnabled && !reducedMotion) ? 'breathe 20s ease-in-out infinite' : 'none',
            }}
          />
        </ParallaxLayer>

        {/* First content layer */}
        <ParallaxLayer offset={0} speed={0.2} style={{ backgroundColor: '#0f0f0f' }}>
          <div className="flex h-screen items-center justify-center" style={{ animation: (animationsEnabled && !reducedMotion) ? 'fadeIn 2s ease-in-out' : 'none' }}>
            <h1 className="text-5xl font-bold text-white">Pineal Vision</h1>
          </div>
        </ParallaxLayer>

        {/* Second layer with swirling radial gradient */}
        <ParallaxLayer offset={1} speed={0.5}>
          <div
            className="h-screen flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, cyan, purple, magenta, yellow, white)',
              backgroundSize: '400% 400%',
              animation: (animationsEnabled && !reducedMotion) ? 'swirl 60s ease-in-out infinite' : 'none',
              opacity,
            }}
          >
            <p className="text-3xl text-white" style={{ animation: (animationsEnabled && !reducedMotion) ? 'fadeIn 1s ease-in' : 'none' }}>
              Scroll for gradient magic
            </p>
          </div>
        </ParallaxLayer>

        {/* Third layer for stereoscopic exercises */}
        <ParallaxLayer offset={2} speed={1}>
          <div className="h-screen flex items-center justify-center bg-gray-800" style={{ animation: (animationsEnabled && !reducedMotion) ? 'fadeIn 2s ease-in-out' : 'none' }}>
            <p className="text-2xl text-white">Add stereoscopic exercises here</p>
          </div>
        </ParallaxLayer>
      </Parallax>

      {/* Local keyframes to ensure animations exist; move to global CSS if desired */}
      <style jsx global>{`
        @keyframes breathe {
          0% { filter: brightness(1); transform: scale(1); }
          50% { filter: brightness(1.05); transform: scale(1.02); }
          100% { filter: brightness(1); transform: scale(1); }
        }
        @keyframes swirl {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Respect reduced motion at CSS level too */
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </div>
  );
}
