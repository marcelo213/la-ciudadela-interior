# La Ciudadela Interior (Prokoptôn) — Plataforma EdTech de Estoicismo Práctico

Plataforma web **Full-Stack** de venta y campus interactivo (LMS) para un curso de **Estoicismo Práctico**, construida integrando **4 pantallas editoriales de Google Stitch** con **HTML5, Tailwind CSS, JavaScript Vanilla (ES6+)** y backend real en **Supabase (Auth + PostgreSQL + Row Level Security)**.

> **Demo en vivo:** _(Agrega aquí tu URL de Vercel cuando despliegues este proyecto)_

## Flujo completo de la plataforma (4 páginas conectadas)

1. **`index.html` — Introducción e Invitación:** portada editorial con bloque destacado del programa **La Ciudadela Interior · Estoicismo Práctico**, 5 escenas de la vida moderna y navegación al temario o al Campus.
2. **`curso.html` — El Curso (Crónica Cinematográfica):** narrativa visual de los 4 filósofos clásicos, las 4 virtudes, estructura de 3 Temporadas (15 clases + quizzes) y acceso a inscripción.
3. **`pago.html` — Checkout (Modo Demo + Registro Real):** cambio de moneda (`PEN S/` ↔ `USD $`), 4 métodos de pago (**Tarjeta, Yape/Plin, PagoEfectivo, PayPal**), cupón funcional (`STOA10` para `-10%`), opción de factura (RUC), botón **"Usar datos demo"** y creación automática de cuenta real en **Supabase Auth**.
4. **`campus.html` — Campus del Estudiante Protegido (LMS + Supabase):**
   - **Verificación de acceso real:** portal de inicio de sesión y registro con **Supabase Auth**, más un botón **"Entrar como invitado Demo"** pensado para que reclutadores puedan probar el Campus en 1 clic.
   - **Persistencia en la nube (PostgreSQL + RLS):** cada estudiante guarda y sincroniza de forma privada su perfil, foto de avatar (recortada y comprimida a 240×240 px vía Canvas), clases completadas, puntajes de quizzes y notas por clase.
   - **Barra lateral fija de altura completa:** marca superior, temario interactivo y panel fijo inferior con indicador de sincronización (`Nube Supabase` / `Modo Demo`), configuración de perfil y cierre de sesión real (**Salir**).
   - **Dashboard de progreso dinámico:** barra de `% completado`, videos realizados/pendientes, quizzes aprobados con promedio real, temporada actual y botón *"Continuar donde te quedaste"*.
   - **15 clases navegables en 3 temporadas** con reproductor interactivo (Play/Pause, barra de progreso clicable, velocidad `1x–2x`), resumen, citas clave, ejercicio del día y **notas personales auto-guardadas**.
   - **6 Laboratorios interactivos de *Askêsis*:** Simulador físico SVG animado del Arquero de Cicerón, Clasificador de Dicotomía del Control, Simplificación de Marco Aurelio, Cuaderno Kephalaia, *Phantasia Kataléptiké* y Hablar como Estoico.
   - **Quizzes evaluables**, **8 Frases para analizar**, **4 Libros desbloqueables** y **Certificado de Finalización descargable en PNG** (`Canvas API`).

## Arquitectura y optimizaciones

- **Seguridad con Row Level Security (RLS):** las tablas `public.profiles` y `public.course_progress` en Supabase PostgreSQL restringen lectura y escritura estrictamente a `auth.uid() = user_id`.
- **Optimización de assets:** extracción del emblema base64 incrustado (~1.2 MB repetido por pantalla) a un único archivo compartido `assets/logo-ciudadela.png`, reduciendo el peso total de los HTML en más de un **90%**.

## Cómo probarlo en local

```bash
python -m http.server 5502
```

Abre `http://localhost:5502` en tu navegador.
