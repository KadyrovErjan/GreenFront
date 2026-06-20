import { Link } from 'react-router-dom';
import { Flame, Gift, Star, Trophy } from 'lucide-react';
import { studentMissions } from '../data/platformMock';
import { PageHeader, StatCard } from '../components/PlatformComponents';
import { useAuth } from '../context/AuthContext';

export default function StudentDashboard() {
  const { user } = useAuth();
  const p = user?.student_profile;

  return (
    <div>
      <PageHeader
        title={`Студент: ${user?.username}`}
        subtitle={`${p?.school_name || 'Школа'} · ${p?.class_name || ''}`}
        actions={<Link to="/student/missions" className="btn btn-primary">Миссии</Link>}
      />
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={<Star size={22} />} value={p?.points_balance ?? 0} label="GreenPoints" tone="amber" />
        <StatCard icon={<Trophy size={22} />} value={p?.level ?? 1} label="Уровень" />
        <StatCard icon={<Flame size={22} />} value={p?.streak_days ?? 0} label="Streak" tone="red" />
        <StatCard icon={<Gift size={22} />} value={p?.total_points ?? 0} label="Всего GP" tone="blue" />
      </div>
      <div className="grid-3">
        <Link to="/student/missions" className="platform-card-link"><div className="platform-card"><h3>Волонтёрские миссии</h3><p>Эко-акции, наставничество, лидерство.</p></div></Link>
        <Link to="/national-leaderboard" className="platform-card-link"><div className="platform-card"><h3>Рейтинг школ</h3><p>Соревнование учебных заведений.</p></div></Link>
        <Link to="/school-challenges" className="platform-card-link"><div className="platform-card"><h3>Соревнования</h3><p>Межшкольные челленджи.</p></div></Link>
      </div>
    </div>
  );
}

export function StudentMissions() {
  return (
    <div>
      <PageHeader title="Волонтёрские миссии" subtitle="Задания для студентов с наградами GreenPoints" />
      <div className="grid-auto">
        {studentMissions.map(m => (
          <div className="mission-card" key={m.title}>
            <div className="mission-title">{m.title}</div>
            <div className="mission-meta">
              <span className="badge badge-medium">{m.category}</span>
              <span className="points-badge">⭐ {m.points} GP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
