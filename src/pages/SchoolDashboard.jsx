import { Link } from 'react-router-dom';
import { BarChart2, Leaf, Star, Trophy } from 'lucide-react';
import { schoolSummary } from '../data/platformMock';
import { GpExplainer, PageHeader, StatCard } from '../components/PlatformComponents';

export default function SchoolDashboard() {
  return (
    <div>
      <PageHeader title={schoolSummary.name} subtitle="B2B кабинет школы: баланс, классы, эко-вклад и рейтинг." actions={<Link to="/school/wallet" className="btn btn-primary">GreenPoints</Link>} />
      <GpExplainer />
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard icon={<Star size={22} />} value={schoolSummary.balance} label="Баланс GP" tone="amber" />
        <StatCard icon={<Trophy size={22} />} value={`#${schoolSummary.rank}`} label="Место в рейтинге" tone="red" />
        <StatCard icon={<Leaf size={22} />} value={schoolSummary.ecoMissions} label="Эко-миссий" />
        <StatCard icon={<Trophy size={22} />} value={schoolSummary.students} label="Учеников" tone="blue" />
      </div>
      <div className="impact-band">
        <div className="impact-title">Вклад школы в район</div>
        <div className="impact-grid">
          <div className="impact-item"><div className="impact-value">{schoolSummary.goodDeeds}</div><div className="impact-label">добрых дел</div></div>
          <div className="impact-item"><div className="impact-value">{schoolSummary.trees}</div><div className="impact-label">деревьев</div></div>
          <div className="impact-item"><div className="impact-value">{schoolSummary.trashKg}<span className="impact-unit"> кг</span></div><div className="impact-label">мусора</div></div>
          <div className="impact-item"><div className="impact-value">{schoolSummary.co2Kg}<span className="impact-unit"> кг</span></div><div className="impact-label">CO₂</div></div>
        </div>
      </div>
      <div className="grid-3">
        <Link to="/school-challenges" className="platform-card-link"><div className="platform-card"><Trophy size={24} color="var(--warning)" /><h3>Соревнования</h3><p>Межшкольные челленджи и эко-баттлы.</p></div></Link>
        <Link to="/national-leaderboard" className="platform-card-link"><div className="platform-card"><BarChart2 size={24} color="var(--info)" /><h3>Рейтинг школ</h3><p>Национальный рейтинг Кыргызстана.</p></div></Link>
        <Link to="/eco-map" className="platform-card-link"><div className="platform-card"><Leaf size={24} color="var(--green)" /><h3>Эко-карта</h3><p>Территории ответственности школ.</p></div></Link>
      </div>
    </div>
  );
}
