import test from "node:test";
import assert from "node:assert/strict";
import {
  getWhatsAppNumber,
  createInquiryMessage,
  createWhatsAppUrl,
} from "../src/lib/whatsapp.ts";
test("configuração ausente ou inválida não gera link", () => {
  for (const value of [
    undefined,
    "",
    "   ",
    "+55 12 99999-9999",
    "abc",
    "0123456789",
    "123",
    "1234567890123456",
  ]) {
    assert.equal(getWhatsAppNumber(value), null);
    assert.equal(createWhatsAppUrl(value, "Olá"), null);
  }
});
test("telefone internacional configurado e válido gera destino correto", () => {
  assert.equal(getWhatsAppNumber(" 5512999999999 "), "5512999999999");
  assert.equal(
    new URL(createWhatsAppUrl("5512999999999", "Olá")).pathname,
    "/5512999999999",
  );
});
test("mensagem preserva acentos, quebras e caracteres sem alterar URL", () => {
  const data = {
    name: " Ana ",
    company: "Café & Cia",
    phone: "(12) 99999-9999",
    service: "Sites institucionais",
    budget: "",
    project: "Quero uma página com café, reservas & informações. #projeto",
  };
  const message = createInquiryMessage(data);
  const url = new URL(createWhatsAppUrl("5512999999999", message));
  assert.equal(url.searchParams.get("text"), message);
  assert.equal(url.searchParams.size, 1);
  assert.equal(url.hash, "");
  assert.ok(message.includes("Nome: Ana\n"));
  assert.ok(message.includes("Orçamento estimado: A definir"));
  assert.ok(message.includes(data.project));
});
