import { schoolClasses, classLeaderboard } from '../data/platformMock';
import { PageHeader, SimpleTable } from '../components/PlatformComponents';

export default function SchoolClasses() {
  return (
    <div>
      <PageHeader title="Классы школы" subtitle="Распределение GreenPoints и рейтинг классов" />
      <SimpleTable columns={[
        { key: 'name', label: 'Класс' },
        { key: 'teacher', label: 'Классный руководитель' },
        { key: 'students', label: 'Учеников' },
        { key: 'balance', label: 'GP баланс' },
        { key: 'rank', label: 'Место' },
      ]} rows={schoolClasses} />
      <h2 className="platform-section-title" style={{ marginTop: 28 }}>Рейтинг классов</h2>
      <SimpleTable columns={[
        { key: 'rank', label: '#' },
        { key: 'name', label: 'Класс' },
        { key: 'points', label: 'GP' },
        { key: 'missions', label: 'Миссии' },
      ]} rows={classLeaderboard} />
    </div>
  );
}
