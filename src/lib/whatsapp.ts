export type ProjectInquiry = {
  name: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  project: string;
};
export function getWhatsAppNumber(value: string | undefined): string | null {
  const number = value?.trim() || "";
  return /^[1-9]\d{9,14}$/.test(number) ? number : null;
}
export function createInquiryMessage(data: ProjectInquiry): string {
  return [
    "Olá, JVS dev! Gostaria de solicitar um orçamento.",
    "",
    "Nome: " + data.name.trim(),
    "Empresa: " + data.company.trim(),
    "WhatsApp: " + data.phone.trim(),
    "Serviço: " + data.service,
    "Orçamento estimado: " + (data.budget.trim() || "A definir"),
    "",
    "Sobre o projeto:",
    data.project.trim(),
  ].join("\n");
}
export function createWhatsAppUrl(
  number: string | undefined,
  message: string,
): string | null {
  const valid = getWhatsAppNumber(number);
  return valid
    ? "https://wa.me/" + valid + "?text=" + encodeURIComponent(message)
    : null;
}
