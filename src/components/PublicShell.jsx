import { Link } from 'react-router-dom';
import { Leaf, LogIn } from 'lucide-react';

export default function PublicShell({ children }) {
  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <Link to="/landing" className="landing-brand"><Leaf size={28} /> GreenLearnAI</Link>
        <div className="platform-actions">
          <Link to="/landing" className="btn btn-secondary">О платформе</Link>
          <Link to="/login" className="btn btn-primary"><LogIn size={16} /> Войти</Link>
        </div>
      </nav>
      <main className="landing-main">{children}</main>
    </div>
  );
}
