-- ============================================================================
-- ETAPA 01: VALIDAÇÃO DE SCHEMA E AUDITORIA DE QUALIDADE
-- ============================================================================
-- Objetivo: Antes de limpar ou calcular qualquer métrica, mapear e quantificar
-- todas as inconsistências presentes na tabela bruta `pedidos_raw`.
--
-- Documentação recomendada:
-- - DuckDB CSV & Data Types: https://duckdb.org/docs/
-- - PostgreSQL Functions:    https://www.postgresql.org/docs/
-- ============================================================================

-- TODO 1: Contagem total de linhas brutas vs. contagem de pedido_id distintos.
-- Escreva a query abaixo:


-- TODO 2: Listar quais pedido_id aparecem duplicados (GROUP BY + HAVING).
-- Escreva a query abaixo:


-- TODO 3: Identificar linhas com campos obrigatórios nulos ou vazios
-- (cliente_id, categoria, valor_unitario).
-- Escreva a query abaixo:


-- TODO 4: Identificar anomalias numéricas (quantidade <= 0 ou valor_unitario <= 0).
-- Escreva a query abaixo:


-- TODO 5: Auditar valores distintos de `canal` e `status` (antes da padronização)
-- e datas que não respeitam YYYY-MM-DD ou são calendariamente inválidas.
-- Escreva a query abaixo:
