/**
 * TaskFlow — React Component
 * TaskStats Dashboard Widget
 * 
 * This component can be integrated with the main app
 * using: ReactDOM.render(<TaskStats tasks={tasks} />, container)
 */

// Usage: Include React & ReactDOM via CDN, then use this component

const TaskStats = ({ tasks = [] }) => {
  const [hoveredCard, setHoveredCard] = React.useState(null);

  const stats = React.useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const highPriority = tasks.filter(t => t.priority === 'high').length;
    const completionRate = total ? Math.round((completed / total) * 100) : 0;

    return { total, completed, inProgress, pending, highPriority, completionRate };
  }, [tasks]);

  const cards = [
    { label: 'Total Tasks', value: stats.total, icon: '📋', color: '#7c3aed' },
    { label: 'In Progress', value: stats.inProgress, icon: '⚡', color: '#06b6d4' },
    { label: 'Completed', value: stats.completed, icon: '✅', color: '#10b981' },
    { label: 'High Priority', value: stats.highPriority, icon: '🔴', color: '#ef4444' },
  ];

  return React.createElement('div', {
    style: {
      fontFamily: "'DM Sans', sans-serif",
      padding: '24px',
      background: '#0d0d14',
      borderRadius: '20px',
      border: '1px solid rgba(124,58,237,0.2)'
    }
  },
    // Title
    React.createElement('h2', {
      style: {
        fontFamily: "'Syne', sans-serif",
        fontSize: '1.4rem',
        fontWeight: 800,
        color: '#e2e8f0',
        marginBottom: '20px'
      }
    }, '📊 Task Overview'),

    // Stats Grid
    React.createElement('div', {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px',
        marginBottom: '20px'
      }
    },
      ...cards.map((card, idx) =>
        React.createElement('div', {
          key: idx,
          onMouseEnter: () => setHoveredCard(idx),
          onMouseLeave: () => setHoveredCard(null),
          style: {
            background: hoveredCard === idx ? '#1a1a2e' : '#13131f',
            border: `1px solid ${hoveredCard === idx ? card.color : 'rgba(124,58,237,0.2)'}`,
            borderRadius: '14px',
            padding: '16px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            transform: hoveredCard === idx ? 'translateY(-3px)' : 'none',
            boxShadow: hoveredCard === idx ? `0 8px 24px ${card.color}30` : 'none'
          }
        },
          React.createElement('div', { style: { fontSize: '1.8rem', marginBottom: '6px' } }, card.icon),
          React.createElement('div', {
            style: {
              fontSize: '2rem',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              color: card.color
            }
          }, card.value),
          React.createElement('div', {
            style: { fontSize: '0.78rem', color: '#94a3b8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }
          }, card.label)
        )
      )
    ),

    // Completion Rate
    React.createElement('div', { style: { marginTop: '8px' } },
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem', color: '#94a3b8', marginBottom: '8px' }
      },
        React.createElement('span', null, 'Completion Rate'),
        React.createElement('span', { style: { color: '#a855f7', fontWeight: 600 } }, `${stats.completionRate}%`)
      ),
      React.createElement('div', {
        style: { background: '#1a1a2e', borderRadius: '100px', height: '8px', overflow: 'hidden' }
      },
        React.createElement('div', {
          style: {
            height: '100%',
            width: `${stats.completionRate}%`,
            background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
            borderRadius: '100px',
            transition: 'width 0.8s cubic-bezier(.4,0,.2,1)'
          }
        })
      )
    )
  );
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TaskStats;
}
