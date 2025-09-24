// Base de datos con tips de la vida diaria
export const CORPUS = {
  pasta: "Para una pasta sencilla: hervir agua con sal, cocinar 8–10 min; saltear ajo en aceite, agregar tomate y sal; mezclar con un poco de agua de cocción.",
  estudio: "Usa Pomodoro: 25 min de foco + 5 de descanso. Haz lista de 3 tareas máximas y empieza por la más corta.",
  bicicleta: "Antes de salir en bici: revisa frenos y llantas, lleva agua, luces si es de noche y usa casco.",
  limpieza: "Para grasa ligera en cocina: mezcla agua + vinagre. Para manchas pegadas: bicarbonato con un poco de agua."
} as const;

export type CorpusTopic = keyof typeof CORPUS;</parameter>