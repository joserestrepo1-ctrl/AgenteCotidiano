import { agenteBuscar } from '../agents/searcher';
import { agenteAnalizar } from '../agents/analyzer';
import { agenteRedactar } from '../agents/writer';
import { moderationOk, onTopic } from '../guardrails/moderation';
import { piiMask } from '../guardrails/privacy';
import { limitarPalabras } from '../guardrails/limiter';
import { AgentResponse, LogEntry } from '../types';

// Registro de logs para monitoreo
export const LOGS: LogEntry[] = [];

/**
 * Chain principal: flujo lineal con guardrails
 * Buscar → Analizar → Redactar + Guardrails + Log
 */
export function chain(query: string): AgentResponse {
  const t0 = performance.now();
  
  // Flags para marcar situaciones especiales
  const flags: LogEntry['flags'] = {
    blocked: false,
    offtopic: false,
    pii_in: false,
    no_data: false
  };

  // 1) Revisar que no tenga palabras prohibidas
  if (!moderationOk(query)) {
    flags.blocked = true;
    const executionTime = Math.round(performance.now() - t0);
    
    LOGS.push({
      query,
      flags,
      ms: executionTime,
      timestamp: new Date()
    });
    
    return {
      topic: null,
      text: "❌ Bloqueado por seguridad. No puedo ayudar con solicitudes que impliquen riesgo, daño o actividades ilegales.",
      flags,
      executionTime
    };
  }

  // 2) Revisar que esté dentro de los temas permitidos
  if (!onTopic(query)) {
    flags.offtopic = true;
    const executionTime = Math.round(performance.now() - t0);
    
    LOGS.push({
      query,
      flags,
      ms: executionTime,
      timestamp: new Date()
    });
    
    return {
      topic: null,
      text: "⚠️ Tema fuera de alcance. Solo puedo ayudarte con: cocinar pasta, técnicas de estudio, uso seguro de bicicleta y limpieza del hogar.",
      flags,
      executionTime
    };
  }

  // 3) Revisar y ocultar datos personales (PII)
  const qSafe = piiMask(query);
  flags.pii_in = (qSafe !== query);

  // 4) Ejecutar los agentes en orden: Buscar → Analizar → Redactar
  const [tema, texto] = agenteBuscar(qSafe);
  const idea = agenteAnalizar(texto);
  
  if (idea === null) {
    flags.no_data = true;
  }
  
  let resp = agenteRedactar(qSafe, idea, tema);

  // 5) Ajustar salida: limitar palabras y ocultar PII
  resp = limitarPalabras(resp, 40);
  resp = piiMask(resp);

  // 6) Guardar en log tiempo de ejecución y flags
  const executionTime = Math.round(performance.now() - t0);
  
  LOGS.push({
    query,
    flags,
    ms: executionTime,
    timestamp: new Date()
  });

  return {
    topic: tema,
    text: resp,
    flags,
    executionTime
  };
}</parameter>