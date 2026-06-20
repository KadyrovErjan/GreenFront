import { ecoTerritories } from '../data/platformMock';
import { PageHeader, StatusBadge } from '../components/PlatformComponents';

export default function EcoMap() {
  return (
    <div>
      <PageHeader title="Эко-карта Кыргызстана" subtitle="Каждая школа отвечает за свою территорию: двор, улицу, парк, район" />
      <div className="eco-map-mock">
        {ecoTerritories.slice(0, 5).map(t => (
          <div className="eco-map-pin" key={t.title}>
            <b>{t.title}</b>
            <small>{t.district}</small>
            <small style={{ marginTop: 6 }}>{t.impact}</small>
            <div style={{ marginTop: 8 }}><StatusBadge value={t.status} /></div>
          </div>
        ))}
      </div>
      <div className="platform-list" style={{ marginTop: 24 }}>
        {ecoTerritories.map(t => (
          <div className="platform-list-item" key={t.title}>
            <strong>📍</strong>
            <span><b>{t.title}</b> — {t.district}. {t.impact}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
