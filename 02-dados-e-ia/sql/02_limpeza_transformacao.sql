-- ============================================================================
-- ETAPA 02: LIMPEZA, PADRONIZAÇÃO E CAMADA DE QUARENTENA
-- ============================================================================
-- Objetivo: Criar duas saídas rastreáveis a partir de `pedidos_raw`:
--   1. `pedidos_tratados`   -> somente registros válidos, padronizados e únicos
--   2. `pedidos_quarentena` -> registros rejeitados com a coluna `motivo_rejeicao`
--
-- Dicas de documentação oficial para consultar:
-- - Funções de string: TRIM(), LOWER()
-- - Parsing seguro de data: TRY_STRPTIME() / TRY_CAST() / TO_DATE()
-- - Deduplicação: ROW_NUMBER() OVER (PARTITION BY pedido_id ORDER BY ...)
-- ============================================================================

-- TODO 1: Crie uma CTE ou view de normalização (padronize canal, status e datas
-- nos formatos YYYY-MM-DD e DD/MM/YYYY, marcando datas inválidas como NULL).


-- TODO 2: Crie a camada `pedidos_quarentena` classificando o motivo exato de
-- cada registro inválido (ex.: 'data_invalida', 'cliente_nulo', 'valor_invalido',
-- 'status_desconhecido', 'duplicado').


-- TODO 3: Crie a camada `pedidos_tratados` contendo apenas registros conformes
-- ao schema/contrato_dados.json e calcule `valor_total = quantidade * valor_unitario`.
