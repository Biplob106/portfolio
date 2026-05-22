const projects = [
  {
    title: 'T-Ranz Reservation System',
    description:
      'A full-featured B2B/B2C reservation and booking platform built for Binary Fusion. Handles seat/slot bookings, customer management, confirmation workflows, and reporting dashboards.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap 5', 'REST API'],
    category: 'Reservation System',
    icon: '🚌',
    color: '#38bdf8',
  },
  {
    title: 'LifeStyle E-Commerce Platform',
    description:
      'A complete e-commerce platform with product catalog, cart, order management, and admin panel. Built with a focus on performance and clean UX for the Bangladesh market.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap 5'],
    category: 'E-Commerce',
    icon: '🛍️',
    color: '#34d399',
  },
  {
    title: 'Sohayika Exam Platform',
    description:
      'Bengali-language exam-preparation web application serving students across Bangladesh. Features practice exams, result tracking, and a REST API backend for mobile clients.',
    tech: ['Next.js', 'React.js', 'Node.js', 'MySQL', 'REST API'],
    category: 'EdTech',
    icon: '📚',
    color: '#a78bfa',
  },
  {
    title: 'REST API Suite',
    description:
      'Designed and built multiple production REST APIs supporting mobile and web clients. Includes authentication (JWT/Firebase), role-based access control, and paginated data endpoints.',
    tech: ['Node.js', 'Express.js', 'Firebase', 'MySQL', 'JWT'],
    category: 'API Development',
    icon: '⚡',
    color: '#f59e0b',
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '100px 24px', background: 'rgba(22,22,29,0.5)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace", fontSize: '0.9rem', marginBottom: '8px' }}>
            04. projects
          </p>
          <h2 className="section-title">Featured Work</h2>
          <div style={{ width: '48px', height: '3px', background: 'linear-gradient(90deg, #6c63ff, #a78bfa)', borderRadius: '2px', margin: '12px auto 0' }} />
          <p style={{ color: '#9090a8', marginTop: '16px', maxWidth: '540px', margin: '16px auto 0' }}>
            Production applications built across industries — from edtech to e-commerce.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {projects.map((project) => (
            <div key={project.title} className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '12px',
                  background: `${project.color}15`, border: `1px solid ${project.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem',
                }}>
                  {project.icon}
                </div>
                <span style={{
                  fontSize: '0.75rem', padding: '4px 12px', borderRadius: '50px',
                  background: `${project.color}15`, color: project.color,
                  border: `1px solid ${project.color}30`,
                }}>
                  {project.category}
                </span>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f0f0f5', marginBottom: '10px' }}>
                {project.title}
              </h3>

              <p style={{ color: '#9090a8', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '20px', flex: 1 }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '0.78rem', padding: '3px 10px', borderRadius: '4px',
                      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      color: '#9090a8', fontFamily: "'Fira Code', monospace",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="https://github.com/Biplob106" target="_blank" rel="noopener noreferrer" className="btn-outline">
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
