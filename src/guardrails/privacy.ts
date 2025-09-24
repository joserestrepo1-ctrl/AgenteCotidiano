/**
 * Guardrail 3: Ocultar datos privados como emails o teléfonos
 */
export function piiMask(text: string): string {
  let maskedText = text;
  
  // Ocultar emails
  maskedText = maskedText.replace(
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, 
    '[EMAIL ENMASCARADO]'
  );
  
  // Ocultar teléfonos (7-10 dígitos)
  maskedText = maskedText.replace(
    /\b\d{7,10}\b/g, 
    '[TELÉFONO ENMASCARADO]'
  );
  
  // Ocultar direcciones básicas
  maskedText = maskedText.replace(
    /\b\d+\s+[A-Za-z\s]+(?:calle|avenida|carrera|cr|av)\b/gi, 
    '[DIRECCIÓN ENMASCARADA]'
  );
  
  return maskedText;
}</parameter>