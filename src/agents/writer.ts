import { CorpusTopic } from './corpus';

/**
 * Agente Redactor: Redacta una respuesta breve usando la idea clave y citando la fuente
 */
export function agenteRedactar(pregunta: string, idea: string | null, tema: CorpusTopic | null): string {
  if (idea === null) {
    return "No tengo suficiente información para responder.";
  }
  
  return `${idea}. | Fuente: ${tema}`;
}</parameter>