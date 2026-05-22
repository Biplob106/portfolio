const experiences = [
  {
    role: 'Web Developer',
    company: 'Sohayika',
    period: 'Sep 2025 – Present',
    type: 'Full-time',
    current: true,
    description:
      'Building and maintaining a Bengali exam-preparation platform. Developing platform features, improving reliability through refactoring, and building REST APIs for exam data handling.',
    tech: ['Next.js', 'React.js', 'Node.js', 'REST API', 'MySQL'],
  },
  {
    role: 'Junior Web Developer',
    company: 'Binary Fusion',
    period: 'Dec 2023 – Nov 2024',
    type: 'Full-time',
    current: false,
    description:
      'Delivered B2B/B2C web applications for diverse clients. Created the T-Ranz reservation module — a complete booking and reservation system — and the LifeStyle e-commerce platform with full product and order management.',
    tech: ['Laravel', 'PHP', 'MySQL', 'React.js', 'Bootstrap 5', 'REST API'],
  },
  {
    role: 'Web Development Intern',
    company: 'Binary Fusion',
    period: 'Sep 2023 – Nov 2023',
    type: 'Internship',
    current: false,
    description:
      'Contributed to ongoing Laravel projects under close mentorship. Gained hands-on experience with production codebases, database design, and collaborative development workflows.',
    tech: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '100px 24px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ marginBottom: '60px' }}>
        <p style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace", fontSize: '0.9rem', marginBottom: '8px' }}>
          03. experience
        </p>
        <h2 className="section-title">Work History</h2>
        <div style={{ width: '48px', height: '3px', background: 'linear-gradient(90deg, #6c63ff, #a78bfa)', borderRadius: '2px', marginTop: '12px' }} />
      </div>

      <div style={{ position: 'relative', paddingLeft: '48px' }}>
        <div className="timeline-line" />

        {experiences.map((exp, i) => (
          <div
            key={i}
            style={{ position: 'relative', marginBottom: i < experiences.length - 1 ? '48px' : 0 }}
          >
            <div className="timeline-dot" />

            <div className="card" style={{ padding: '28px', marginLeft: '8px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f0f0f5', marginBottom: '4px' }}>
                    {exp.role}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#6c63ff', fontWeight: 600, fontSize: '0.95rem' }}>{exp.company}</span>
                    <span style={{
                      fontSize: '0.75rem', padding: '2px 10px', borderRadius: '50px',
                      background: exp.current ? 'rgba(34,197,94,0.15)' : 'rgba(108,99,255,0.1)',
                      color: exp.current ? '#22c55e' : '#a78bfa',
                      border: `1px solid ${exp.current ? 'rgba(34,197,94,0.3)' : 'rgba(108,99,255,0.3)'}`,
                    }}>
                      {exp.type}
                    </span>
                  </div>
                </div>
                <span style={{ color: '#9090a8', fontSize: '0.85rem', fontFamily: "'Fira Code', monospace", flexShrink: 0 }}>
                  {exp.period}
                </span>
              </div>

              <p style={{ color: '#9090a8', lineHeight: 1.7, marginBottom: '16px', fontSize: '0.95rem' }}>
                {exp.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {exp.tech.map((t) => (
                  <span key={t} className="skill-tag" style={{ fontSize: '0.8rem' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
