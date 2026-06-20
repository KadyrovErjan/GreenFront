import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getSubmissions, approveSubmission, rejectSubmission } from '../store/api';
import { PageHeader, SimpleTable, StatusBadge } from '../components/PlatformComponents';

export default function Submissions() {
  const [subs, setSubs] = useState([]);

  const load = () => getSubmissions().then(r => setSubs(r.data));
  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    await approveSubmission(id);
    toast.success('Одобрено');
    load();
  };
  const reject = async (id) => {
    await rejectSubmission(id);
    toast.success('Отклонено');
    load();
  };

  return (
    <div>
      <PageHeader title="Отчёты детей" subtitle="Проверка заданий с ответами AI ассистента" />
      <SimpleTable columns={[
        { key: 'child_name', label: 'Ребёнок' },
        { key: 'mission_title', label: 'Задание' },
        { key: 'status', label: 'Статус', render: row => <StatusBadge value={row.status} /> },
        { key: 'ai_feedback', label: 'AI ассистент' },
        { key: 'actions', label: '', render: row => row.status === 'pending' ? (
          <div className="actions">
            <button type="button" className="btn btn-success btn-sm" onClick={() => approve(row.id)}>✓</button>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => reject(row.id)}>✗</button>
          </div>
        ) : null },
      ]} rows={subs} />
    </div>
  );
}
