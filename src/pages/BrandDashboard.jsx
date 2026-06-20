import { brandMissions, brandRewards, brandSummary } from '../data/platformMock';
import { PageHeader, SimpleTable, StatCard } from '../components/PlatformComponents';
import { Gift, ListChecks, Star, Users } from 'lucide-react';

export default function BrandPartnerDashboard() {
  return (
    <div>
      <PageHeader title={brandSummary.brand} subtitle="Партнёрские миссии и купоны GreenLearnAI" />
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={<ListChecks size={22} />} value={brandSummary.activeMissions} label="Активных миссий" />
        <StatCard icon={<Star size={22} />} value={brandSummary.completed} label="Выполнено" tone="amber" />
        <StatCard icon={<Gift size={22} />} value={brandSummary.couponsIssued} label="Купонов" tone="blue" />
        <StatCard icon={<Users size={22} />} value={`${(brandSummary.reach / 1000).toFixed(1)}K`} label="Охват" tone="red" />
      </div>
      <p className="platform-note">{brandSummary.impact}</p>
    </div>
  );
}

export function BrandMissions() {
  return (
    <div>
      <PageHeader title="Брендовые миссии" subtitle="Миссии с наградами от партнёров" />
      <SimpleTable columns={[
        { key: 'title', label: 'Миссия' },
        { key: 'description', label: 'Описание' },
        { key: 'points', label: 'GP' },
        { key: 'reward', label: 'Награда' },
      ]} rows={brandMissions} />
    </div>
  );
}

export function BrandRewardsPage() {
  return (
    <div>
      <PageHeader title="Купоны партнёра" subtitle="Награды для обмена GreenPoints" />
      <SimpleTable columns={[
        { key: 'title', label: 'Купон' },
        { key: 'cost', label: 'GP' },
        { key: 'claimed', label: 'Использовано' },
        { key: 'limit', label: 'Лимит' },
      ]} rows={brandRewards} />
    </div>
  );
}
