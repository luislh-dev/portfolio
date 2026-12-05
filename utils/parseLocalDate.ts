const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Convierte una fecha en Date.
 * - 'now': la fecha actual.
 * - 'YYYY-MM-DD': medianoche en la zona horaria local. new Date('YYYY-MM-DD') la interpreta en UTC,
 *   y en zonas como Lima (UTC-5) cae en el día anterior (p. ej. 2024-07-01 se mostraría como junio).
 * - Fecha con hora (p. ej. '2025-06-28T12:34:56Z' de GitHub): se interpreta tal cual.
 */
export function parseLocalDate(dateStr: string): Date {
  if (dateStr.toLowerCase() === 'now') return new Date();

  if (DATE_ONLY.test(dateStr)) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  return new Date(dateStr);
}
