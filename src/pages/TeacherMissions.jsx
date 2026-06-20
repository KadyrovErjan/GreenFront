import { Link } from 'react-router-dom';
import { teacherMissionExamples } from '../data/platformMock';
import { PageHeader, SimpleTable } from '../components/PlatformComponents';

export default function TeacherMissions() {
  return (
    <div>
      <PageHeader title="Миссии класса" subtitle="Задания для учеников с проверкой AI ассистентом и учителем" actions={<Link to="/mission-builder" className="btn btn-primary">Конструктор миссий</Link>} />
      <SimpleTable columns={[
        { key: 'title', label: 'Задание' },
        { key: 'category', label: 'Категория' },
        { key: 'points', label: 'GP' },
        { key: 'proofType', label: 'Подтверждение' },
      ]} rows={teacherMissionExamples} />
      <div className="platform-card" style={{ marginTop: 24 }}>
        <span className="platform-eyebrow">Конструктор миссий</span>
        <h3>Создай задание с помощью AI ассистента</h3>
        <p>Напиши цель — AI ассистент предложит title, description, points и тип подтверждения.</p>
        <Link to="/mission-builder" className="btn btn-secondary" style={{ marginTop: 16 }}>Открыть конструктор</Link>
      </div>
    </div>
  );
}
