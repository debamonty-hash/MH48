// WhatsApp ordering helpers. Every order button on the site builds its link here.

/** Shop WhatsApp number in international format, digits only (no "+", no spaces). */
export const WHATSAPP_NUMBER = "918260850692";

/** The same number, written the way customers read it. */
export const WHATSAPP_DISPLAY = "+91 8260850692";

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

/** Opens a chat with the shop with `message` already typed in. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function cakeOrderMessage(name: string, price: number): string {
  return `Hi! I would like to order the ${name} priced at ${formatPrice(price)}. Please share the details.`;
}

export function cakeOrderLink(name: string, price: number): string {
  return whatsappLink(cakeOrderMessage(name, price));
}

export const CUSTOM_CAKE_MESSAGE =
  "Hi! I am interested in ordering a customised cake. Please share the available options.";

export const GENERAL_ORDER_MESSAGE =
  "Hi! I would like to order a cake from CAKE MH-48. Please share the details.";

export const CONTACT_MESSAGE = "Hi CAKE MH-48! I have a question about your cakes.";
