import { teacherSubmissions } from '../data/platformMock';
import { PageHeader, SimpleTable, StatusBadge } from '../components/PlatformComponents';

export default function TeacherSubmissions() {
  return (
    <div>
      <PageHeader title="Проверка отчётов" subtitle="Фото, ответ AI ассистента и статус — approve/reject" />
      <SimpleTable columns={[
        { key: 'student', label: 'Ученик' },
        { key: 'mission', label: 'Миссия' },
        { key: 'status', label: 'Статус', render: row => <StatusBadge value={row.status} /> },
        { key: 'points', label: 'GP' },
        { key: 'feedback', label: 'Ответ AI ассистента' },
      ]} rows={teacherSubmissions} />
    </div>
  );
}
