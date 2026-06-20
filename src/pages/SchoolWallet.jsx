import toast from 'react-hot-toast';
import { walletPackages, walletTransactions } from '../data/platformMock';
import { GpExplainer, PageHeader, SimpleTable } from '../components/PlatformComponents';

export default function SchoolWallet() {
  return (
    <div>
      <PageHeader title="GreenPoints школы" subtitle="Покупка пакетов и распределение между классами" />
      <GpExplainer />
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {walletPackages.map(p => (
          <div className="platform-card" key={p.name}>
            <span className="platform-eyebrow">{p.name}</span>
            <h3>{p.points.toLocaleString()} GP</h3>
            <p>{p.price}</p>
            <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => toast.success(`Пакет ${p.name} добавлен (демо)`)}>Купить</button>
          </div>
        ))}
      </div>
      <SimpleTable columns={[
        { key: 'date', label: 'Дата' },
        { key: 'description', label: 'Операция' },
        { key: 'amount', label: 'GP', render: row => <span style={{ color: row.amount > 0 ? 'var(--green)' : 'var(--danger)' }}>{row.amount > 0 ? '+' : ''}{row.amount}</span> },
      ]} rows={walletTransactions} />
    </div>
  );
}
