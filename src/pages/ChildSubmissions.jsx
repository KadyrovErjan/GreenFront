import { useEffect, useState } from 'react';
import { getSubmissions } from '../store/api';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/PlatformComponents';

export default function ChildSubmissions() {
  const { user } = useAuth();
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSubmissions(user?.id).then(r => setSubs(r.data)).finally(() => setLoading(false));
  }, [user?.id]);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Мои отчёты</h1>
        <p className="page-subtitle">Фото выполненных заданий и ответы AI ассистента</p>
      </div>
      {subs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📸</div>
          <div className="empty-title">Пока нет отчётов</div>
          <p>Выполни задание — AI ассистент проверит автоматически</p>
        </div>
      ) : (
        <div className="grid-auto">
          {subs.map(s => (
            <div className="card" key={s.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <strong>{s.mission_title}</strong>
                <StatusBadge value={s.status} />
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.ai_feedback}</p>
              {s.points_awarded > 0 && <p style={{ marginTop: 8, color: 'var(--green)', fontWeight: 700 }}>+{s.points_awarded} GP</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
