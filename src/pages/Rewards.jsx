import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getRewards, redeemReward, getRedemptions } from '../store/api';
import { useAuth } from '../context/AuthContext';

export default function Rewards() {
  const { user, refreshUser } = useAuth();
  const [rewards, setRewards] = useState([]);
  const [redemptions, setRedemptions] = useState([]);
  const balance = user?.child_profile?.points_balance ?? user?.student_profile?.points_balance ?? 0;

  useEffect(() => {
    getRewards().then(r => setRewards(r.data));
    getRedemptions().then(r => setRedemptions(r.data));
  }, []);

  const redeem = async (id) => {
    try {
      const { data } = await redeemReward(id);
      toast.success(`Купон: ${data.code}`);
      refreshUser();
      getRedemptions().then(r => setRedemptions(r.data));
    } catch (err) {
      toast.error(err.message || 'Ошибка');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Магазин наград</h1>
        <p className="page-subtitle">Обменивай GreenPoints на реальные призы</p>
      </div>
      <div className="balance-badge" style={{ marginBottom: 24 }}>⭐ {balance} GreenPoints</div>
      <div className="grid-auto" style={{ marginBottom: 32 }}>
        {rewards.map(r => (
          <div className="card reward-card" key={r.id}>
            <div className="reward-icon">{r.icon}</div>
            <div className="reward-partner">{r.partner}</div>
            <h3>{r.title}</h3>
            <p style={{ color: 'var(--warning)', fontWeight: 700, margin: '12px 0' }}>{r.cost_points} GP</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => redeem(r.id)} disabled={balance < r.cost_points}>Обменять</button>
          </div>
        ))}
      </div>
      {redemptions.length > 0 && (
        <>
          <h2 className="card-title" style={{ marginBottom: 12 }}>Мои купоны</h2>
          <div className="grid-auto">
            {redemptions.map(r => (
              <div className="card" key={r.id}>
                <strong>{r.reward_title}</strong>
                <div className="coupon-code" style={{ marginTop: 8 }}>{r.code}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
