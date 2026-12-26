/* ==========================================================================
   La Ciudadela Interior — Cliente Supabase (Auth + Profiles + Course Progress)
   ========================================================================== */

(function () {
  const SUPABASE_URL = 'https://qlmnxgmqjpqwbqdtucey.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_rr6qKBemTXPWsv862fEq9A_80lHL0JP';

  const DEMO_ACCESS_KEY = 'ciudadela_demo_access';

  const client =
    window.supabase && typeof window.supabase.createClient === 'function'
      ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
      : null;

  function translateAuthError(message) {
    const msg = String(message || '');
    if (/Invalid login credentials/i.test(msg)) {
      return 'Correo o contraseña incorrectos. Verifica tus datos o crea una cuenta nueva.';
    }
    if (/Email not confirmed/i.test(msg)) {
      return 'Tu correo aún no está confirmado. Revisa tu bandeja de entrada (o desactiva "Confirm email" en Supabase Auth).';
    }
    if (/User already registered/i.test(msg)) {
      return 'Este correo ya está registrado. Usa "Iniciar sesión" para ingresar al Campus.';
    }
    if (/Password should be at least/i.test(msg)) {
      return 'La contraseña debe tener al menos 6 caracteres.';
    }
    if (/rate limit|too many requests/i.test(msg)) {
      return 'Demasiados intentos seguidos. Espera un momento o entra con el modo Demo.';
    }
    return msg || 'Ocurrió un error al conectar con Supabase.';
  }

  async function getSession() {
    if (!client) return null;
    try {
      const { data, error } = await client.auth.getSession();
      if (error) return null;
      return data?.session || null;
    } catch {
      return null;
    }
  }

  function isDemoSession() {
    try {
      return sessionStorage.getItem(DEMO_ACCESS_KEY) === '1';
    } catch {
      return false;
    }
  }

  function enableDemoSession() {
    try {
      sessionStorage.setItem(DEMO_ACCESS_KEY, '1');
    } catch {}
  }

  function clearDemoSession() {
    try {
      sessionStorage.removeItem(DEMO_ACCESS_KEY);
    } catch {}
  }

  async function ensureUserRows(user, fallbackProfile) {
    if (!client || !user) return;

    const fullName =
      fallbackProfile?.name ||
      user.user_metadata?.full_name ||
      (user.email ? user.email.split('@')[0] : 'Estudiante');

    try {
      const { data: existingProfile } = await client
        .from('profiles')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!existingProfile) {
        await client.from('profiles').upsert({
          user_id: user.id,
          full_name: fullName,
          email: user.email || fallbackProfile?.email || '',
          bio: fallbackProfile?.bio || '',
          avatar_url: fallbackProfile?.avatar || '',
          enrolled: true,
          plan_paid: fallbackProfile?.planPaid || 'S/ 189.00',
          payment_method: fallbackProfile?.paymentMethod || 'demo',
          updated_at: new Date().toISOString()
        });
      }

      const { data: existingProgress } = await client
        .from('course_progress')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!existingProgress) {
        await client.from('course_progress').upsert({
          user_id: user.id,
          completed_ids: [1, 2, 3, 4, 5, 6],
          active_lesson_id: 7,
          quizzes_passed: 3,
          quiz_scores: [80, 85, 90],
          notes: {},
          updated_at: new Date().toISOString()
        });
      }
    } catch {
      // Si las tablas aún no se ejecutaron en SQL Editor, no rompe la app
    }
  }

  async function signUp({ name, email, password, planPaid, paymentMethod }) {
    if (!client) {
      return { error: 'No se pudo cargar el SDK de Supabase. Verifica tu conexión a internet.' };
    }

    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name }
      }
    });

    if (error) {
      return { error: translateAuthError(error.message) };
    }

    if (data?.session && data?.user) {
      clearDemoSession();
      await ensureUserRows(data.user, { name, email, planPaid, paymentMethod });
      return { user: data.user, session: data.session, needsEmailConfirm: false };
    }

    return {
      user: data?.user || null,
      session: null,
      needsEmailConfirm: true
    };
  }

  async function signIn({ email, password }) {
    if (!client) {
      return { error: 'No se pudo cargar el SDK de Supabase. Verifica tu conexión a internet.' };
    }

    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) {
      return { error: translateAuthError(error.message) };
    }

    clearDemoSession();
    if (data?.user) {
      await ensureUserRows(data.user, { email });
    }
    return { user: data.user, session: data.session };
  }

  async function signOut() {
    clearDemoSession();
    if (!client) return;
    try {
      await client.auth.signOut();
    } catch {}
  }

  async function fetchCloudProfile(user) {
    if (!client || !user) return null;
    try {
      const { data, error } = await client
        .from('profiles')
        .select('full_name, email, bio, avatar_url, enrolled')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error || !data) return null;
      return {
        name: data.full_name || user.user_metadata?.full_name || 'Estudiante',
        email: data.email || user.email || '',
        bio: data.bio || '',
        avatar: data.avatar_url || '',
        enrolled: data.enrolled !== false
      };
    } catch {
      return null;
    }
  }

  async function saveCloudProfile(user, profile) {
    if (!client || !user) return false;
    try {
      const { error } = await client.from('profiles').upsert({
        user_id: user.id,
        full_name: profile.name,
        email: profile.email,
        bio: profile.bio || '',
        avatar_url: profile.avatar || '',
        enrolled: true,
        updated_at: new Date().toISOString()
      });
      return !error;
    } catch {
      return false;
    }
  }

  async function fetchCloudProgress(user) {
    if (!client || !user) return null;
    try {
      const { data, error } = await client
        .from('course_progress')
        .select('completed_ids, active_lesson_id, quizzes_passed, quiz_scores, notes')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error || !data) return null;
      return {
        completedIds: Array.isArray(data.completed_ids) ? data.completed_ids : [1, 2, 3, 4, 5, 6],
        activeLessonId: Number(data.active_lesson_id) || 7,
        quizzesPassed: typeof data.quizzes_passed === 'number' ? data.quizzes_passed : 3,
        quizScores: Array.isArray(data.quiz_scores) ? data.quiz_scores : [80, 85, 90],
        notes: data.notes && typeof data.notes === 'object' ? data.notes : {}
      };
    } catch {
      return null;
    }
  }

  async function saveCloudProgress(user, prog) {
    if (!client || !user) return false;
    try {
      const { error } = await client.from('course_progress').upsert({
        user_id: user.id,
        completed_ids: prog.completedIds,
        active_lesson_id: prog.activeLessonId,
        quizzes_passed: prog.quizzesPassed,
        quiz_scores: prog.quizScores,
        notes: prog.notes,
        updated_at: new Date().toISOString()
      });
      return !error;
    } catch {
      return false;
    }
  }

  window.CiudadelaAuth = {
    client,
    getSession,
    isDemoSession,
    enableDemoSession,
    clearDemoSession,
    signUp,
    signIn,
    signOut,
    ensureUserRows,
    fetchCloudProfile,
    saveCloudProfile,
    fetchCloudProgress,
    saveCloudProgress
  };
})();
