/* ==========================================================================
   La Ciudadela Interior — Motor real del Campus LMS (Progreso, Video, Notas, Quiz y Certificado)
   ========================================================================== */

(function () {
  const PROGRESS_KEY = 'ciudadela_progress_v1';
  const STUDENT_KEY = 'ciudadela_student_v1';

  const LESSONS = [
    // Temporada 1: Cimientos (6 videos)
    {
      id: 1,
      season: 1,
      section: '1.1',
      title: 'El naufragio de Zenón y el nacimiento de la Stoa',
      shortTitle: 'V1: El naufragio de Zenón',
      duration: '09:40',
      durationSec: 580,
      summary: 'Cómo una pérdida comercial absoluta llevó a Zenón de Citio a fundar una filosofía práctica pensada para navegar la incertidumbre.',
      quote: '"Hice un viaje próspero cuando sufrí un naufragio." — Zenón de Citio',
      exerciseTitle: 'Reinterpretar un contratiempo pasado',
      exerciseBody: 'Elige un problema difícil de los últimos meses y escribe qué habilidad o claridad personal nació gracias a esa situación.'
    },
    {
      id: 2,
      season: 1,
      section: '1.1',
      title: 'Los maestros romanos: Séneca, Epicteto y Marco Aurelio',
      shortTitle: 'V2: Los maestros romanos',
      duration: '11:15',
      durationSec: 675,
      summary: 'Un esclavo liberto, un consejero político y un emperador: tres vidas opuestas unidas por las mismas herramientas mentales.',
      quote: '"No digas que has leído filosofía; demuestra cómo vives gracias a ella." — Epicteto',
      exerciseTitle: 'Tu referente de la semana',
      exerciseBody: 'Escoge a uno de los tres maestros y anota una cualidad suya que quieras entrenar hoy en tus conversaciones.'
    },
    {
      id: 3,
      season: 1,
      section: '1.1',
      title: 'Eudaimonía y Ataraxia: claridad sin frialdad',
      shortTitle: 'V3: Eudaimonía y Ataraxia',
      duration: '10:25',
      durationSec: 625,
      summary: 'Desmontamos el mito de la represión emocional: la paz estoica surge de alinear tus actos con la virtud, no de dejar de sentir.',
      quote: '"La felicidad de tu vida depende de la calidad de tus pensamientos." — Marco Aurelio',
      exerciseTitle: 'Mapa de tranquilidad',
      exerciseBody: 'Anota dos actividades de tu semana que te quitan serenidad y una acción concreta para recuperar calma hoy.'
    },
    {
      id: 4,
      season: 1,
      section: '1.2',
      title: 'Dicotomía del Control y el Arquero de Cicerón',
      shortTitle: 'V4: Dicotomía del Control',
      duration: '12:10',
      durationSec: 730,
      summary: 'Distingue con precisión quirúrgica lo que depende de tu carácter (tu arco) de los resultados externos (el viento).',
      quote: '"Algunas cosas dependen de nosotros y otras no." — Epicteto, Enquiridión I',
      exerciseTitle: 'Auditoría de preocupaciones',
      exerciseBody: 'Escribe tus 3 preocupaciones actuales y marca cuáles dependen de tu acción hoy y cuáles debes soltar.'
    },
    {
      id: 5,
      season: 1,
      section: '1.2',
      title: 'Phantasiai y juicios apresurados en 10 segundos',
      shortTitle: 'V5: Phantasiai y juicios',
      duration: '08:55',
      durationSec: 535,
      summary: 'Cómo detener la historia automática que fabrica tu mente ante un mensaje en visto, una crítica o un retraso.',
      quote: '"No son las cosas las que nos perturban, sino los juicios que hacemos sobre ellas." — Epicteto',
      exerciseTitle: 'Separar hecho de interpretación',
      exerciseBody: 'Describe una molestia reciente en una frase puramente objetiva, sin adjetivos ni suposiciones.'
    },
    {
      id: 6,
      season: 1,
      section: '1.2',
      title: 'Prosoche: atención plena al instante presente',
      shortTitle: 'V6: Prosoche y atención',
      duration: '10:05',
      durationSec: 605,
      summary: 'La vigilancia serena del momento actual como antídoto contra el piloto automático y la ansiedad anticipatoria.',
      quote: '"Atiende a lo que tienes delante, ya sea una opinión, una acción o una palabra." — Marco Aurelio',
      exerciseTitle: 'Bloque de 20 minutos sin distracciones',
      exerciseBody: 'Dedica hoy 20 minutos continuos a una sola tarea importante con el celular fuera de tu vista.'
    },
    // Temporada 2: Las 4 Virtudes (6 videos)
    {
      id: 7,
      season: 2,
      section: '2.1',
      title: 'Sabiduría práctica (Phrónesis) para tomar mejores decisiones',
      shortTitle: 'V7: Sabiduría práctica (Phrónesis)',
      duration: '11:30',
      durationSec: 690,
      summary: 'La Phrónesis o sabiduría práctica no es erudición teórica, sino la habilidad de evaluar cada situación concreta bajo el criterio de lo que depende de nosotros y lo que exige la virtud.',
      quote: '"Ningún viento es favorable para el que no sabe a qué puerto se dirige." — Séneca, Cartas a Lucilio LXXI',
      exerciseTitle: 'Pausa de 10 segundos antes de responder',
      exerciseBody: 'Hoy, ante cualquier contratiempo laboral o personal, haz una pausa consciente antes de emitir un juicio. Pregúntate: "¿Esto depende de mi carácter o es un indiferente externo?"'
    },
    {
      id: 8,
      season: 2,
      section: '2.1',
      title: 'Coraje (Andreía) e incomodidad voluntaria',
      shortTitle: 'V8: Coraje e incomodidad',
      duration: '10:50',
      durationSec: 650,
      summary: 'Entrenar la valentía cotidiana no requiere batallas épicas: empieza por tener conversaciones honestas y enfrentar lo que postergas.',
      quote: '"No es porque las cosas sean difíciles que no nos atrevemos; es porque no nos atrevemos que son difíciles." — Séneca',
      exerciseTitle: 'Una acción incómoda hoy',
      exerciseBody: 'Identifica una tarea o conversación que vienes evitando y da el primer paso concreto antes de terminar el día.'
    },
    {
      id: 9,
      season: 2,
      section: '2.1',
      title: 'Templanza (Sophrosýne) y dominio de impulsos',
      shortTitle: 'V9: Templanza y autocontrol',
      duration: '09:45',
      durationSec: 585,
      summary: 'Cómo poner límites saludables a pantallas, compras impulsivas y reacciones en caliente sin caer en la rigidez.',
      quote: '"Nadie es libre si no es dueño de sí mismo." — Epicteto',
      exerciseTitle: 'Regla del "después"',
      exerciseBody: 'Ante el próximo impulso innecesario de hoy, postérgalo 15 minutos y observa si realmente sigue importando.'
    },
    {
      id: 10,
      season: 2,
      section: '2.2',
      title: 'Justicia (Dikaiosýne) y empatía común',
      shortTitle: 'V10: Justicia y deber común',
      duration: '11:00',
      durationSec: 660,
      summary: 'El estoicismo nunca es egoísmo: la virtud más social consiste en actuar con integridad hacia tu familia, equipo y comunidad.',
      quote: '"Hemos nacido para colaborar, como los pies, las manos y los párpados." — Marco Aurelio',
      exerciseTitle: 'Un gesto justo sin buscar aplauso',
      exerciseBody: 'Haz hoy una acción útil por alguien de tu entorno sin mencionarlo ni esperar reconocimiento.'
    },
    {
      id: 11,
      season: 2,
      section: '2.2',
      title: 'Las 3 Disciplinas de Epicteto en acción',
      shortTitle: 'V11: Las 3 disciplinas',
      duration: '12:40',
      durationSec: 760,
      summary: 'Integra Deseo, Acción y Asentimiento como un sistema diario para filtrar cualquier situación de estrés.',
      quote: '"Primero dite a ti mismo qué quieres ser; luego haz lo que tienes que hacer." — Epicteto',
      exerciseTitle: 'Entrenamiento en el laboratorio Phantasia',
      exerciseBody: 'Abre el ejercicio 5 (Phantasia Kataléptiké) en el menú izquierdo y recorre las 3 disciplinas en dos escenarios.'
    },
    {
      id: 12,
      season: 2,
      section: '2.2',
      title: 'Premeditatio Malorum: serenidad ante escenarios difíciles',
      shortTitle: 'V12: Premeditatio Malorum',
      duration: '10:15',
      durationSec: 615,
      summary: 'Anticipar con calma los posibles obstáculos desactiva el pánico y te prepara para responder con plan B.',
      quote: '"Quien se prepara para la adversidad le quita su fuerza cuando llega." — Séneca',
      exerciseTitle: 'Plan sereno de contingencia',
      exerciseBody: 'Piensa en tu proyecto más importante de esta semana, anota 1 posible fallo y define tu respuesta tranquila de antemano.'
    },
    // Temporada 3: Ciudadela Interior (3 videos)
    {
      id: 13,
      season: 3,
      section: '3.1',
      title: 'Convivencia con personas difíciles sin perder tu centro',
      shortTitle: 'V13: Personas difíciles',
      duration: '11:20',
      durationSec: 680,
      summary: 'Estrategias de Marco Aurelio para responder con firmeza y serenidad frente a provocaciones o críticas injustas.',
      quote: '"La mejor venganza es no ser como tu enemigo." — Marco Aurelio, Meditaciones VI.6',
      exerciseTitle: 'Preparación matutina',
      exerciseBody: 'Antes de empezar tu jornada, recuerda con calma que te cruzarás con prisa o mal humor ajeno y decide conservar tu templanza.'
    },
    {
      id: 14,
      season: 3,
      section: '3.1',
      title: 'Cuaderno Kephalaia y Diario Nocturno de Séneca',
      shortTitle: 'V14: Kephalaia y Diario Nocturno',
      duration: '10:35',
      durationSec: 635,
      summary: 'Las 3 preguntas nocturnas para revisar tu día con honestidad amable y consolidar hábitos duraderos.',
      quote: '"¿Qué defecto mío curé hoy? ¿A qué impulso resistí? ¿En qué soy mejor?" — Séneca',
      exerciseTitle: 'Revisión de 3 minutos esta noche',
      exerciseBody: 'Usa la pestaña "Mis Notas" para responder las 3 preguntas nocturnas de Séneca sobre tu día de hoy.'
    },
    {
      id: 15,
      season: 3,
      section: '3.1',
      title: 'Vivir como Prokoptôn: tu sistema personal de por vida',
      shortTitle: 'V15: Vivir como Prokoptôn',
      duration: '12:00',
      durationSec: 720,
      summary: 'El cierre del programa: cómo mantener tu Ciudadela Interior activa cada semana sin depender de la motivación pasajera.',
      quote: '"Construye una ciudadela inexpugnable dentro de ti mismo." — Marco Aurelio',
      exerciseTitle: 'Tu compromiso de 30 días',
      exerciseBody: 'Define el único hábito estoico mínimo (5 minutos diarios) que sostendrás durante los próximos 30 días y descarga tu certificado.'
    }
  ];

  const DEFAULT_PROGRESS = {
    completedIds: [1, 2, 3, 4, 5, 6],
    activeLessonId: 7,
    quizzesPassed: 3,
    quizScores: [80, 85, 90],
    notes: {}
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
      const parsed = JSON.parse(raw);
      return {
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : DEFAULT_PROGRESS.completedIds.slice(),
        activeLessonId: Number(parsed.activeLessonId) || 7,
        quizzesPassed: typeof parsed.quizzesPassed === 'number' ? parsed.quizzesPassed : 3,
        quizScores: Array.isArray(parsed.quizScores) ? parsed.quizScores : [80, 85, 90],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {}
      };
    } catch {
      return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
    }
  }

  let activeUser = null;
  let cloudSyncTimer = null;

  function setSyncBadge(mode, customText) {
    const dot = document.getElementById('sync-status-dot');
    const txt = document.getElementById('sync-status-text');
    if (!dot || !txt) return;

    dot.className = 'w-2 h-2 rounded-full shrink-0';
    if (mode === 'cloud') {
      dot.classList.add('bg-dark-secondary');
      txt.textContent = customText || 'Nube Supabase · Sincronizado';
    } else if (mode === 'syncing') {
      dot.classList.add('bg-dark-primary', 'animate-pulse');
      txt.textContent = customText || 'Guardando en Supabase...';
    } else {
      dot.classList.add('bg-dark-primary');
      txt.textContent = customText || 'Modo Demo · Local';
    }
  }

  function saveProgress(skipCloud) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignora si localStorage está bloqueado
    }

    if (!skipCloud && activeUser && window.CiudadelaAuth) {
      setSyncBadge('syncing');
      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = setTimeout(async () => {
        const ok = await window.CiudadelaAuth.saveCloudProgress(activeUser, progress);
        setSyncBadge('cloud', ok ? 'Nube Supabase · Sincronizado' : 'Supabase · Auth activo');
      }, 600);
    }
  }

  function loadStudent() {
    try {
      const raw = localStorage.getItem(STUDENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.name) return parsed;
      }
    } catch {}
    return {
      name: 'Marcelo Robles',
      email: 'marcelo@ciudadela.pe',
      bio: '',
      avatar: '',
      enrolled: true
    };
  }

  async function saveStudent(skipCloud) {
    try {
      localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
    } catch {
      // Ignora si localStorage excede cuota
    }

    if (!skipCloud && activeUser && window.CiudadelaAuth) {
      setSyncBadge('syncing');
      const ok = await window.CiudadelaAuth.saveCloudProfile(activeUser, student);
      setSyncBadge('cloud', ok ? 'Nube Supabase · Sincronizado' : 'Supabase · Auth activo');
    }
  }

  function getInitials(name) {
    return (name || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => (part[0] || '').toUpperCase())
      .join('') || 'MR';
  }

  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(safe / 60)).padStart(2, '0');
    const s = String(safe % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  const progress = loadProgress();
  const student = loadStudent();

  // Estado del reproductor simulado
  let isPlaying = false;
  let currentSec = 252; // 04:12 por defecto para el video 7
  let playbackSpeed = 1;
  let playerTimer = null;

  // Referencias clave en el DOM del Campus
  const sideClasesCount = document.querySelector('#side-nav-video .font-mono');
  const temp1Body = document.getElementById('season-body-temp1');
  const temp2Body = document.getElementById('season-body-temp2');
  const temp3Body = document.getElementById('season-body-temp3');
  const temp1Badge = temp1Body?.previousElementSibling?.querySelector('.font-mono');
  const temp2Badge = temp2Body?.previousElementSibling?.querySelector('.font-mono');
  const temp3Card = temp3Body?.parentElement;
  const sideLibrosCount = document.querySelector('#side-nav-libros .font-mono');

  // Panel de usuario fijo abajo en la barra lateral + modal de perfil
  const sidebarAvatarImg = document.getElementById('sidebar-avatar-img');
  const sidebarAvatarInitials = document.getElementById('sidebar-avatar-initials');
  const sidebarUserName = document.getElementById('sidebar-user-name');
  const sidebarUserEmail = document.getElementById('sidebar-user-email');

  const profileDialog = document.getElementById('profile-dialog');
  const openProfileBtns = [
    document.getElementById('open-profile-modal-btn'),
    document.getElementById('sidebar-edit-profile-btn')
  ].filter(Boolean);
  const closeProfileBtn = document.getElementById('close-profile-modal-btn');
  const profileForm = document.getElementById('profile-form');
  const modalAvatarImg = document.getElementById('modal-avatar-img');
  const modalAvatarInitials = document.getElementById('modal-avatar-initials');
  const profilePhotoInput = document.getElementById('profile-photo-input');
  const removePhotoBtn = document.getElementById('remove-photo-btn');
  const profileNameInput = document.getElementById('profile-name-input');
  const profileEmailInput = document.getElementById('profile-email-input');
  const profileBioInput = document.getElementById('profile-bio-input');

  const logoutBtns = [
    document.getElementById('header-logout-btn'),
    document.getElementById('sidebar-logout-btn'),
    document.getElementById('modal-logout-btn')
  ].filter(Boolean);

  const dashboardSection = document.querySelector('section[aria-label="Resumen de progreso del alumno"]');
  const globalPercentEl = dashboardSection?.querySelector('.font-mono.text-dark-secondary');
  const globalBarFill = dashboardSection?.querySelector('.bg-dark-surface-container-highest > div');
  const kpiCards = dashboardSection ? dashboardSection.querySelectorAll('article') : [];
  const resumeCardTitle = dashboardSection?.querySelector('.lg\\:col-span-5 .font-title');
  const resumeCardBtn = dashboardSection?.querySelector('.lg\\:col-span-5 button');

  // Video player elements
  const videoView = document.getElementById('campus-video-view');
  const videoStage = videoView?.querySelector('.aspect-video');
  const playBtn = videoStage?.querySelector('button[aria-label="Reproducir clase"]');
  const playBtnIcon = playBtn?.querySelector('.material-symbols-outlined');
  const timeSpans = videoStage?.querySelectorAll('.font-mono.tabular-nums');
  const scrubTrack = videoStage?.querySelector('.bg-dark-surface-container-highest');
  const scrubFill = scrubTrack?.querySelector('div');
  const lessonMetaEl = videoView?.querySelector('.p-6 .text-dark-primary');
  const lessonTitleEl = videoView?.querySelector('.p-6 h1');
  const completeBtn = document.getElementById('btn-complete-video');

  // Lesson tabs content
  const resumenPanel = document.getElementById('panel-resumen');
  const ejercicioPanel = document.getElementById('panel-ejercicio');
  const notesTextarea = document.getElementById('stoic-notes');

  // Toast sutil del campus
  const toastEl = document.createElement('div');
  toastEl.className = 'fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-dark-surface-container-high border border-dark-primary text-dark-on-surface font-label text-label-sm shadow-xl transition-all duration-200 opacity-0 translate-y-2 pointer-events-none';
  document.body.appendChild(toastEl);
  let toastTimer = null;

  function showCampusToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('opacity-0', 'translate-y-2');
    toastEl.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('opacity-0', 'translate-y-2');
      toastEl.classList.remove('opacity-100', 'translate-y-0');
    }, 2200);
  }

  /* 1. Perfil del alumno (barra lateral fija abajo + modal de edición y foto + salir) */
  let draftAvatar = student.avatar || '';

  function updateAvatarUI(imgEl, initialsEl, avatarData, nameStr) {
    const initials = getInitials(nameStr);
    if (initialsEl) initialsEl.textContent = initials;
    if (imgEl && initialsEl) {
      if (avatarData) {
        imgEl.src = avatarData;
        imgEl.hidden = false;
        initialsEl.hidden = true;
      } else {
        imgEl.src = '';
        imgEl.hidden = true;
        initialsEl.hidden = false;
      }
    }
  }

  function renderUserProfile() {
    if (sidebarUserName) sidebarUserName.textContent = student.name;
    if (sidebarUserEmail) sidebarUserEmail.textContent = student.bio || student.email;
    updateAvatarUI(sidebarAvatarImg, sidebarAvatarInitials, student.avatar, student.name);
  }

  function openProfileModal() {
    draftAvatar = student.avatar || '';
    if (profileNameInput) profileNameInput.value = student.name || '';
    if (profileEmailInput) profileEmailInput.value = student.email || '';
    if (profileBioInput) profileBioInput.value = student.bio || '';
    updateAvatarUI(modalAvatarImg, modalAvatarInitials, draftAvatar, student.name);
    if (removePhotoBtn) removePhotoBtn.hidden = !draftAvatar;
    if (profileDialog && typeof profileDialog.showModal === 'function') {
      profileDialog.showModal();
    }
  }

  openProfileBtns.forEach((btn) => btn.addEventListener('click', openProfileModal));

  if (closeProfileBtn && profileDialog) {
    closeProfileBtn.addEventListener('click', () => profileDialog.close());
  }

  // Redimensionar y comprimir foto de perfil a 240x240 para guardarla rápido en localStorage
  if (profilePhotoInput) {
    profilePhotoInput.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const size = 240;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

          draftAvatar = canvas.toDataURL('image/jpeg', 0.85);
          updateAvatarUI(modalAvatarImg, modalAvatarInitials, draftAvatar, profileNameInput?.value || student.name);
          if (removePhotoBtn) removePhotoBtn.hidden = false;
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (removePhotoBtn) {
    removePhotoBtn.addEventListener('click', () => {
      draftAvatar = '';
      if (profilePhotoInput) profilePhotoInput.value = '';
      updateAvatarUI(modalAvatarImg, modalAvatarInitials, '', profileNameInput?.value || student.name);
      removePhotoBtn.hidden = true;
    });
  }

  if (profileForm) {
    profileForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nextName = (profileNameInput?.value || '').trim();
      const nextEmail = (profileEmailInput?.value || '').trim();
      const nextBio = (profileBioInput?.value || '').trim();

      if (nextName.length < 2) {
        profileNameInput?.focus();
        return;
      }

      student.name = nextName;
      student.email = nextEmail || student.email;
      student.bio = nextBio;
      student.avatar = draftAvatar;
      saveStudent();
      renderUserProfile();
      if (profileDialog) profileDialog.close();
      showCampusToast('Perfil actualizado');
    });
  }

  async function handleLogout() {
    stopPlayback();
    if (profileDialog && profileDialog.open) {
      profileDialog.close();
    }
    if (window.CiudadelaAuth && typeof window.CiudadelaAuth.signOut === 'function') {
      await window.CiudadelaAuth.signOut();
    }
    showAuthGate('Sesión cerrada correctamente. Inicia sesión para volver a ingresar al Campus.');
  }

  logoutBtns.forEach((btn) => btn.addEventListener('click', handleLogout));

  renderUserProfile();

  /* 2. Agregar controles extra al reproductor (velocidad + indicador en vivo) */
  let playingPill = null;
  let speedBtn = null;
  if (videoStage) {
    playingPill = document.createElement('div');
    playingPill.className = 'absolute top-4 left-4 px-3 py-1 rounded-full bg-dark-surface/85 border border-dark-primary/60 text-dark-primary font-mono text-xs flex items-center gap-2 opacity-0 transition-opacity';
    playingPill.innerHTML = '<span class="w-2 h-2 rounded-full bg-dark-secondary animate-pulse"></span><span>Reproduciendo clase</span>';
    videoStage.appendChild(playingPill);

    const controlBar = videoStage.querySelector('.bottom-0');
    if (controlBar) {
      speedBtn = document.createElement('button');
      speedBtn.type = 'button';
      speedBtn.className = 'px-2.5 py-1 rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-mono text-xs hover:border-dark-primary cursor-pointer shrink-0';
      speedBtn.textContent = '1x';
      speedBtn.title = 'Cambiar velocidad de reproducción';
      speedBtn.addEventListener('click', () => {
        const speeds = [1, 1.25, 1.5, 2];
        const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
        playbackSpeed = speeds[nextIdx];
        speedBtn.textContent = `${playbackSpeed}x`;
        showCampusToast(`Velocidad: ${playbackSpeed}x`);
      });
      controlBar.appendChild(speedBtn);
    }

    if (scrubTrack) {
      scrubTrack.style.cursor = 'pointer';
      scrubTrack.addEventListener('click', (e) => {
        const rect = scrubTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const lesson = getActiveLesson();
        currentSec = Math.floor(lesson.durationSec * ratio);
        renderPlayerTime();
      });
    }
  }

  function getActiveLesson() {
    return LESSONS.find((l) => l.id === progress.activeLessonId) || LESSONS[6];
  }

  function isCompleted(lessonId) {
    return progress.completedIds.includes(lessonId);
  }

  function stopPlayback() {
    isPlaying = false;
    clearInterval(playerTimer);
    playerTimer = null;
    if (playBtnIcon) playBtnIcon.textContent = 'play_arrow';
    if (playingPill) playingPill.classList.add('opacity-0');
  }

  function togglePlayback() {
    if (isPlaying) {
      stopPlayback();
      return;
    }
    const lesson = getActiveLesson();
    if (currentSec >= lesson.durationSec) currentSec = 0;
    isPlaying = true;
    if (playBtnIcon) playBtnIcon.textContent = 'pause';
    if (playingPill) playingPill.classList.remove('opacity-0');

    clearInterval(playerTimer);
    playerTimer = setInterval(() => {
      const active = getActiveLesson();
      currentSec += playbackSpeed;
      if (currentSec >= active.durationSec) {
        currentSec = active.durationSec;
        renderPlayerTime();
        stopPlayback();
        if (!isCompleted(active.id)) {
          toggleLessonCompleted(active.id, true);
        }
        return;
      }
      renderPlayerTime();
    }, 1000);
  }

  if (playBtn) {
    playBtn.addEventListener('click', togglePlayback);
  }

  function renderPlayerTime() {
    const lesson = getActiveLesson();
    if (timeSpans && timeSpans.length >= 2) {
      timeSpans[0].textContent = formatTime(currentSec);
      timeSpans[1].textContent = lesson.duration;
    }
    if (scrubFill) {
      const pct = Math.min(100, (currentSec / lesson.durationSec) * 100);
      scrubFill.style.width = `${pct}%`;
    }
  }

  /* 3. Renderizar las 3 Temporadas interactivas en la barra lateral */
  function renderSeasonList(container, seasonNumber) {
    if (!container) return;
    container.innerHTML = '';

    const seasonLessons = LESSONS.filter((l) => l.season === seasonNumber);
    seasonLessons.forEach((lesson) => {
      const done = isCompleted(lesson.id);
      const active = lesson.id === progress.activeLessonId;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = active
        ? 'w-full p-2 rounded bg-dark-surface-container-high border border-dark-primary flex items-center justify-between gap-2 text-left text-dark-on-surface cursor-pointer'
        : 'w-full px-2 py-1.5 rounded hover:bg-dark-surface-container-high flex items-center justify-between gap-2 text-left text-xs cursor-pointer transition-colors ' +
          (done ? 'text-dark-secondary' : 'text-dark-on-surface-variant');

      const left = document.createElement('span');
      left.className = 'inline-flex items-center gap-2 min-w-0';

      const icon = document.createElement('span');
      icon.className = 'material-symbols-outlined text-[16px] shrink-0 ' + (active ? 'text-dark-primary' : done ? 'text-dark-secondary' : 'text-dark-on-surface-variant');
      icon.textContent = active ? 'play_arrow' : done ? 'check_circle' : 'radio_button_unchecked';

      const label = document.createElement('span');
      label.className = 'truncate ' + (active ? 'font-label text-xs text-dark-on-surface' : 'text-xs');
      label.textContent = lesson.shortTitle;

      left.append(icon, label);

      const dur = document.createElement('span');
      dur.className = 'font-mono text-[10px] opacity-75 shrink-0';
      dur.textContent = lesson.duration;

      btn.append(left, dur);
      btn.addEventListener('click', () => {
        selectLesson(lesson.id);
        if (typeof window.switchCampusMode === 'function') {
          window.switchCampusMode('video');
        }
      });

      container.appendChild(btn);
    });

    // Botón de Quiz de la temporada
    const quizBtn = document.createElement('button');
    quizBtn.type = 'button';
    quizBtn.className = 'mt-1 w-full p-2 rounded bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary flex items-center justify-between text-left cursor-pointer';
    quizBtn.innerHTML =
      `<span class="font-label text-xs text-dark-primary">Quiz Temporada ${seasonNumber} (4 preg.)</span>` +
      '<span class="material-symbols-outlined text-dark-primary text-[15px]" aria-hidden="true">quiz</span>';
    quizBtn.addEventListener('click', () => {
      if (typeof window.switchCampusMode === 'function') {
        window.switchCampusMode('quiz');
      }
    });
    container.appendChild(quizBtn);

    // En Temporada 3, incluir botón para descargar Certificado PNG
    if (seasonNumber === 3) {
      const certBtn = document.createElement('button');
      certBtn.type = 'button';
      certBtn.className = 'mt-1 w-full p-2 rounded bg-dark-secondary-container/70 border border-dark-secondary text-dark-on-secondary-container flex items-center justify-between text-left cursor-pointer hover:opacity-90';
      certBtn.innerHTML =
        '<span class="font-label text-xs">Descargar Certificado PNG</span>' +
        '<span class="material-symbols-outlined text-[15px]" aria-hidden="true">workspace_premium</span>';
      certBtn.addEventListener('click', downloadStoicCertificate);
      container.appendChild(certBtn);
    }
  }

  /* 4. Renderizar Dashboard de Progreso en tiempo real */
  function renderProgressDashboard() {
    const total = LESSONS.length;
    const doneCount = progress.completedIds.length;
    const remaining = Math.max(0, total - doneCount);
    const pct = Math.round((doneCount / total) * 100);

    // Progreso global
    if (globalPercentEl) globalPercentEl.textContent = `${pct}% completado`;
    if (globalBarFill) globalBarFill.style.width = `${pct}%`;
    if (sideClasesCount) sideClasesCount.textContent = `${doneCount}/${total}`;

    // Badges por temporada
    const s1Done = LESSONS.filter((l) => l.season === 1 && isCompleted(l.id)).length;
    const s2Done = LESSONS.filter((l) => l.season === 2 && isCompleted(l.id)).length;
    const s3Done = LESSONS.filter((l) => l.season === 3 && isCompleted(l.id)).length;

    if (temp1Badge) temp1Badge.textContent = `${Math.round((s1Done / 6) * 100)}%`;
    if (temp2Badge) temp2Badge.textContent = s2Done === 6 ? '100%' : `${s2Done}/6`;
    if (temp3Card) temp3Card.classList.toggle('opacity-75', s2Done < 3 && s3Done === 0);

    // Libros desbloqueados según avance
    const unlockedBooks = Math.min(4, 2 + (s2Done >= 1 ? 1 : 0) + (s3Done >= 1 || doneCount >= 12 ? 1 : 0));
    if (sideLibrosCount) sideLibrosCount.textContent = `${unlockedBooks}/4`;

    // KPIs
    if (kpiCards.length >= 4) {
      // KPI 1: Videos realizados
      const k1Spans = kpiCards[0].querySelectorAll('span');
      if (k1Spans[1]) k1Spans[1].textContent = `${doneCount} de ${total}`;
      if (k1Spans[2]) {
        k1Spans[2].textContent = doneCount === total ? '¡Curso completo!' : s1Done === 6 ? 'Temporada 1 lista' : `${s1Done}/6 en Temp. 1`;
      }

      // KPI 2: Cuánto te falta
      const k2Spans = kpiCards[1].querySelectorAll('span');
      const remMins = LESSONS.filter((l) => !isCompleted(l.id)).reduce((acc, l) => acc + Math.round(l.durationSec / 60), 0);
      const remH = Math.floor(remMins / 60);
      const remM = remMins % 60;
      if (k2Spans[1]) k2Spans[1].textContent = remaining === 0 ? '0 videos' : remaining === 1 ? '1 video' : `${remaining} videos`;
      if (k2Spans[2]) k2Spans[2].textContent = remaining === 0 ? 'Listo para certificado' : `~${remH}h ${remM}m restantes`;

      // KPI 3: Quizzes aprobados
      const k3Spans = kpiCards[2].querySelectorAll('span');
      const avg = progress.quizScores.length
        ? Math.round(progress.quizScores.reduce((a, b) => a + b, 0) / progress.quizScores.length)
        : 0;
      if (k3Spans[1]) k3Spans[1].textContent = `${Math.min(8, progress.quizzesPassed)} de 8`;
      if (k3Spans[2]) k3Spans[2].textContent = `Promedio ${avg}%`;

      // KPI 4: Temporada actual
      const k4Spans = kpiCards[3].querySelectorAll('span');
      const currentSeason = s1Done < 6 ? 1 : s2Done < 6 ? 2 : 3;
      const seasonNames = { 1: 'Cimientos', 2: 'Las 4 Virtudes', 3: 'Ciudadela Interior' };
      if (k4Spans[1]) k4Spans[1].textContent = `Temp. ${currentSeason}`;
      if (k4Spans[2]) k4Spans[2].textContent = seasonNames[currentSeason];
    }

    // Tarjeta "Continuar donde te quedaste"
    const nextPending = LESSONS.find((l) => !isCompleted(l.id)) || LESSONS[LESSONS.length - 1];
    if (resumeCardTitle) {
      resumeCardTitle.textContent = nextPending.shortTitle;
    }
    if (resumeCardBtn) {
      resumeCardBtn.onclick = () => {
        selectLesson(nextPending.id);
        if (typeof window.switchCampusMode === 'function') {
          window.switchCampusMode('video');
        }
        if (!isPlaying) togglePlayback();
      };
    }

    // Re-renderizar listas laterales
    renderSeasonList(temp1Body, 1);
    renderSeasonList(temp2Body, 2);
    renderSeasonList(temp3Body, 3);
  }

  /* 5. Seleccionar lección y cargar contenido + notas personales */
  function selectLesson(lessonId, skipCloud) {
    stopPlayback();
    progress.activeLessonId = lessonId;
    saveProgress(skipCloud);

    const lesson = getActiveLesson();
    currentSec = isCompleted(lesson.id) ? lesson.durationSec : 0;
    renderPlayerTime();

    if (lessonMetaEl) {
      lessonMetaEl.textContent = `Temporada ${lesson.season} · Sección ${lesson.section} · Video ${lesson.id} de ${LESSONS.length}`;
    }
    if (lessonTitleEl) {
      lessonTitleEl.textContent = lesson.title;
    }

    if (resumenPanel) {
      const p = resumenPanel.querySelector('p');
      const bq = resumenPanel.querySelector('blockquote');
      if (p) p.textContent = lesson.summary;
      if (bq) bq.textContent = lesson.quote;
    }

    if (ejercicioPanel) {
      const h2 = ejercicioPanel.querySelector('h2');
      const p = ejercicioPanel.querySelector('p');
      if (h2) h2.textContent = lesson.exerciseTitle;
      if (p) p.textContent = lesson.exerciseBody;
    }

    if (notesTextarea) {
      notesTextarea.value = progress.notes[lesson.id] || '';
      notesTextarea.placeholder = `Escribe aquí tu reflexión personal para "${lesson.shortTitle}"...`;
    }

    renderCompleteButton();
    renderProgressDashboard();
  }

  function renderCompleteButton() {
    if (!completeBtn) return;
    const lesson = getActiveLesson();
    const done = isCompleted(lesson.id);

    if (done) {
      completeBtn.className = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-secondary-container border border-dark-secondary text-dark-on-secondary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0 cursor-pointer';
      completeBtn.innerHTML = `<span class="material-symbols-outlined text-[18px]" aria-hidden="true">verified</span><span>Video ${lesson.id} completado</span>`;
    } else {
      completeBtn.className = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-secondary text-dark-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0 cursor-pointer';
      completeBtn.innerHTML = '<span class="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span><span>Marcar video como completado</span>';
    }
  }

  function toggleLessonCompleted(lessonId, forceComplete) {
    const exists = isCompleted(lessonId);
    if (forceComplete === true && exists) return;

    if (exists && forceComplete !== true) {
      progress.completedIds = progress.completedIds.filter((id) => id !== lessonId);
      showCampusToast(`Video ${lessonId} marcado como pendiente`);
    } else {
      progress.completedIds.push(lessonId);
      progress.completedIds.sort((a, b) => a - b);
      showCampusToast(`¡Video ${lessonId} completado! Progreso actualizado`);
    }

    saveProgress();
    renderCompleteButton();
    renderProgressDashboard();
  }

  // Sobrescribir la función global de Stitch markVideoCompleted() para progreso real
  window.markVideoCompleted = function () {
    const lesson = getActiveLesson();
    toggleLessonCompleted(lesson.id);
  };

  /* 6. Auto-guardado de notas por clase */
  if (notesTextarea) {
    const savedIndicator = document.createElement('p');
    savedIndicator.className = 'font-mono text-xs text-dark-secondary';
    savedIndicator.textContent = 'Tus notas se guardan automáticamente en este navegador por cada clase.';
    notesTextarea.parentElement.appendChild(savedIndicator);

    notesTextarea.addEventListener('input', () => {
      const lesson = getActiveLesson();
      progress.notes[lesson.id] = notesTextarea.value;
      saveProgress();
      savedIndicator.textContent = `Guardado automáticamente (${new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })})`;
    });
  }

  /* 7. Mejora real de puntaje en el Quiz de Temporada */
  let currentQuizCorrect = 0;
  let answeredCurrentQuestion = false;
  const origSelectQuizOption = window.selectQuizOption;
  const origNextQuizQuestion = window.nextQuizQuestion;
  const origResetQuiz = window.resetQuiz;

  if (typeof origSelectQuizOption === 'function') {
    window.selectQuizOption = function (el, isCorrect, exp) {
      if (!answeredCurrentQuestion) {
        answeredCurrentQuestion = true;
        if (isCorrect) currentQuizCorrect += 1;
      }
      origSelectQuizOption(el, isCorrect, exp);
    };
  }

  if (typeof origNextQuizQuestion === 'function') {
    window.nextQuizQuestion = function () {
      const label = document.getElementById('quiz-progress-label')?.textContent || '';
      const isLast = label.includes('4 de 4');
      answeredCurrentQuestion = false;

      if (isLast) {
        const pctScore = Math.round((currentQuizCorrect / 4) * 100);
        progress.quizScores.push(pctScore);
        if (pctScore >= 50 && progress.quizzesPassed < 8) {
          progress.quizzesPassed += 1;
        }
        saveProgress();
        renderProgressDashboard();
        showCampusToast(`Quiz finalizado: ${currentQuizCorrect}/4 (${pctScore}%)`);
        currentQuizCorrect = 0;
      }
      origNextQuizQuestion();
    };
  }

  if (typeof origResetQuiz === 'function') {
    window.resetQuiz = function () {
      currentQuizCorrect = 0;
      answeredCurrentQuestion = false;
      origResetQuiz();
    };
  }

  /* 8. Generador de Certificado Editorial PNG */
  function downloadStoicCertificate() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pct = Math.round((progress.completedIds.length / LESSONS.length) * 100);
    const today = new Date().toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    ctx.fillStyle = '#10131B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#EBC168';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.strokeStyle = '#4E4638';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#EBC168';
    ctx.font = '600 22px monospace';
    ctx.fillText('LA CIUDADELA INTERIOR · PROKOPTÔN', canvas.width / 2, 130);

    ctx.fillStyle = '#E0E2ED';
    ctx.font = '600 54px Georgia, serif';
    ctx.fillText('Certificado de Práctica Estoica', canvas.width / 2, 220);

    ctx.fillStyle = '#D1C5B2';
    ctx.font = '24px sans-serif';
    ctx.fillText('Se otorga el presente reconocimiento a:', canvas.width / 2, 305);

    ctx.fillStyle = '#EBC168';
    ctx.font = 'italic 600 62px Georgia, serif';
    ctx.fillText(student.name, canvas.width / 2, 395);

    ctx.strokeStyle = '#4E4638';
    ctx.beginPath();
    ctx.moveTo(300, 425);
    ctx.lineTo(900, 425);
    ctx.stroke();

    ctx.fillStyle = '#E0E2ED';
    ctx.font = '24px sans-serif';
    ctx.fillText(
      `Por su progreso en el programa de Estoicismo Práctico (${progress.completedIds.length}/15 clases · ${pct}% completado)`,
      canvas.width / 2,
      495
    );

    ctx.fillStyle = '#95D4AF';
    ctx.font = 'italic 26px Georgia, serif';
    ctx.fillText('"Construye una ciudadela inexpugnable dentro de ti mismo." — Marco Aurelio', canvas.width / 2, 585);

    ctx.fillStyle = '#D1C5B2';
    ctx.font = '20px monospace';
    ctx.fillText(`Emitido en Lima, Perú · ${today}`, canvas.width / 2, 710);

    const link = document.createElement('a');
    link.download = `Certificado-Ciudadela-Interior-${student.name.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showCampusToast('Certificado PNG descargado');
  }

  window.downloadStoicCertificate = downloadStoicCertificate;

  /* 9. Portal de verificación de acceso (Supabase Auth + Modo Demo) */
  const authLoader = document.getElementById('campus-auth-loader');
  const authGate = document.getElementById('campus-auth-gate');
  const campusApp = document.getElementById('campus-app');
  const authTabLogin = document.getElementById('auth-tab-login');
  const authTabSignup = document.getElementById('auth-tab-signup');
  const authNameWrap = document.getElementById('auth-name-wrap');
  const authNameInput = document.getElementById('auth-name');
  const authEmailInput = document.getElementById('auth-email');
  const authPasswordInput = document.getElementById('auth-password');
  const authErrorEl = document.getElementById('auth-error');
  const authInfoEl = document.getElementById('auth-info');
  const authSubmitBtn = document.getElementById('auth-submit-btn');
  const authSubmitText = document.getElementById('auth-submit-text');
  const authForm = document.getElementById('campus-auth-form');
  const authDemoBtn = document.getElementById('auth-demo-btn');

  let authMode = 'login';

  function clearAuthMessages() {
    if (authErrorEl) {
      authErrorEl.hidden = true;
      authErrorEl.textContent = '';
    }
    if (authInfoEl) {
      authInfoEl.hidden = true;
      authInfoEl.textContent = '';
    }
  }

  function showAuthError(msg) {
    if (authInfoEl) authInfoEl.hidden = true;
    if (authErrorEl) {
      authErrorEl.textContent = msg;
      authErrorEl.hidden = false;
    }
  }

  function showAuthInfo(msg) {
    if (authErrorEl) authErrorEl.hidden = true;
    if (authInfoEl) {
      authInfoEl.textContent = msg;
      authInfoEl.hidden = false;
    }
  }

  function setAuthMode(mode) {
    authMode = mode;
    clearAuthMessages();
    const isSignup = mode === 'signup';
    if (authNameWrap) authNameWrap.hidden = !isSignup;
    if (authSubmitText) authSubmitText.textContent = isSignup ? 'Crear cuenta y entrar' : 'Entrar al Campus';
    if (authPasswordInput) authPasswordInput.autocomplete = isSignup ? 'new-password' : 'current-password';

    if (authTabLogin && authTabSignup) {
      authTabLogin.setAttribute('aria-selected', String(!isSignup));
      authTabSignup.setAttribute('aria-selected', String(isSignup));

      if (isSignup) {
        authTabSignup.className = 'py-2 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors cursor-pointer';
        authTabLogin.className = 'py-2 rounded-md text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-sm transition-colors cursor-pointer';
      } else {
        authTabLogin.className = 'py-2 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors cursor-pointer';
        authTabSignup.className = 'py-2 rounded-md text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-sm transition-colors cursor-pointer';
      }
    }
  }

  function applyStudentState(next) {
    student.name = next.name || 'Estudiante';
    student.email = next.email || '';
    student.bio = next.bio || '';
    student.avatar = next.avatar || '';
    student.enrolled = next.enrolled !== false;
  }

  function applyProgressState(next) {
    progress.completedIds = Array.isArray(next.completedIds) ? next.completedIds.slice() : DEFAULT_PROGRESS.completedIds.slice();
    progress.activeLessonId = Number(next.activeLessonId) || 7;
    progress.quizzesPassed = typeof next.quizzesPassed === 'number' ? next.quizzesPassed : 3;
    progress.quizScores = Array.isArray(next.quizScores) ? next.quizScores.slice() : [80, 85, 90];
    progress.notes = next.notes && typeof next.notes === 'object' ? { ...next.notes } : {};
  }

  function showAuthGate(infoMessage) {
    activeUser = null;
    if (authLoader) authLoader.hidden = true;
    if (campusApp) campusApp.hidden = true;
    if (authGate) authGate.hidden = false;
    if (authPasswordInput) authPasswordInput.value = '';
    clearAuthMessages();
    if (infoMessage) showAuthInfo(infoMessage);
  }

  async function enterCampusWithUser(user) {
    activeUser = user;
    const fallbackName =
      user.user_metadata?.full_name ||
      (user.email ? user.email.split('@')[0] : 'Estudiante');

    if (window.CiudadelaAuth) {
      await window.CiudadelaAuth.ensureUserRows(user, {
        name: fallbackName,
        email: user.email || ''
      });

      const [cloudProfile, cloudProgress] = await Promise.all([
        window.CiudadelaAuth.fetchCloudProfile(user),
        window.CiudadelaAuth.fetchCloudProgress(user)
      ]);

      if (cloudProfile) {
        applyStudentState(cloudProfile);
      } else {
        applyStudentState({
          name: fallbackName,
          email: user.email || '',
          bio: '',
          avatar: '',
          enrolled: true
        });
      }

      if (cloudProgress) {
        applyProgressState(cloudProgress);
      } else {
        applyProgressState(DEFAULT_PROGRESS);
      }

      await saveStudent(true);
      saveProgress(true);
      setSyncBadge('cloud', cloudProfile || cloudProgress ? 'Nube Supabase · Sincronizado' : 'Supabase · Auth activo');
    }

    renderUserProfile();
    selectLesson(progress.activeLessonId, true);

    if (authLoader) authLoader.hidden = true;
    if (authGate) authGate.hidden = true;
    if (campusApp) campusApp.hidden = false;
  }

  function enterCampusDemo() {
    activeUser = null;
    if (window.CiudadelaAuth) window.CiudadelaAuth.enableDemoSession();
    applyStudentState(loadStudent());
    applyProgressState(loadProgress());
    setSyncBadge('demo', 'Modo Demo · Local');

    renderUserProfile();
    selectLesson(progress.activeLessonId, true);

    if (authLoader) authLoader.hidden = true;
    if (authGate) authGate.hidden = true;
    if (campusApp) campusApp.hidden = false;
  }

  if (authTabLogin) authTabLogin.addEventListener('click', () => setAuthMode('login'));
  if (authTabSignup) authTabSignup.addEventListener('click', () => setAuthMode('signup'));

  if (authDemoBtn) {
    authDemoBtn.addEventListener('click', () => {
      enterCampusDemo();
      showCampusToast('Ingresaste en Modo Demo local');
    });
  }

  if (authForm) {
    authForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearAuthMessages();

      const name = (authNameInput?.value || '').trim();
      const email = (authEmailInput?.value || '').trim().toLowerCase();
      const password = authPasswordInput?.value || '';

      if (authMode === 'signup' && name.length < 2) {
        showAuthError('Ingresa tu nombre completo para crear tu perfil del Campus.');
        authNameInput?.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAuthError('Ingresa un correo electrónico válido.');
        authEmailInput?.focus();
        return;
      }
      if (password.length < 6) {
        showAuthError('La contraseña debe tener al menos 6 caracteres.');
        authPasswordInput?.focus();
        return;
      }

      if (!window.CiudadelaAuth) {
        showAuthError('No se pudo inicializar Supabase. Prueba el botón de invitado Demo.');
        return;
      }

      const prevText = authSubmitText?.textContent || 'Entrar al Campus';
      if (authSubmitBtn) {
        authSubmitBtn.disabled = true;
        authSubmitBtn.classList.add('opacity-70', 'cursor-wait');
      }
      if (authSubmitText) {
        authSubmitText.textContent = authMode === 'signup' ? 'Creando cuenta...' : 'Verificando credenciales...';
      }

      const res =
        authMode === 'signup'
          ? await window.CiudadelaAuth.signUp({ name, email, password })
          : await window.CiudadelaAuth.signIn({ email, password });

      if (authSubmitBtn) {
        authSubmitBtn.disabled = false;
        authSubmitBtn.classList.remove('opacity-70', 'cursor-wait');
      }
      if (authSubmitText) authSubmitText.textContent = prevText;

      if (res.error) {
        showAuthError(res.error);
        return;
      }

      if (res.needsEmailConfirm) {
        setAuthMode('login');
        if (authEmailInput) authEmailInput.value = email;
        showAuthInfo('Cuenta creada en Supabase. Revisa tu bandeja para confirmar tu correo o desactiva "Confirm email" en Supabase Auth.');
        return;
      }

      if (res.user) {
        await enterCampusWithUser(res.user);
        showCampusToast(`¡Bienvenido, ${student.name}!`);
      }
    });
  }

  async function bootstrapAuth() {
    if (!authGate || !campusApp) {
      selectLesson(progress.activeLessonId, true);
      return;
    }

    if (window.CiudadelaAuth) {
      const session = await window.CiudadelaAuth.getSession();
      if (session && session.user) {
        await enterCampusWithUser(session.user);
        return;
      }
      if (window.CiudadelaAuth.isDemoSession()) {
        enterCampusDemo();
        return;
      }
    }

    showAuthGate();
  }

  bootstrapAuth();
})();
