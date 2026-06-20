import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { schoolChallenges } from '../data/platformMock';
import { PageHeader, ProgressBar, StatusBadge } from '../components/PlatformComponents';
import { joinChallenge } from '../store/api';
import { useAuth } from '../context/AuthContext';

export default function SchoolChallenges() {
  const { user } = useAuth();

  const handleJoin = async (challengeId) => {
    if (!user) {
      toast.error('Войдите как школа, учитель или студент');
      return;
    }
    try {
      await joinChallenge(challengeId, user?.school_id || 's12');
      toast.success('Школа участвует в соревновании!');
    } catch {
      toast.error('Не удалось присоединиться');
    }
  };

  return (
    <div>
      <PageHeader
        title="Соревнования между школами"
        subtitle="GreenLearnAI превращает экологию в соревнование между школами. Класс убирает двор — школа поднимается в рейтинге — район становится чище."
      />
      <div className="grid-auto">
        {schoolChallenges.map(challenge => (
          <div className="platform-card challenge-card" key={challenge.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="platform-eyebrow">До конца: {challenge.endsIn}</span>
              <StatusBadge value={challenge.status} />
            </div>
            <h3>{challenge.title}</h3>
            <p>{challenge.description}</p>
            <div className="challenge-meta">
              <span>{challenge.dates}</span>
              <span>{challenge.schools} школ</span>
              <span>{challenge.prize}</span>
            </div>
            <ProgressBar value={challenge.progress} />
            <div className="platform-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => handleJoin(challenge.id)}>Участвовать</button>
              <Link to={`/challenges/${challenge.id}`} className="btn btn-secondary btn-sm">Подробнее</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
