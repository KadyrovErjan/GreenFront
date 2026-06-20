import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getDiary, saveDiary } from '../store/api';

export default function Diary() {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState('');

  const load = () => getDiary().then(r => setEntries(r.data));
  useEffect(() => { load(); }, []);

  const submit = async () => {
    if (!text.trim()) return;
    await saveDiary(text);
    toast.success('Запись сохранена — AI ассистент оценил прогресс!');
    setText('');
    load();
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Голосовой дневник</h1>
        <p className="page-subtitle">Расскажи о добром деле — AI ассистент отметит твой прогресс</p>
      </div>
      <div className="card" style={{ marginBottom: 24 }}>
        <textarea className="form-textarea" placeholder="Сегодня я..." value={text} onChange={e => setText(e.target.value)} />
        <button type="button" className="btn btn-primary" style={{ marginTop: 12 }} onClick={submit}>Сохранить</button>
      </div>
      {entries.map(e => (
        <div className="card" key={e.id} style={{ marginBottom: 12 }}>
          <p>{e.text}</p>
          <div className="diary-feedback" style={{ marginTop: 10 }}>{e.ai_feedback}</div>
        </div>
      ))}
    </div>
  );
}
