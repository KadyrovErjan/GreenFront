import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Trophy, Star, Flame } from 'lucide-react';
import { getDashboard } from '../store/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then(r => setData(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  const children = data?.children || [];
  const impact = data?.impact;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">🌿 Главная</h1>
        <p className="page-subtitle">Обзор активности ваших детей</p>
      </div>
      {impact && (
        <div className="impact-band">
          <div className="impact-title">🌍 Вклад вашей семьи в планету</div>
          <div className="impact-grid">
            <div className="impact-item"><div className="impact-value">{impact.good_deeds}</div><div className="impact-label">добрых дел</div></div>
            <div className="impact-item"><div className="impact-value">{impact.total_points}</div><div className="impact-label">GreenPoints</div></div>
            <div className="impact-item"><div className="impact-value">≈ {impact.co2_saved_kg}<span className="impact-unit"> кг</span></div><div className="impact-label">CO₂ сэкономлено</div></div>
            <div className="impact-item"><div className="impact-value">🔥 {impact.best_streak}</div><div className="impact-label">лучшая серия</div></div>
          </div>
        </div>
      )}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        <div className="stat-card"><div className="stat-icon green"><Users size={22} /></div><div><div className="stat-value">{children.length}</div><div className="stat-label">Детей</div></div></div>
        <div className="stat-card"><div className="stat-icon blue"><Trophy size={22} /></div><div><div className="stat-value">{children.reduce((s, c) => s + (c.achievements_count || 0), 0)}</div><div className="stat-label">Достижений</div></div></div>
        <div className="stat-card"><div className="stat-icon green"><Star size={22} /></div><div><div className="stat-value">{children.reduce((s, c) => s + (c.child?.total_points || 0), 0)}</div><div className="stat-label">Всего баллов</div></div></div>
        <div className="stat-card"><div className="stat-icon red"><Flame size={22} /></div><div><div className="stat-value">{impact?.best_streak ?? 0}</div><div className="stat-label">Лучшая серия</div></div></div>
      </div>
      <div className="grid-3">
        <Link to="/children" className="platform-card-link"><div className="platform-card"><h3>Дети</h3><p>Профили, баллы и прогресс.</p></div></Link>
        <Link to="/psychologist" className="platform-card-link"><div className="platform-card"><h3>AI ассистент</h3><p>Поддержка для родителей и семьи.</p></div></Link>
        <Link to="/national-leaderboard" className="platform-card-link"><div className="platform-card"><h3>Рейтинг школ</h3><p>Соревнование школ Кыргызстана.</p></div></Link>
      </div>
    </div>
  );
}
