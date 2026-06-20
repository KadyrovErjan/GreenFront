import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getChildStats } from '../store/api';

export default function Stats() {
  const [stats, setStats] = useState(null);
  useEffect(() => { getChildStats().then(r => setStats(r.data)); }, []);

  if (!stats) return <div className="loading-center"><div className="spinner" /></div>;

  const chartData = stats.points_by_week.map((v, i) => ({ day: `Д${i + 1}`, points: v }));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Статистика</h1>
        <p className="page-subtitle">Твой прогресс и активность</p>
      </div>
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-value">{stats.total_points}</div><div className="stat-label">Всего GP</div></div>
        <div className="stat-card"><div className="stat-value">{stats.level}</div><div className="stat-label">Уровень</div></div>
        <div className="stat-card"><div className="stat-value">{stats.streak_days}</div><div className="stat-label">Streak</div></div>
        <div className="stat-card"><div className="stat-value">{stats.missions_completed}</div><div className="stat-label">Миссий</div></div>
      </div>
      <div className="card">
        <h2 className="card-title" style={{ marginBottom: 16 }}>GreenPoints за неделю</h2>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="points" fill="#16a34a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
