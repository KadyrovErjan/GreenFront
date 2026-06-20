import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Children from './pages/Children';
import Submissions from './pages/Submissions';
import ConnectChild from './pages/ConnectChild';
import AIChat from './pages/AIChat';
import Rewards from './pages/Rewards';
import ParentStats from './pages/ParentStats';
import MissionBuilder from './pages/MissionBuilder';
import ChildHome from './pages/ChildHome';
import ChildTasks from './pages/ChildTasks';
import ChildSubmissions from './pages/ChildSubmissions';
import Achievements from './pages/Achievements';
import Diary from './pages/Diary';
import Passport from './pages/Passport';
import Stats from './pages/Stats';
import TeacherDashboard from './pages/TeacherDashboard';
import TeacherStudents from './pages/TeacherStudents';
import TeacherMissions from './pages/TeacherMissions';
import TeacherSubmissions from './pages/TeacherSubmissions';
import SchoolDashboard from './pages/SchoolDashboard';
import SchoolClasses from './pages/SchoolClasses';
import SchoolWallet from './pages/SchoolWallet';
import SchoolLeaderboard from './pages/SchoolLeaderboard';
import SchoolChallenges from './pages/SchoolChallenges';
import ChallengeDetail from './pages/ChallengeDetail';
import NationalLeaderboard from './pages/NationalLeaderboard';
import EcoMap from './pages/EcoMap';
import StudentDashboard, { StudentMissions } from './pages/StudentDashboard';
import StudentPassport from './pages/StudentPassport';
import BrandPartnerDashboard, { BrandMissions, BrandRewardsPage } from './pages/BrandDashboard';
import PublicShell from './components/PublicShell';

function PublicPage({ children }) {
  return <PublicShell>{children}</PublicShell>;
}

function LoadingScreen() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div className="spinner" />
    </div>
  );
}

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (user) return <Navigate to="/" replace />;
  return children;
}

function RoleRoute({ roles, children }) {
  const { user } = useAuth();
  return roles.includes(user?.role) ? children : <Navigate to="/" replace />;
}

function RoleHome() {
  const { user } = useAuth();
  const role = user?.role;
  if (role === 'child') return <ChildHome />;
  if (role === 'teacher') return <TeacherDashboard />;
  if (role === 'school_admin') return <SchoolDashboard />;
  if (role === 'student') return <StudentDashboard />;
  if (role === 'brand_partner') return <BrandPartnerDashboard />;
  return <Dashboard />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/landing" element={<Landing />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      {/* Публичные демо-страницы */}
      <Route path="/national-leaderboard" element={<PublicPage><NationalLeaderboard /></PublicPage>} />
      <Route path="/school-challenges" element={<PublicPage><SchoolChallenges /></PublicPage>} />
      <Route path="/challenges/:id" element={<PublicPage><ChallengeDetail /></PublicPage>} />

      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<RoleHome />} />

        <Route path="children" element={<RoleRoute roles={['parent']}><Children /></RoleRoute>} />
        <Route path="submissions" element={<RoleRoute roles={['parent']}><Submissions /></RoleRoute>} />
        <Route path="connect-child" element={<RoleRoute roles={['parent']}><ConnectChild /></RoleRoute>} />
        <Route path="psychologist" element={<RoleRoute roles={['parent']}><AIChat variant="parent-psychologist" /></RoleRoute>} />
        <Route path="parent-rewards" element={<RoleRoute roles={['parent']}><Rewards /></RoleRoute>} />
        <Route path="parent-stats" element={<RoleRoute roles={['parent']}><ParentStats /></RoleRoute>} />
        <Route path="mission-builder" element={<RoleRoute roles={['parent', 'teacher', 'school_admin']}><MissionBuilder /></RoleRoute>} />

        <Route path="my-tasks" element={<RoleRoute roles={['child']}><ChildTasks /></RoleRoute>} />
        <Route path="my-submissions" element={<RoleRoute roles={['child']}><ChildSubmissions /></RoleRoute>} />
        <Route path="rewards" element={<RoleRoute roles={['child', 'student']}><Rewards /></RoleRoute>} />
        <Route path="achievements" element={<RoleRoute roles={['child']}><Achievements /></RoleRoute>} />
        <Route path="diary" element={<RoleRoute roles={['child']}><Diary /></RoleRoute>} />
        <Route path="passport" element={<RoleRoute roles={['child']}><Passport /></RoleRoute>} />
        <Route path="chat" element={<RoleRoute roles={['child']}><AIChat variant="child" /></RoleRoute>} />
        <Route path="stats" element={<RoleRoute roles={['child']}><Stats /></RoleRoute>} />

        <Route path="teacher/students" element={<RoleRoute roles={['teacher']}><TeacherStudents /></RoleRoute>} />
        <Route path="teacher/missions" element={<RoleRoute roles={['teacher']}><TeacherMissions /></RoleRoute>} />
        <Route path="teacher/submissions" element={<RoleRoute roles={['teacher']}><TeacherSubmissions /></RoleRoute>} />

        <Route path="school/classes" element={<RoleRoute roles={['school_admin']}><SchoolClasses /></RoleRoute>} />
        <Route path="school/wallet" element={<RoleRoute roles={['school_admin']}><SchoolWallet /></RoleRoute>} />
        <Route path="school/leaderboard" element={<RoleRoute roles={['school_admin', 'teacher']}><SchoolLeaderboard /></RoleRoute>} />

        <Route path="student/missions" element={<RoleRoute roles={['student']}><StudentMissions /></RoleRoute>} />
        <Route path="student/rewards" element={<RoleRoute roles={['student']}><Rewards /></RoleRoute>} />
        <Route path="student/passport" element={<RoleRoute roles={['student']}><StudentPassport /></RoleRoute>} />

        <Route path="eco-map" element={<RoleRoute roles={['school_admin', 'teacher']}><EcoMap /></RoleRoute>} />

        <Route path="brand/missions" element={<RoleRoute roles={['brand_partner']}><BrandMissions /></RoleRoute>} />
        <Route path="brand/rewards" element={<RoleRoute roles={['brand_partner']}><BrandRewardsPage /></RoleRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  useEffect(() => {
    document.title = 'GreenLearnAI';
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
