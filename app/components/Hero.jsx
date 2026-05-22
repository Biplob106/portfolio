'use client';
import { useEffect, useState } from 'react';

const roles = [
  'Full Stack Developer',
  'React & Next.js Expert',
  'Laravel Developer',
  'REST API Builder',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 24px 80px',
      }}
    >
      {/* Background glow */}
      <div className="hero-glow" style={{ top: '10%', left: '20%', opacity: 0.6 }} />
      <div className="hero-glow" style={{ bottom: '10%', right: '15%', opacity: 0.3 }} />

      {/* Grid pattern */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(108,99,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,1) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />

      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }} className="animate-fade-in">
        {/* Available badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.3)',
          borderRadius: '50px', padding: '6px 16px', marginBottom: '32px',
          fontSize: '0.85rem', color: '#a78bfa',
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', display: 'inline-block' }} />
          Available for Remote Work · UTC+6
        </div>

        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>
          Hi, I&apos;m{' '}
          <span className="gradient-text">Biplob Sutra Dhar</span>
        </h1>

        <div style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', color: '#9090a8', marginBottom: '24px', minHeight: '2.5rem', fontFamily: "'Fira Code', monospace" }}>
          <span style={{ color: '#6c63ff' }}>{'> '}</span>
          {displayed}
          <span className="cursor-blink" style={{ color: '#6c63ff', fontWeight: 300 }}>|</span>
        </div>

        <p style={{ fontSize: '1.1rem', color: '#9090a8', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.8 }}>
          Developer with <strong style={{ color: '#a78bfa' }}>2+ years</strong> building production applications across the full stack.
          Specializing in reservation systems, e-commerce platforms, and exam-preparation products.
        </p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '56px' }}>
          <a href="#projects" className="btn-primary">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M9 17l6-5-6-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            View My Work
          </a>
          <a href="#contact" className="btn-outline">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Contact Me
          </a>
        </div>

        {/* Social Links */}
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <a href="https://github.com/Biplob106" target="_blank" rel="noopener noreferrer" style={{ color: '#9090a8', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#f0f0f5'} onMouseLeave={e => e.target.style.color = '#9090a8'}>
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/biplob-dhar106" target="_blank" rel="noopener noreferrer" style={{ color: '#9090a8', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#f0f0f5'} onMouseLeave={e => e.target.style.color = '#9090a8'}>
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a href="mailto:biplobsd106@gmail.com" style={{ color: '#9090a8', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#f0f0f5'} onMouseLeave={e => e.target.style.color = '#9090a8'}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: '-60px', left: '50%', transform: 'translateX(-50%)' }} className="animate-float">
          <svg width="24" height="24" fill="none" stroke="#6c63ff" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
