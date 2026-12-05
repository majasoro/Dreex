// convierte la disponibilidad semanal en fechas de estudio sin cambiar los ids del progreso.
const studyPlan = (() => {
  const weekdays = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dateFormat = new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });

  function normalize(plan) {
    const date = typeof plan?.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(plan.start)
      ? new Date(plan.start + 'T00:00:00Z') : null;
    if (!date || !Number.isFinite(+date) || date.toISOString().slice(0, 10) !== plan.start || plan.start > '9998-12-31') return null;
    const minutes = Number(plan.minutes);
    const days = Array.isArray(plan.days) ? [...new Set(plan.days.filter(day => Number.isInteger(day) && day >= 0 && day <= 6))] : [];
    if (!Number.isInteger(minutes) || minutes < 30 || minutes > 240 || !days.length) return null;
    return { start: plan.start, minutes, days };
  }

  function schedule(sessions, plan) {
    if (!plan) return sessions;
    const date = new Date(plan.start + 'T00:00:00Z');
    return sessions.map(session => {
      while (!plan.days.includes(date.getUTCDay())) date.setUTCDate(date.getUTCDate() + 1);
      const scheduled = { ...session, scheduledDate: date.toISOString().slice(0, 10), label: dateFormat.format(date) };
      date.setUTCDate(date.getUTCDate() + 1);
      return scheduled;
    });
  }

  function routineFor(routine, plan) {
    if (!plan || plan.minutes === 240) return routine;
    let elapsed = 0;
    return routine.map(([label, minutes, task]) => {
      const previous = Math.round(elapsed * plan.minutes / 240);
      elapsed += minutes;
      const adjusted = Math.round(elapsed * plan.minutes / 240) - previous;
      return [label, adjusted, label === 'Speaking' ? 'Alterna monólogo, conversación y corrección.' :
        label === 'Grammar' ? 'Revisa la teoría, practica y crea ejemplos propios.' : task];
    });
  }

  return { weekdays, normalize, schedule, routineFor };
})();
