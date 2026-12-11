/**
 * Contrato de Rotas — API de Tarefas e Agendamentos
 *
 * TODO (Documentação do Framework HTTP escolhido — ex.: Express, Fastify ou node:http):
 * Conecte cada rota abaixo à camada de validação, regras de negócio e banco de dados.
 *
 * Rotas esperadas:
 * 1. GET    /health                   -> 200 { status: "ok", timestamp }
 * 2. POST   /agendamentos             -> 201 (criado) | 400/422 (inválido) | 409 (conflito de horário)
 * 3. GET    /agendamentos             -> 200 (suportar filtros ?status= e ?responsavel=)
 * 4. PATCH  /agendamentos/:id/status  -> 200 (atualizado) | 404 (não encontrado) | 422 (transição inválida)
 * 5. DELETE /agendamentos/:id         -> 204 (removido) | 404 (não encontrado)
 */

export const CONTRATO_ROTAS = [
  { method: "GET", path: "/health", statusEsperado: [200] },
  { method: "POST", path: "/agendamentos", statusEsperado: [201, 400, 409, 422] },
  { method: "GET", path: "/agendamentos", statusEsperado: [200] },
  { method: "PATCH", path: "/agendamentos/:id/status", statusEsperado: [200, 404, 422] },
  { method: "DELETE", path: "/agendamentos/:id", statusEsperado: [204, 404] },
];

export function registrarRotasAgendamentos(app, dependencias) {
  // TODO: registrar rotas no framework escolhido (Express/Fastify/etc.)
  // Dica: injete o repositório via `dependencias` para facilitar testes automatizados.
  throw new Error(
    "TODO: implementar registrarRotasAgendamentos() conforme a documentação do framework escolhido."
  );
}
