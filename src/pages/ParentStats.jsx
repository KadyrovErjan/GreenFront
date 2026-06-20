import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getChildStats } from '../store/api';

export default function ParentStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => { getChildStats().then(r => setStats(r.data)); }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Семейная статистика</h1>
        <p className="page-subtitle">Прогресс детей и семейный вклад</p>
      </div>
      {stats && (
        <>
          <div className="grid-4" style={{ marginBottom: 24 }}>
            <div className="stat-card"><div className="stat-value">{stats.total_points}</div><div className="stat-label">GP семьи</div></div>
            <div className="stat-card"><div className="stat-value">{stats.missions_completed}</div><div className="stat-label">Миссий</div></div>
            <div className="stat-card"><div className="stat-value">{stats.streak_days}</div><div className="stat-label">Лучший streak</div></div>
            <div className="stat-card"><div className="stat-value">{stats.level}</div><div className="stat-label">Уровень</div></div>
          </div>
          <div className="card">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={stats.points_by_week.map((v, i) => ({ day: `Д${i + 1}`, points: v }))}>
                <XAxis dataKey="day" /><YAxis /><Tooltip />
                <Bar dataKey="points" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
