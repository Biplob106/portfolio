const skillGroups = [
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#38bdf8',
    skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap 5'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#34d399',
    skills: ['Node.js', 'Express.js', 'Laravel', 'PHP (OOP)', 'REST API Development'],
  },
  {
    category: 'Database & Cloud',
    icon: '🗄️',
    color: '#f59e0b',
    skills: ['MySQL', 'Firebase', 'Firestore', 'Firebase Authentication', 'Firebase Storage'],
  },
  {
    category: 'AI & Dev Tools',
    icon: '🤖',
    color: '#a78bfa',
    skills: ['Cursor AI', 'GitHub Copilot', 'Claude AI', 'Git & GitHub'],
  },
  {
    category: 'Core Engineering',
    icon: '🏗️',
    color: '#fb7185',
    skills: ['Authentication & Authorization', 'Database Design', 'API Integration', 'Scalable Web Apps'],
  },
  {
    category: 'Soft Skills',
    icon: '🤝',
    color: '#6c63ff',
    skills: ['Written & Verbal English', 'Fast Learner', 'Remote Team Collaboration', 'Time Management'],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '100px 24px', background: 'rgba(22,22,29,0.5)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <p style={{ color: '#6c63ff', fontFamily: "'Fira Code', monospace", fontSize: '0.9rem', marginBottom: '8px' }}>
            02. skills
          </p>
          <h2 className="section-title">Technical Expertise</h2>
          <div style={{ width: '48px', height: '3px', background: 'linear-gradient(90deg, #6c63ff, #a78bfa)', borderRadius: '2px', margin: '12px auto 0' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {skillGroups.map((group) => (
            <div key={group.category} className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: `${group.color}20`, border: `1px solid ${group.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem',
                }}>
                  {group.icon}
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: group.color }}>{group.category}</h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag"
                    style={{
                      borderColor: `${group.color}40`,
                      color: group.color,
                      background: `${group.color}10`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
