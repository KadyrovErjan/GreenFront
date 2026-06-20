import { teacherStudents } from '../data/platformMock';
import { PageHeader, SimpleTable } from '../components/PlatformComponents';

export default function TeacherStudents() {
  return (
    <div>
      <PageHeader title="Ученики класса" subtitle="Прогресс, баллы и активность каждого ученика" />
      <SimpleTable columns={[
        { key: 'rank', label: '#', render: (_, i) => i + 1 },
        { key: 'name', label: 'Ученик' },
        { key: 'points', label: 'GreenPoints' },
        { key: 'streak', label: 'Streak' },
        { key: 'level', label: 'Уровень' },
        { key: 'missions', label: 'Миссий' },
      ]} rows={teacherStudents} />
    </div>
  );
}
