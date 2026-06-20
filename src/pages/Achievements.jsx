import { useEffect, useState } from 'react';
import { getAchievements } from '../store/api';

export default function Achievements() {
  const [items, setItems] = useState([]);
  useEffect(() => { getAchievements().then(r => setItems(r.data)); }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Достижения</h1>
        <p className="page-subtitle">Награды за выполненные миссии</p>
      </div>
      <div className="grid-auto">
        {items.map(a => (
          <div className="achievement-card" key={a.id} style={{ opacity: a.unlocked ? 1 : 0.5 }}>
            <div className="achievement-icon">{a.icon}</div>
            <div className="achievement-title">{a.title}</div>
            <div className="achievement-desc">{a.description}</div>
            {a.unlocked && <span className="badge badge-approved">Получено</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
