const STORAGE_KEY = 'greenlearn_mvp_v1';

function uid() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createSeed() {
  return {
    users: [
      {
        id: 'u_parent',
        email: 'demo@greenlearn.ai',
        password: 'demo12345',
        username: 'Демо Родитель',
        role: 'parent',
        gender: 'female',
        child_profile: null,
        teacher_profile: null,
        student_profile: null,
        school_id: null,
        class_name: null,
      },
      {
        id: 'u_child',
        email: 'aigerim@greenlearn.ai',
        password: 'demo12345',
        username: 'Айгерим',
        role: 'child',
        age: 10,
        child_profile: {
          id: 'cp1',
          name: 'Айгерим',
          age: 10,
          connection_code: '482916',
          total_points: 1240,
          spent_points: 200,
          points_balance: 1040,
          level: 7,
          streak_days: 12,
        },
        parent_id: 'u_parent',
      },
      {
        id: 'u_teacher',
        email: 'teacher@greenlearn.ai',
        password: 'demo12345',
        username: 'Айсулуу Абдылдаева',
        role: 'teacher',
        school_id: 's12',
        class_name: '7-Б',
        teacher_profile: { school: 'Школа №12, Бишкек', className: '7-Б' },
      },
      {
        id: 'u_student',
        email: 'student@greenlearn.ai',
        password: 'demo12345',
        username: 'Бекзат',
        role: 'student',
        school_id: 's12',
        class_name: '7-Б',
        student_profile: {
          total_points: 980,
          spent_points: 150,
          points_balance: 830,
          level: 6,
          streak_days: 8,
          school_name: 'Школа №12 имени Ч. Айтматова',
          class_name: '7-Б',
        },
      },
      {
        id: 'u_school',
        email: 'school@greenlearn.ai',
        password: 'demo12345',
        username: 'Админ школы',
        role: 'school_admin',
        school_id: 's12',
      },
      {
        id: 'u_brand',
        email: 'kfc@greenlearn.ai',
        password: 'demo12345',
        username: 'KFC Kyrgyzstan',
        role: 'brand_partner',
      },
    ],
    schools: [
      { id: 's12', name: 'Школа №12 имени Ч. Айтматова', city: 'Бишкек', district: 'Октябрьский', points: 54120, rank: 2, cleanZones: 47, trees: 318, trashKg: 920 },
      { id: 's61', name: 'Школа №61', city: 'Бишкек', district: 'Ленинский', points: 58400, rank: 1, cleanZones: 52, trees: 410, trashKg: 1200 },
      { id: 's5', name: 'Школа №5', city: 'Бишкек', district: 'Первомайский', points: 48900, rank: 3, cleanZones: 43, trees: 280, trashKg: 740 },
      { id: 's23', name: 'Школа №23', city: 'Ош', district: 'Центральный', points: 43200, rank: 4, cleanZones: 38, trees: 210, trashKg: 680 },
      { id: 's6', name: 'Гимназия №6', city: 'Каракол', district: 'Центральный', points: 39700, rank: 5, cleanZones: 34, trees: 190, trashKg: 520 },
    ],
    missions: [
      { id: 'm1', title: 'Полей цветы и объясни почему нужна вода', description: 'Полей растения и расскажи AI ассистенту, зачем растениям нужна вода.', category: 'Экология', icon: '🌿', points: 30, difficulty: 'easy' },
      { id: 'm2', title: 'Собери мусор во дворе', description: 'Убери мусор на своей территории и загрузи фото.', category: 'Экология', icon: '🗑️', points: 50, difficulty: 'medium' },
      { id: 'm3', title: 'Прочитай книгу и перескажи AI ассистенту', description: 'Прочитай главу и расскажи своими словами.', category: 'Речь', icon: '📚', points: 40, difficulty: 'medium' },
      { id: 'm4', title: 'Один час без телефона', description: 'Проведи час без экрана и расскажи, чем занялся.', category: 'Цифровой баланс', icon: '📵', points: 50, difficulty: 'easy' },
      { id: 'm5', title: 'Посадить растение', description: 'Посади цветок или деревце и покажи результат.', category: 'Экология', icon: '🌱', points: 80, difficulty: 'hard' },
    ],
    submissions: [
      { id: 'sub1', child_id: 'u_child', child_name: 'Айгерим', mission_id: 'm1', mission_title: 'Полей цветы и объясни почему нужна вода', status: 'approved', points_awarded: 30, ai_feedback: 'AI ассистент видит растение и лейку. Ответ полный: есть причина и результат.', created_at: '2026-06-18' },
      { id: 'sub2', child_id: 'u_child', child_name: 'Айгерим', mission_id: 'm2', mission_title: 'Собери мусор во дворе', status: 'ai_review', points_awarded: 0, ai_feedback: 'AI ассистент проверяет фото...', created_at: '2026-06-19' },
    ],
    rewards: [
      { id: 'r1', title: 'KFC купон -15%', partner: 'KFC', icon: '🍗', cost_points: 450 },
      { id: 'r2', title: 'Билет в кино -20%', partner: 'Cinematica', icon: '🎬', cost_points: 600 },
      { id: 'r3', title: 'Скидка в книжном', partner: 'Kitap', icon: '📖', cost_points: 300 },
    ],
    redemptions: [],
    achievements: [
      { id: 'a1', title: 'Первые шаги', description: 'Выполни первое задание', icon: '🌱', unlocked: true },
      { id: 'a2', title: 'Эко-герой', description: '5 эко-заданий', icon: '🌍', unlocked: true },
      { id: 'a3', title: 'Говорун', description: '10 голосовых ответов', icon: '🎤', unlocked: false },
    ],
    diary: [],
    chatHistory: {},
    familyCodes: { u_parent: 'ABC-123' },
    challengeParticipants: {},
  };
}

export function getDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* reset corrupt db */
  }
  const seed = createSeed();
  saveDb(seed);
  return seed;
}

export function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDb() {
  localStorage.removeItem(STORAGE_KEY);
  return getDb();
}

export { uid };
