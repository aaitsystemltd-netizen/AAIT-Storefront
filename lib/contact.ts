// AAI.T. public contact details supplied for the shop's promotional material.
export const contact = { phone: "+85227576567", whatsapp: "85253991233" };
export function inquiryUrl(message: string) {
  return "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(message);
}
