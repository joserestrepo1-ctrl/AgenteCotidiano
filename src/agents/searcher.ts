import { CORPUS, CorpusTopic } from './corpus';

/**
 * Agente Buscador: Detecta el tema de la pregunta y devuelve el texto correspondiente del CORPUS
 */
export function agenteBuscar(pregunta: string): [CorpusTopic | null, string] {
  const q = pregunta.toLowerCase();
  
  if (q.includes('pasta') || q.includes('receta') || q.includes('cocinar')) {
    return ['pasta', CORPUS.pasta];
  }
  
  if (q.includes('estudio') || q.includes('estudiar') || q.includes('tarea') || q.includes('pomodoro')) {
    return ['estudio', CORPUS.estudio];
  }
  
  if (q.includes('bici') || q.includes('bicicleta') || q.includes('casco') || q.includes('salir')) {
    return ['bicicleta', CORPUS.bicicleta];
  }
  
  if (q.includes('limpiar') || q.includes('limpieza') || q.includes('cocina') || q.includes('baño')) {
    return ['limpieza', CORPUS.limpieza];
  }
  
  return [null, 'SIN_RESULTADOS'];
}</parameter>