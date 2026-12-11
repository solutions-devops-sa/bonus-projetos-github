/**
 * Entidade de domínio: Agendamento / Tarefa
 *
 * Este arquivo define apenas o contrato base e os pontos onde você deve
 * implementar validações lendo a documentação oficial da ferramenta escolhida.
 */

export const STATUS_PERMITIDOS = Object.freeze([
  "pendente",
  "confirmado",
  "concluido",
  "cancelado",
]);

/**
 * Transições válidas de status (regra de negócio sugerida).
 * Exemplo: um agendamento "cancelado" não deve voltar para "concluido".
 */
export const TRANSICOES_VALIDAS = Object.freeze({
  pendente: ["confirmado", "cancelado"],
  confirmado: ["concluido", "cancelado"],
  concluido: [],
  cancelado: [],
});

/**
 * TODO (Documentação: Zod / validação nativa JS):
 * Implemente a validação de entrada para criação de agendamento:
 * - titulo: string obrigatória (mín. 3, máx. 120 caracteres)
 * - responsavel: string obrigatória
 * - inicioIso: string de data/hora ISO-8601 válida e no futuro
 * - duracaoMinutos: inteiro positivo entre 15 e 480
 */
export function validarNovoAgendamento(payload) {
  throw new Error(
    "TODO: implementar validarNovoAgendamento() consultando a documentação oficial de validação."
  );
}

/**
 * TODO (Regra de negócio):
 * Verifique se a mudança de statusAtual -> novoStatus é permitida em TRANSICOES_VALIDAS.
 */
export function podeTransicionarStatus(statusAtual, novoStatus) {
  throw new Error(
    "TODO: implementar podeTransicionarStatus() usando TRANSICOES_VALIDAS."
  );
}
