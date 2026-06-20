import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Star } from 'lucide-react';
import { getMissions, createSubmission } from '../store/api';
import { useAuth } from '../context/AuthContext';

export default function ChildTasks() {
  const [missions, setMissions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const { refreshUser } = useAuth();

  useEffect(() => {
    getMissions().then(r => setMissions(r.data)).finally(() => setLoading(false));
  }, []);

  const submit = async (mission, withPhoto) => {
    try {
      await createSubmission({ mission_id: mission.id, text, photo: withPhoto ? 'mock_photo' : null });
      toast.success(withPhoto ? 'Отправлено на проверку AI ассистентом!' : 'Задание отправлено!');
      setSelected(null);
      setText('');
      setTimeout(() => refreshUser(), 2500);
    } catch {
      toast.error('Ошибка отправки');
    }
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Мои задания</h1>
        <p className="page-subtitle">Выполни задание и расскажи AI ассистенту о результате</p>
      </div>
      <div className="grid-auto">
        {missions.map(m => (
          <div className="mission-card" key={m.id}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{m.icon}</div>
            <div className="mission-title">{m.title}</div>
            <div className="mission-desc">{m.description}</div>
            <div className="mission-meta">
              <span className={`badge badge-${m.difficulty}`}>{m.difficulty}</span>
              <span className="points-badge"><Star size={14} /> {m.points} GP</span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setSelected(m)}>Выполнить</button>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">{selected.title}</h2>
            <p style={{ marginBottom: 16, color: 'var(--text-muted)' }}>{selected.description}</p>
            <div className="form-group">
              <label className="form-label">Твой ответ</label>
              <textarea className="form-textarea" value={text} onChange={e => setText(e.target.value)} placeholder="Расскажи, что сделал..." />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setSelected(null)}>Отмена</button>
              <button type="button" className="btn btn-secondary" onClick={() => submit(selected, false)}>Отправить текст</button>
              <button type="button" className="btn btn-primary" onClick={() => submit(selected, true)}>Отправить с фото</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
