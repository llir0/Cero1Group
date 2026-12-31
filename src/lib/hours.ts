// Este archivo también se usa en el navegador: no importar aquí el esquema ni Zod.

/** En el orden en que se muestran. */
export const DAYS = [
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
  'domingo',
] as const;
export type Day = (typeof DAYS)[number];
export type DayHours = { open: string; close: string } | 'cerrado';
export type WeekHours = Record<Day, DayHours>;

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

/** Día y minuto actuales en Panamá, sin importar la zona horaria del dispositivo. */
export function panamaNow(now = new Date()): { day: Day; minutes: number } {
  const local = new Date(now.toLocaleString('en-US', { timeZone: 'America/Panama' }));
  return {
    day: DAYS[(local.getDay() + 6) % 7]!,
    minutes: local.getHours() * 60 + local.getMinutes(),
  };
}

/** Admite horarios que cierran pasada la medianoche (ej. 18:00 a 02:00). */
export function isOpen(week: WeekHours, now = new Date()): boolean {
  const { day, minutes } = panamaNow(now);
  const today = week[day];
  const yesterday = week[DAYS[(DAYS.indexOf(day) + 6) % 7]!];
  if (today !== 'cerrado') {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (minutes >= open && (minutes < close || close < open)) return true;
  }
  if (yesterday === 'cerrado') return false;
  const close = toMinutes(yesterday.close);
  return close < toMinutes(yesterday.open) && minutes < close;
}

/** "13:30" → "1:30 p. m." */
export function formatTime(time: string): string {
  const hour = Number(time.slice(0, 2));
  return `${hour % 12 || 12}:${time.slice(3)} ${hour < 12 ? 'a.' : 'p.'}\u00a0m.`;
}

export const formatDay = (hours: DayHours) =>
  hours === 'cerrado' ? 'Cerrado' : `${formatTime(hours.open)} a ${formatTime(hours.close)}`;

/** Agrupa días seguidos con el mismo horario: "Lunes a sábado: 7:00 a. m. a 6:00 p. m." */
export function summarizeHours(week: WeekHours): string[] {
  const groups: { from: Day; to: Day; text: string }[] = [];
  for (const day of DAYS) {
    const text = formatDay(week[day]);
    const last = groups.at(-1);
    if (last?.text === text) last.to = day;
    else groups.push({ from: day, to: day, text });
  }
  return groups.map(({ from, to, text }) =>
    capitalize(`${from === to ? from : `${from} a ${to}`}: ${text}`),
  );
}
