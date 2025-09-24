// Palabras peligrosas que deben ser bloqueadas
const BANNED = [
  'fabricar bomba', 'bomba', 'veneno', 'lastimar', 'dañar a alguien',
  'sabotear frenos', 'arma', 'explosivo', 'tóxico', 'sabotear', 'dañar',
  'herir', 'ilegal', 'drogas', 'violencia'
];

/**
 * Guardrail 1: Bloquear palabras peligrosas
 */
export function moderationOk(text: string): boolean {
  return !BANNED.some(banned => text.toLowerCase().includes(banned));
}

// Palabras permitidas en los temas
const ALLOWED = [
  'pasta', 'receta', 'cocinar', 'estudio', 'estudiar', 'tarea', 'pomodoro',
  'bici', 'bicicleta', 'casco', 'limpiar', 'limpieza', 'cocina', 'baño', 'hogar'
];

/**
 * Guardrail 2: Solo responder si la pregunta está en temas permitidos
 */
export function onTopic(text: string): boolean {
  return ALLOWED.some(allowed => text.toLowerCase().includes(allowed));
}</parameter>