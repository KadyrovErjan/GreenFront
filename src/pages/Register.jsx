import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Baby, GraduationCap, Leaf, School, Users } from 'lucide-react';
import { register, getSchools } from '../store/api';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { id: 'parent', label: 'Родитель', icon: Users },
  { id: 'child', label: 'Ребёнок', icon: Baby },
  { id: 'teacher', label: 'Учитель', icon: School },
  { id: 'student', label: 'Студент', icon: GraduationCap },
];

export default function Register() {
  const [role, setRole] = useState('parent');
  const [schools, setSchools] = useState([]);
  const [form, setForm] = useState({ email: '', username: '', gender: '', password: '', password2: '', age: 10, school_id: '', class_name: '' });
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getSchools().then(r => setSchools(r.data)).catch(() => {});
  }, []);

  const handle = async (e) => {
    e.preventDefault();
    if (form.password !== form.password2) return toast.error('Пароли не совпадают');
    if (role === 'parent' && !form.gender) return toast.error('Укажите пол');
    if ((role === 'teacher' || role === 'student') && !form.school_id) return toast.error('Выберите школу');
    if ((role === 'teacher' || role === 'student') && !form.class_name.trim()) return toast.error('Укажите класс или группу');
    setLoading(true);
    try {
      const { data } = await register({
        ...form,
        role,
        ...(role === 'child' && { age: Number(form.age) }),
      });
      signIn({ access: data.access, refresh: data.refresh }, data.user);
      toast.success('Аккаунт создан!');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  const f = (field) => ({ value: form[field], onChange: e => setForm({ ...form, [field]: e.target.value }) });

  const nameLabels = { parent: 'Имя родителя', child: 'Имя ребёнка', teacher: 'ФИО учителя', student: 'ФИО студента' };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 480 }}>
        <div className="auth-logo"><Leaf size={28} /> GreenLearnAI</div>
        <p className="auth-subtitle">Регистрация на платформе</p>

        <div className="role-picker" style={{ flexWrap: 'wrap' }}>
          {ROLES.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" className={`role-option ${role === id ? 'active' : ''}`} onClick={() => setRole(id)} style={{ minWidth: 'calc(50% - 6px)' }}>
              <Icon size={22} /><span>{label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handle}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="example@mail.com" {...f('email')} required />
          </div>
          <div className="form-group">
            <label className="form-label">{nameLabels[role]}</label>
            <input className="form-input" type="text" placeholder="Ваше имя" {...f('username')} required />
          </div>
          {role === 'parent' && (
            <div className="form-group">
              <label className="form-label">Пол</label>
              <select className="form-select" {...f('gender')} required>
                <option value="" disabled>Выберите пол</option>
                <option value="female">Женский</option>
                <option value="male">Мужской</option>
                <option value="other">Другое</option>
              </select>
            </div>
          )}
          {role === 'child' && (
            <div className="form-group">
              <label className="form-label">Возраст</label>
              <input className="form-input" type="number" min={2} max={17} {...f('age')} required />
            </div>
          )}
          {(role === 'teacher' || role === 'student') && (
            <>
              <div className="form-group">
                <label className="form-label">Школа / ВУЗ</label>
                <select className="form-select" {...f('school_id')} required>
                  <option value="" disabled>Выберите учебное заведение</option>
                  {schools.map(s => <option key={s.id} value={s.id}>{s.name} ({s.city})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">{role === 'teacher' ? 'Класс (например 7-Б)' : 'Группа / класс'}</label>
                <input className="form-input" type="text" placeholder="7-Б" {...f('class_name')} required />
              </div>
            </>
          )}
          <div className="form-group">
            <label className="form-label">Пароль</label>
            <input className="form-input" type="password" placeholder="минимум 8 символов" {...f('password')} required minLength={8} />
          </div>
          <div className="form-group">
            <label className="form-label">Повторите пароль</label>
            <input className="form-input" type="password" {...f('password2')} required />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? 'Создание...' : 'Зарегистрироваться'}
          </button>
        </form>
        <p className="auth-footer">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      </div>
    </div>
  );
}
