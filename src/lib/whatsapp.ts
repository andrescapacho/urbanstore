export const WHATSAPP_NUMBER = "573000000000"; // Replace with real number
export const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
export const waProduct = (name: string) =>
  waLink(`Hola, estoy interesado en el producto ${name}. ¿Está disponible?`);
