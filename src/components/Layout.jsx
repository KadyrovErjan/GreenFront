import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  BarChart2, BookOpen, ClipboardList, Gift, Globe, HeartHandshake,
  LayoutDashboard, Leaf, Link2, ListChecks, LogOut,
  MessageCircle, Star, Trophy, Users,
} from 'lucide-react';

const PARENT_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Главная', exact: true },
  { to: '/children', icon: Users, label: 'Дети' },
  { to: '/submissions', icon: ClipboardList, label: 'Отчёты' },
  { to: '/connect-child', icon: Link2, label: 'Код ребёнка' },
  { to: '/psychologist', icon: HeartHandshake, label: 'AI ассистент' },
  { to: '/parent-rewards', icon: Gift, label: 'Награды' },
  { to: '/parent-stats', icon: BarChart2, label: 'Статистика' },
  { to: '/mission-builder', icon: MessageCircle, label: 'Конструктор миссий' },
  { to: '/national-leaderboard', icon: Trophy, label: 'Рейтинг школ' },
  { to: '/school-challenges', icon: Star, label: 'Соревнования' },
];

const CHILD_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Главная', exact: true },
  { to: '/my-tasks', icon: ListChecks, label: 'Задания' },
  { to: '/my-submissions', icon: ClipboardList, label: 'Отчёты' },
  { to: '/rewards', icon: Gift, label: 'Награды' },
  { to: '/achievements', icon: Trophy, label: 'Достижения' },
  { to: '/diary', icon: BookOpen, label: 'Дневник' },
  { to: '/passport', icon: Globe, label: 'Eco Passport' },
  { to: '/chat', icon: MessageCircle, label: 'AI ассистент' },
  { to: '/stats', icon: BarChart2, label: 'Статистика' },
];

const TEACHER_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Главная', exact: true },
  { to: '/teacher/students', icon: Users, label: 'Ученики' },
  { to: '/teacher/missions', icon: ListChecks, label: 'Миссии' },
  { to: '/teacher/submissions', icon: ClipboardList, label: 'Проверка' },
  { to: '/school/leaderboard', icon: Trophy, label: 'Рейтинг класса' },
  { to: '/national-leaderboard', icon: BarChart2, label: 'Рейтинг школ' },
  { to: '/school-challenges', icon: Star, label: 'Соревнования' },
  { to: '/mission-builder', icon: MessageCircle, label: 'Конструктор миссий' },
];

const SCHOOL_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Главная', exact: true },
  { to: '/school/classes', icon: Users, label: 'Классы' },
  { to: '/school/wallet', icon: Star, label: 'GreenPoints' },
  { to: '/school-challenges', icon: Trophy, label: 'Соревнования' },
  { to: '/national-leaderboard', icon: BarChart2, label: 'Рейтинг школ' },
  { to: '/eco-map', icon: Globe, label: 'Эко-карта' },
];

const STUDENT_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Главная', exact: true },
  { to: '/student/missions', icon: ListChecks, label: 'Миссии' },
  { to: '/student/rewards', icon: Gift, label: 'Награды' },
  { to: '/student/passport', icon: Globe, label: 'Eco Passport' },
  { to: '/national-leaderboard', icon: Trophy, label: 'Рейтинг школ' },
  { to: '/school-challenges', icon: Star, label: 'Соревнования' },
];

const BRAND_NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Главная', exact: true },
  { to: '/brand/missions', icon: ListChecks, label: 'Брендовые миссии' },
  { to: '/brand/rewards', icon: Gift, label: 'Купоны' },
];

const ROLE_META = {
  parent: 'Родитель',
  child: 'Ребёнок',
  teacher: 'Учитель',
  school_admin: 'Администратор школы',
  student: 'Студент',
  brand_partner: 'Бренд-партнёр',
};

function getNavItems(role) {
  if (role === 'child') return CHILD_NAV;
  if (role === 'teacher') return TEACHER_NAV;
  if (role === 'school_admin') return SCHOOL_NAV;
  if (role === 'student') return STUDENT_NAV;
  if (role === 'brand_partner') return BRAND_NAV;
  return PARENT_NAV;
}

export default function Layout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const navItems = getNavItems(user?.role);
  const displayName = user?.child_profile?.name || user?.username || user?.email;
  const displayMeta = ROLE_META[user?.role] || user?.email;

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Leaf size={24} color="#16a34a" />
          <span>GreenLearnAI</span>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(({ to, icon: Icon, label, exact }, index) => (
            <NavLink key={`${to}-${label}-${index}`} to={to} end={exact} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="avatar-circle">{displayName?.[0]?.toUpperCase() || 'U'}</div>
            <div>
              <p className="user-name">{displayName}</p>
              <p className="user-email">{displayMeta}</p>
            </div>
          </div>
          <button onClick={() => { signOut(); navigate('/login'); }} className="logout-btn" title="Выйти">
            <LogOut size={18} />
          </button>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
