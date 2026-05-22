export default function About() {
  const stats = [
    { value: '2+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Delivered' },
    { value: '3', label: 'Companies Worked' },
    { value: '100%', label: 'Remote Ready' },
  ];

  return (
    <section id="about" style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'center' }}>
        {/* Left: Text */}
        <div>
          <p style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace", fontSize: '0.9rem', marginBottom: '8px' }}>
            01. about_me
          </p>
          <h2 className="section-title">Who I Am</h2>
          <div style={{ width: '48px', height: '3px', background: 'linear-gradient(90deg, #6c63ff, #a78bfa)', borderRadius: '2px', marginBottom: '24px' }} />
          <p style={{ color: '#9090a8', lineHeight: 1.8, marginBottom: '16px' }}>
            I&apos;m a <strong style={{ color: '#f0f0f5' }}>Full Stack Developer</strong> based in Dhaka, Bangladesh,
            with 2+ years of experience building production applications. I specialize in crafting
            reliable, scalable web solutions — from database design all the way through to polished,
            responsive interfaces.
          </p>
          <p style={{ color: '#9090a8', lineHeight: 1.8, marginBottom: '16px' }}>
            My work spans <strong style={{ color: '#f0f0f5' }}>reservation systems</strong>,{' '}
            <strong style={{ color: '#f0f0f5' }}>e-commerce platforms</strong>, and{' '}
            <strong style={{ color: '#f0f0f5' }}>exam-preparation products</strong>. I&apos;m experienced
            collaborating in remote teams and leveraging modern AI development tools to ship faster
            without sacrificing quality.
          </p>
          <p style={{ color: '#9090a8', lineHeight: 1.8, marginBottom: '32px' }}>
            I hold a B.Sc. in Computer Science & Engineering from East West University and speak
            English at a professional level — fully ready for international remote roles.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="mailto:biplobsd106@gmail.com" className="btn-primary">
              Get In Touch
            </a>
            <a href="https://github.com/Biplob106" target="_blank" rel="noopener noreferrer" className="btn-outline">
              GitHub Profile
            </a>
          </div>
        </div>

        {/* Right: Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="card"
                style={{ padding: '24px', textAlign: 'center' }}
              >
                <div style={{ fontSize: '2.2rem', fontWeight: 800, background: 'linear-gradient(135deg, #6c63ff, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  {stat.value}
                </div>
                <div style={{ color: '#9090a8', fontSize: '0.85rem', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Location & availability card */}
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: '📍', label: 'Location', value: 'Dhaka, Bangladesh' },
                { icon: '🌐', label: 'Timezone', value: 'UTC+6 (BST)' },
                { icon: '💬', label: 'Languages', value: 'English & Bengali' },
                { icon: '✅', label: 'Status', value: 'Open to Remote Opportunities' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '1.1rem', width: '24px' }}>{item.icon}</span>
                  <div>
                    <span style={{ color: '#9090a8', fontSize: '0.8rem' }}>{item.label}</span>
                    <p style={{ color: '#f0f0f5', fontSize: '0.9rem', fontWeight: 500 }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
