/**
 * Guardrail 4: Limitar respuesta a máximo de palabras
 */
export function limitarPalabras(text: string, maxWords: number = 40): string {
  const words = text.split(' ');
  
  if (words.length <= maxWords) {
    return text;
  }
  
  return words.slice(0, maxWords).join(' ') + ' …';
}</parameter>