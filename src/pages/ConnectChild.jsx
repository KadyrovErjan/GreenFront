import { useEffect, useState } from 'react';
import { getFamilyCode } from '../store/api';
import { PageHeader } from '../components/PlatformComponents';

export default function ConnectChild() {
  const [code, setCode] = useState('...');

  useEffect(() => {
    getFamilyCode().then(r => setCode(r.data.code));
  }, []);

  return (
    <div>
      <PageHeader title="Семейный код" subtitle="Ребёнок вводит этот код при регистрации или входе" />
      <div className="invite-main-card">
        <div className="family-code-box">
          <div className="family-code">{code}</div>
          <div className="family-code-note">Код действует 3 дня (демо)</div>
        </div>
        <div className="connect-flow">
          <div><strong>1</strong><span>Ребёнок регистрируется как «Ребёнок»</span></div>
          <div><strong>2</strong><span>Вводит семейный код</span></div>
          <div><strong>3</strong><span>Аккаунт автоматически связывается с родителем</span></div>
        </div>
      </div>
    </div>
  );
}
