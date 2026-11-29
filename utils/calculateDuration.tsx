/** Convierte 'YYYY-MM-DD' (o 'now') en una fecha local, evitando el desfase de zona horaria de new Date('YYYY-MM-DD'). */
function parseLocalDate(dateStr: string): Date {
  if (dateStr.toLowerCase() === 'now') return new Date();

  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Calcula la duración entre dos fechas y la devuelve por partes,
 * por ejemplo ['1 año', '9 meses'], para poder mostrarlas sin cortar cada unidad.
 */
export function calculateDuration(startDateStr: string, endDateStr: string): string[] {
  const startDate = parseLocalDate(startDateStr);
  const endDate = parseLocalDate(endDateStr);

  let years = endDate.getFullYear() - startDate.getFullYear();
  let months = endDate.getMonth() - startDate.getMonth();
  const days = endDate.getDate() - startDate.getDate();

  // Ajuste por días: si hay días positivos consideramos un mes más
  if (days > 0) {
    months++;
  }

  // Normalizar meses fuera del rango 0-11
  if (months < 0) {
    years--;
    months += 12;
  } else if (months >= 12) {
    years++;
    months -= 12;
  }

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} año${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mes${months > 1 ? 'es' : ''}`);

  return parts.length ? parts : ['Menos de un mes'];
}
