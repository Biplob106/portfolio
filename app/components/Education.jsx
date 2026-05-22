export default function Education() {
  return (
    <section id="education" style={{ padding: '100px 24px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '60px' }}>
        <p style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace", fontSize: '0.9rem', marginBottom: '8px' }}>
          05. education
        </p>
        <h2 className="section-title">Education</h2>
        <div style={{ width: '48px', height: '3px', background: 'linear-gradient(90deg, #6c63ff, #a78bfa)', borderRadius: '2px', marginTop: '12px' }} />
      </div>

      <div className="card" style={{ padding: '36px', display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{
          width: '64px', height: '64px', borderRadius: '16px', flexShrink: 0,
          background: 'linear-gradient(135deg, #6c63ff, #a78bfa)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.8rem',
        }}>
          🎓
        </div>

        <div style={{ flex: 1, minWidth: '200px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f0f0f5' }}>
              B.Sc. in Computer Science & Engineering
            </h3>
            <span style={{ color: '#9090a8', fontSize: '0.85rem', fontFamily: "'Fira Code', monospace" }}>
              Jan 2017 – Feb 2022
            </span>
          </div>

          <p style={{ color: '#6c63ff', fontWeight: 600, fontSize: '1rem', marginBottom: '12px' }}>
            East West University — Dhaka, Bangladesh
          </p>

          <p style={{ color: '#9090a8', lineHeight: 1.7, marginBottom: '20px', fontSize: '0.95rem' }}>
            Completed a comprehensive four-year program covering algorithms, data structures, software engineering,
            database systems, computer networks, and web technologies. Graduated with a strong foundation
            in both theoretical computer science and practical software development.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['Algorithms', 'Data Structures', 'Database Systems', 'Software Engineering', 'Computer Networks', 'Web Technologies'].map((subject) => (
              <span key={subject} className="skill-tag" style={{ fontSize: '0.8rem' }}>{subject}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Languages section */}
      <div style={{ marginTop: '32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        {[
          { lang: 'English', level: 'Professional Proficiency', flag: '🇬🇧', pct: 90 },
          { lang: 'Bengali', level: 'Native', flag: '🇧🇩', pct: 100 },
        ].map((item) => (
          <div key={item.lang} className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <span style={{ fontSize: '1.4rem' }}>{item.flag}</span>
              <div>
                <p style={{ fontWeight: 600, color: '#f0f0f5' }}>{item.lang}</p>
                <p style={{ color: '#9090a8', fontSize: '0.8rem' }}>{item.level}</p>
              </div>
            </div>
            <div style={{ height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${item.pct}%`,
                background: 'linear-gradient(90deg, #6c63ff, #a78bfa)',
                borderRadius: '2px',
              }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
