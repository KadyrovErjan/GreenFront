import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { buildMissionSuggestion } from '../store/api';
import { PageHeader } from '../components/PlatformComponents';

export default function MissionBuilder() {
  const [goal, setGoal] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!goal.trim()) return;
    setLoading(true);
    try {
      const { data } = await buildMissionSuggestion(goal);
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="Конструктор миссий" subtitle="Опишите цель — AI ассистент предложит миссию, баллы и тип подтверждения" />
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="form-group">
          <label className="form-label">Цель или идея</label>
          <textarea className="form-textarea" placeholder="Например: 7 класс, эко-субботник, развитие речи..." value={goal} onChange={e => setGoal(e.target.value)} />
        </div>
        <button type="button" className="btn btn-primary" onClick={generate} disabled={loading}>
          <Sparkles size={16} /> {loading ? 'AI ассистент думает...' : 'Сгенерировать миссию'}
        </button>
      </div>
      {result && (
        <div className="mission-builder-result">
          <span className="platform-eyebrow">Предложение AI ассистента</span>
          <h3>{result.title}</h3>
          <p>{result.description}</p>
          <p><strong>Категория:</strong> {result.category} · <strong>Баллы:</strong> {result.points} · <strong>Тип:</strong> {result.proofType}</p>
          <p style={{ marginTop: 12 }}>{result.explanation}</p>
        </div>
      )}
    </div>
  );
}
