/** Enlace a WhatsApp con el mensaje ya escrito. */
export const whatsappUrl = (phone: string, message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
