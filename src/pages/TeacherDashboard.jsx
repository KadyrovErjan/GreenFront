import { Link } from 'react-router-dom';
import { BarChart2, ClipboardList, ListChecks, Star, Users } from 'lucide-react';
import { teacherStudents, teacherSummary } from '../data/platformMock';
import { PageHeader, SimpleTable, StatCard } from '../components/PlatformComponents';
import { useAuth } from '../context/AuthContext';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const summary = {
    ...teacherSummary,
    teacherName: user?.username || teacherSummary.teacherName,
    className: user?.class_name || user?.teacher_profile?.className || teacherSummary.className,
    school: user?.teacher_profile?.school || teacherSummary.school,
  };

  return (
    <div>
      <PageHeader
        title="Панель учителя"
        subtitle={`${summary.teacherName} · ${summary.school} · класс ${summary.className}`}
        actions={<Link to="/teacher/missions" className="btn btn-primary">Создать задание</Link>}
      />
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={<Star size={22} />} value={summary.classPoints} label="GP класса" tone="amber" />
        <StatCard icon={<Users size={22} />} value={summary.students} label="Учеников" tone="blue" />
        <StatCard icon={<ListChecks size={22} />} value={summary.completed} label="Выполнено" />
        <StatCard icon={<ClipboardList size={22} />} value={summary.pending} label="Ждут проверки" tone="red" />
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="grid-3">
          <Link to="/teacher/missions" className="btn btn-primary" style={{ justifyContent: 'center' }}>Создать задание</Link>
          <Link to="/teacher/submissions" className="btn btn-secondary" style={{ justifyContent: 'center' }}>Проверить отчёты</Link>
          <Link to="/national-leaderboard" className="btn btn-secondary" style={{ justifyContent: 'center' }}><BarChart2 size={16} /> Рейтинг школ</Link>
        </div>
      </div>
      <SimpleTable columns={[
        { key: 'rank', label: '#', render: (_, i) => i + 1 },
        { key: 'name', label: 'Ученик' },
        { key: 'points', label: 'GreenPoints' },
        { key: 'streak', label: 'Streak' },
        { key: 'level', label: 'Уровень' },
      ]} rows={teacherStudents} />
    </div>
  );
}
