'use client'; // For client-side interactivity and hooks

import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import { useRef, useState, useEffect } from 'react';
import { animated } from '@react-spring/web';
import dynamic from 'next/dynamic';
import { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const Particles = dynamic(() => import('@tsparticles/react').then((mod) => mod.Particles), { ssr: false });

export default function Home() {
  const parallaxRef = useRef(null);
  const [opacity, setOpacity] = useState(1);
  const [particlesInit, setParticlesInit] = useState(false);

  // Initialize particles engine
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setParticlesInit(true);
    });
  }, []);

  // Fade opacity on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setOpacity(Math.max(1 - scrollTop / 600, 0.3));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!particlesInit) return null; // Wait for init

  return (
    <div style={{ width: '100%', height: '300vh', backgroundColor: '#000' }}>
      <Particles
        id="tsparticles"
        options={{
          particles: {
            number: { value: 50 },
            color: { value: '#ffffff' },
            shape: { type: 'circle' },
            opacity: { value: 0.5 },
            size: { value: { min: 1, max: 3 } },
            move: { enable: true, speed: 0.5, direction: 'none', random: true },
          },
          interactivity: { detectsOn: 'canvas', modes: { push: { quantity: 4 } } },
          style: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
        }}
      />
      <Parallax ref={parallaxRef} pages={3}>
        <ParallaxLayer offset={0} speed={0.1}>
          <animated.div
            style={{
              background: 'linear-gradient(to bottom, #0f0c29, #302b63, #24243e)',
              width: '100%',
              height: '100%',
              opacity,
              animation: 'breathe 20s ease-in-out infinite',
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer offset={0} speed={0.2} style={{ backgroundColor: '#0f0f0f' }}>
          <div className="flex h-screen items-center justify-center" style={{ animation: 'fadeIn 2s ease-in-out' }}>
            <h1 className="text-5xl font-bold text-white">Pineal Vision</h1>
          </div>
        </ParallaxLayer>

        <ParallaxLayer offset={1} speed={0.5}>
          <div
            className="h-screen flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle, cyan, purple, magenta, yellow, white)',
              backgroundSize: '400% 400%',
              animation: 'swirl 60s ease-in-out infinite',
              opacity,
            }}
          >
            <p className="text-3xl text-white" style={{ animation: 'fadeIn 1s ease-in' }}>Scroll for gradient magic</p>
          </div>
        </ParallaxLayer>

        <ParallaxLayer offset={2} speed={1}>
          <div className="h-screen flex items-center justify-center bg-gray-800" style={{ animation: 'fadeIn 2s ease-in-out' }}>
            <p className="text-2xl text-white">Add stereoscopic exercises here</p>
          </div>
        </ParallaxLayer>
      </Parallax>
    </div>
  );
}
