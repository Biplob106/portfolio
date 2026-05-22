export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '32px 24px',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <a href="#hero" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '16px' }}>
          <span style={{ fontFamily: "'Fira Code', monospace", fontSize: '1.1rem', fontWeight: 600, color: '#6c63ff' }}>
            {'<Biplob />'}
          </span>
        </a>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {[
            { label: 'About', href: '#about' },
            { label: 'Skills', href: '#skills' },
            { label: 'Experience', href: '#experience' },
            { label: 'Projects', href: '#projects' },
            { label: 'Contact', href: '#contact' },
          ].map((link) => (
            <a key={link.label} href={link.href} style={{ color: '#9090a8', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#a78bfa'}
              onMouseLeave={e => e.target.style.color = '#9090a8'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <p style={{ color: '#9090a8', fontSize: '0.85rem' }}>
          Developed by ·{' '}
          <span style={{ color: '#6c63ff' }}>Biplob Sutra Dhar</span>{' '}
          · Dhaka, Bangladesh
        </p>
      </div>
    </footer>
  );
}
