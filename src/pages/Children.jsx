import { useAuth } from '../context/AuthContext';

export default function Children() {
  const { user } = useAuth();
  const demoChild = { name: 'Айгерим', age: 10, total_points: 1240, level: 7, streak_days: 12, points_balance: 1040 };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Дети</h1>
        <p className="page-subtitle">Профили подключённых детей</p>
      </div>
      <div className="grid-auto">
        <div className="child-card">
          <div className="child-avatar">{demoChild.name[0]}</div>
          <div className="child-name">{demoChild.name}</div>
          <div className="child-age">{demoChild.age} лет · Уровень {demoChild.level}</div>
          <div className="progress-bar"><div className="progress-fill" style={{ width: '62%' }} /></div>
          <p style={{ marginTop: 12, fontSize: 13 }}>⭐ {demoChild.points_balance} GP · 🔥 {demoChild.streak_days} дней</p>
        </div>
        {!user?.child_profile && (
          <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 180, color: 'var(--text-muted)' }}>
            Подключите ребёнка через семейный код
          </div>
        )}
      </div>
    </div>
  );
}
