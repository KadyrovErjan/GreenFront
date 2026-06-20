import { useAuth } from '../context/AuthContext';

export default function StudentPassport() {
  const { user } = useAuth();
  const p = user?.student_profile;

  return (
    <div>
      <div className="passport-hero">
        <div className="child-avatar">{user?.username?.[0]}</div>
        <div>
          <h1 className="page-title">Eco Passport</h1>
          <p className="page-subtitle">{p?.school_name} · {p?.class_name}</p>
        </div>
      </div>
      <div className="grid-4">
        <div className="stat-card"><div className="stat-value">{p?.total_points ?? 0}</div><div className="stat-label">GreenPoints</div></div>
        <div className="stat-card"><div className="stat-value">{p?.level ?? 1}</div><div className="stat-label">Уровень</div></div>
        <div className="stat-card"><div className="stat-value">{p?.streak_days ?? 0}</div><div className="stat-label">Streak</div></div>
        <div className="stat-card"><div className="stat-value">🌿</div><div className="stat-label">Эко-герой</div></div>
      </div>
    </div>
  );
}
