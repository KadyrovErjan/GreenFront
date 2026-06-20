import { classLeaderboard } from '../data/platformMock';
import { PageHeader, SimpleTable } from '../components/PlatformComponents';

export default function SchoolLeaderboard() {
  return (
    <div>
      <PageHeader title="Рейтинг класса" subtitle="Соревнование классов внутри школы по GreenPoints и миссиям" />
      <SimpleTable columns={[
        { key: 'rank', label: '#' },
        { key: 'name', label: 'Класс' },
        { key: 'points', label: 'GreenPoints' },
        { key: 'missions', label: 'Миссии' },
      ]} rows={classLeaderboard} />
    </div>
  );
}
