import { Link } from 'react-router-dom';
import { Leaf, LogIn, Rocket, Trophy } from 'lucide-react';
import { audience, platformStats, problems, solutionSteps } from '../data/platformMock';
import { InfoCard, MetricCard } from '../components/PlatformComponents';

export default function Landing() {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="landing-brand"><Leaf size={28} /> GreenLearnAI</div>
        <div className="platform-actions">
          <Link to="/national-leaderboard" className="btn btn-secondary"><Trophy size={16} /> Рейтинг школ</Link>
          <Link to="/login" className="btn btn-secondary"><LogIn size={16} /> Войти</Link>
          <Link to="/register" className="btn btn-primary"><Rocket size={16} /> Начать</Link>
        </div>
      </nav>
      <main className="landing-main">
        <section className="platform-hero">
          <span className="platform-eyebrow" style={{ color: '#dcfce7' }}>Кыргызстан через 10 лет</span>
          <h1>Учись, делай добро, меняй мир.</h1>
          <p>
            Каждая школа отвечает за свой район. Каждый класс следит за своей улицей.
            Каждый ребёнок знает: посадить дерево, убрать мусор, помочь родителям — это вклад в будущее страны.
          </p>
          <p style={{ marginTop: 14 }}>
            GreenLearnAI — платформа с AI ассистентом, которая превращает обучение, экологию и добрые дела в игру с реальными наградами.
          </p>
          <div className="platform-hero-actions">
            <Link to="/register" className="btn btn-primary"><Rocket size={16} /> Начать</Link>
            <Link to="/school-challenges" className="btn btn-secondary"><Trophy size={16} /> Соревнования школ</Link>
            <Link to="/national-leaderboard" className="btn btn-secondary"><Trophy size={16} /> Рейтинг школ</Link>
          </div>
        </section>
        <section className="platform-section">
          <div className="grid-4">
            <MetricCard label="Школы" value={platformStats.nationalSchools} note="в рейтинге" />
            <MetricCard label="Дети" value="24K" note="выполняют миссии" tone="blue" />
            <MetricCard label="GreenPoints" value="2.8M" note="за реальные дела" tone="amber" />
            <MetricCard label="Чистые зоны" value={platformStats.cleanZones} note="на эко-карте" />
          </div>
        </section>
        <section className="platform-section">
          <h2 className="platform-section-title">Проблемы, которые мы решаем</h2>
          <div className="grid-3">
            {problems.map((problem, index) => (
              <InfoCard key={problem} eyebrow={`Проблема ${index + 1}`} title={problem} text="GreenLearnAI переводит внимание ребёнка из экрана в осознанное действие." />
            ))}
          </div>
        </section>
        <section className="platform-section">
          <h2 className="platform-section-title">Как работает AI ассистент</h2>
          <div className="platform-list">
            {solutionSteps.map((step, index) => (
              <div className="platform-list-item" key={step}><strong>{index + 1}</strong><span>{step}</span></div>
            ))}
          </div>
        </section>
        <section className="platform-section">
          <h2 className="platform-section-title">Для кого платформа</h2>
          <div className="grid-auto">
            {audience.map(item => <InfoCard key={item.title} title={item.title} text={item.text} />)}
          </div>
        </section>
        <section className="platform-section">
          <div className="platform-card" style={{ background: 'linear-gradient(135deg, #f0fdf4, #e0f2fe)' }}>
            <span className="platform-eyebrow">Почему это нужно Кырgyzstanу</span>
            <h3 style={{ fontSize: 28 }}>GreenLearnAI — национальная система воспитания экологичного поколения.</h3>
            <p>Школы соревнуются в рейтинге, классы очищают районы, а эко-карта показывает общий вклад всей страны.</p>
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        Чистая страна начинается с ребёнка, который понял: я тоже отвечаю за этот мир.
      </footer>
    </div>
  );
}
