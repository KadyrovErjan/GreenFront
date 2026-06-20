import { getDb, saveDb, uid } from './db';

const SESSION_KEY = 'greenlearn_session';

function delay(ms = 120) {
  return new Promise(r => setTimeout(r, ms));
}

function publicUser(u) {
  const { password, ...rest } = u;
  return rest;
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSession(userId) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ userId, access: `mock_${userId}`, refresh: `refresh_${userId}` }));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export async function login({ email, password }) {
  await delay();
  const db = getDb();
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) throw { message: 'Неверный email или пароль' };
  setSession(user.id);
  return { data: { access: `mock_${user.id}`, refresh: `refresh_${user.id}`, user: publicUser(user) } };
}

export async function register(payload) {
  await delay();
  const db = getDb();
  if (db.users.some(u => u.email.toLowerCase() === payload.email.toLowerCase())) {
    throw { message: 'Email уже зарегистрирован' };
  }
  if (payload.password !== payload.password2) throw { message: 'Пароли не совпадают' };

  const user = {
    id: uid(),
    email: payload.email,
    password: payload.password,
    username: payload.username,
    role: payload.role,
    gender: payload.gender || null,
    age: payload.age || null,
    school_id: payload.school_id || null,
    class_name: payload.class_name || null,
    child_profile: null,
    teacher_profile: null,
    student_profile: null,
    parent_id: null,
  };

  const school = db.schools.find(s => s.id === payload.school_id);

  if (payload.role === 'child') {
    user.child_profile = {
      id: uid(),
      name: payload.username,
      age: Number(payload.age) || 10,
      connection_code: String(Math.floor(100000 + Math.random() * 900000)),
      total_points: 0,
      spent_points: 0,
      points_balance: 0,
      level: 1,
      streak_days: 0,
    };
  }
  if (payload.role === 'teacher') {
    user.teacher_profile = {
      school: school?.name || 'Школа',
      className: payload.class_name || '',
    };
  }
  if (payload.role === 'student') {
    user.student_profile = {
      total_points: 0,
      spent_points: 0,
      points_balance: 0,
      level: 1,
      streak_days: 0,
      school_name: school?.name || 'Школа',
      class_name: payload.class_name || '',
    };
  }

  db.users.push(user);
  if (payload.role === 'parent') {
    db.familyCodes[user.id] = `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${Math.floor(100 + Math.random() * 900)}`;
  }
  saveDb(db);
  setSession(user.id);
  return { data: { access: `mock_${user.id}`, refresh: `refresh_${user.id}`, user: publicUser(user) } };
}

export async function getMe() {
  await delay(50);
  const session = getSession();
  if (!session) throw { message: 'Unauthorized' };
  const db = getDb();
  const user = db.users.find(u => u.id === session.userId);
  if (!user) throw { message: 'Unauthorized' };
  return { data: publicUser(user) };
}

export async function getDashboard() {
  await delay();
  const session = getSession();
  const db = getDb();
  const parent = db.users.find(u => u.id === session?.userId);
  const children = db.users.filter(u => u.parent_id === parent?.id && u.role === 'child').map(u => ({
    child: u.child_profile,
    achievements_count: db.achievements.filter(a => a.unlocked).length,
  }));
  const demoChild = db.users.find(u => u.id === 'u_child');
  const allChildren = children.length ? children : demoChild ? [{ child: demoChild.child_profile, achievements_count: 2 }] : [];
  return {
    data: {
      children: allChildren,
      impact: {
        good_deeds: 47,
        total_points: allChildren.reduce((s, c) => s + (c.child?.total_points || 0), 0),
        co2_saved_kg: 12,
        best_streak: Math.max(...allChildren.map(c => c.child?.streak_days || 0), 0),
      },
    },
  };
}

export async function getMissions() {
  await delay();
  return { data: getDb().missions };
}

export async function getSubmissions(childId) {
  await delay();
  const db = getDb();
  const subs = childId
    ? db.submissions.filter(s => s.child_id === childId)
    : db.submissions;
  return { data: subs };
}

export async function createSubmission({ mission_id, text, photo }) {
  await delay(300);
  const db = getDb();
  const session = getSession();
  const user = db.users.find(u => u.id === session?.userId);
  const mission = db.missions.find(m => m.id === mission_id);
  const sub = {
    id: uid(),
    child_id: user?.id,
    child_name: user?.child_profile?.name || user?.username,
    mission_id,
    mission_title: mission?.title || 'Задание',
    status: photo ? 'ai_review' : 'pending',
    points_awarded: 0,
    ai_feedback: photo
      ? 'AI ассистент проверяет фото. Скоро появится текстовый ответ.'
      : 'Отправлено на проверку родителю.',
    text: text || '',
    photo: photo || null,
    created_at: new Date().toISOString().slice(0, 10),
  };
  db.submissions.unshift(sub);
  if (photo) {
    setTimeout(() => {
      const d = getDb();
      const s = d.submissions.find(x => x.id === sub.id);
      if (s && s.status === 'ai_review') {
        s.status = 'approved';
        s.points_awarded = mission?.points || 30;
        s.ai_feedback = 'AI ассистент подтверждает выполнение задания. Ответ содержит причину и результат.';
        const u = d.users.find(x => x.id === s.child_id);
        if (u?.child_profile) {
          u.child_profile.total_points += s.points_awarded;
          u.child_profile.points_balance += s.points_awarded;
        }
        saveDb(d);
      }
    }, 2000);
  }
  saveDb(db);
  return { data: sub };
}

export async function approveSubmission(id) {
  await delay();
  const db = getDb();
  const sub = db.submissions.find(s => s.id === id);
  if (sub) {
    sub.status = 'approved';
    const mission = db.missions.find(m => m.id === sub.mission_id);
    sub.points_awarded = mission?.points || 30;
    const user = db.users.find(u => u.id === sub.child_id);
    if (user?.child_profile) {
      user.child_profile.total_points += sub.points_awarded;
      user.child_profile.points_balance += sub.points_awarded;
    }
    saveDb(db);
  }
  return { data: sub };
}

export async function rejectSubmission(id) {
  await delay();
  const db = getDb();
  const sub = db.submissions.find(s => s.id === id);
  if (sub) sub.status = 'rejected';
  saveDb(db);
  return { data: sub };
}

export async function getRewards() {
  await delay();
  return { data: getDb().rewards };
}

export async function redeemReward(rewardId) {
  await delay();
  const db = getDb();
  const session = getSession();
  const user = db.users.find(u => u.id === session?.userId);
  const reward = db.rewards.find(r => r.id === rewardId);
  const profile = user?.child_profile || user?.student_profile;
  if (!profile || profile.points_balance < reward.cost_points) throw { message: 'Недостаточно баллов' };
  profile.points_balance -= reward.cost_points;
  profile.spent_points += reward.cost_points;
  const code = `GL-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
  db.redemptions.unshift({ id: uid(), reward_id: rewardId, reward_title: reward.title, code, created_at: new Date().toISOString().slice(0, 10), user_id: user.id });
  saveDb(db);
  return { data: { code, reward } };
}

export async function getRedemptions() {
  await delay();
  const session = getSession();
  return { data: getDb().redemptions.filter(r => r.user_id === session?.userId) };
}

export async function getAchievements() {
  await delay();
  return { data: getDb().achievements };
}

export async function getSchools() {
  await delay();
  return { data: getDb().schools };
}

export async function getSchoolLeaderboard() {
  await delay();
  const schools = [...getDb().schools].sort((a, b) => b.points - a.points);
  return { data: schools.map((s, i) => ({ ...s, rank: i + 1 })) };
}

export async function joinChallenge(challengeId, schoolId) {
  await delay();
  const db = getDb();
  if (!db.challengeParticipants[challengeId]) db.challengeParticipants[challengeId] = [];
  if (!db.challengeParticipants[challengeId].includes(schoolId)) {
    db.challengeParticipants[challengeId].push(schoolId);
    saveDb(db);
  }
  return { data: { ok: true } };
}

export async function aiChat(message, variant = 'child') {
  await delay(400);
  const responses = {
    child: [
      'Отлично! AI ассистент рад, что ты думаешь о природе. Расскажи подробнее: что именно ты сделал и почему это важно?',
      'Молодец! AI ассистент слышит твой ответ. Попробуй добавить ещё одно предложение — что изменилось после твоего действия?',
      'AI ассистент понимает тебя! Ты уже делаешь доброе дело. Как ты себя чувствуешь после этого?',
    ],
    parent: [
      'AI ассистент здесь, чтобы поддержать вас. Расскажите, что вас беспокоит в воспитании ребёнка?',
      'Спасибо, что делитесь. AI ассистент рекомендует начать с маленьких семейных миссий — это снижает давление и повышает мотивацию.',
    ],
  };
  const pool = responses[variant] || responses.child;
  return { data: { reply: pool[Math.floor(Math.random() * pool.length)] } };
}

export async function saveDiary(text) {
  await delay();
  const db = getDb();
  const session = getSession();
  const entry = {
    id: uid(),
    user_id: session?.userId,
    text,
    word_count: text.split(/\s+/).filter(Boolean).length,
    ai_feedback: 'AI ассистент отмечает твой прогресс! Ты описал своё доброе дело понятными словами.',
    created_at: new Date().toISOString().slice(0, 10),
  };
  db.diary.unshift(entry);
  saveDb(db);
  return { data: entry };
}

export async function getDiary() {
  await delay();
  const session = getSession();
  return { data: getDb().diary.filter(d => d.user_id === session?.userId) };
}

export async function getFamilyCode() {
  await delay();
  const session = getSession();
  const db = getDb();
  return { data: { code: db.familyCodes[session?.userId] || 'ABC-123' } };
}

export async function getChildStats() {
  await delay();
  const session = getSession();
  const user = getDb().users.find(u => u.id === session?.userId);
  const p = user?.child_profile || user?.student_profile;
  return {
    data: {
      total_points: p?.total_points || 0,
      level: p?.level || 1,
      streak_days: p?.streak_days || 0,
      missions_completed: getDb().submissions.filter(s => s.child_id === user?.id && s.status === 'approved').length,
      points_by_week: [40, 60, 30, 80, 50, 70, 90],
    },
  };
}

export async function buildMissionSuggestion(goal) {
  await delay(500);
  const lower = goal.toLowerCase();
  if (lower.includes('телефон') || lower.includes('экран')) {
    return { data: { title: 'Один час без телефона', description: 'Проведи час без телефона и расскажи AI ассистенту, чем занялся.', category: 'Цифровой баланс', points: 50, proofType: 'voice', explanation: 'AI ассистент помогает заменить экранное время реальным действием.' } };
  }
  if (lower.includes('эколог') || lower.includes('субботник')) {
    return { data: { title: 'Эко-патруль класса', description: 'Класс очищает территорию вокруг школы и делает фото до/после.', category: 'Экология', points: 70, proofType: 'photo', explanation: 'Командная миссия развивает ответственность за свою улицу.' } };
  }
  return { data: { title: 'Доброе дело недели', description: 'Сделай полезное дело и объясни AI ассистенту, почему это важно.', category: 'Добрые дела', points: 50, proofType: 'text', explanation: 'AI ассистент помогает связать реальное действие, речь и мотивацию GreenPoints.' } };
}
