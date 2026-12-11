/**
 * Testes Automatizados — Template Guiado (Trilha 01)
 *
 * Documentação oficial recomendada:
 * https://nodejs.org/api/test.html (ou Vitest / Jest)
 *
 * TODO: implemente cada cenário abaixo usando um banco isolado de teste
 * e valide tanto o código HTTP quanto o corpo JSON da resposta.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { STATUS_PERMITIDOS } from "../src/entities/agendamento.js";

describe("API de Tarefas e Agendamentos", () => {
  it("deve manter os 4 status base definidos na entidade", () => {
    assert.deepEqual(STATUS_PERMITIDOS, [
      "pendente",
      "confirmado",
      "concluido",
      "cancelado",
    ]);
  });

  it.todo("POST /agendamentos — deve criar agendamento válido retornando 201");
  it.todo("POST /agendamentos — deve rejeitar data no passado ou campos ausentes (400/422)");
  it.todo("POST /agendamentos — deve bloquear conflito de horário do mesmo responsável (409)");
  it.todo("PATCH /agendamentos/:id/status — deve impedir transição inválida (ex.: cancelado -> concluido)");
  it.todo("DELETE /agendamentos/:id — deve retornar 404 para ID inexistente");
});
