/**
 * Agente Analizador: Extrae solo la primera oración como idea clave
 */
export function agenteAnalizar(texto: string): string | null {
  if (texto === 'SIN_RESULTADOS') {
    return null;
  }
  
  // Separa por punto y toma la primera parte
  const idea = texto.split(/[.!?]/)[0].trim();
  return idea || null;
}</parameter>