# Relatório de Qualidade de Dados e Limitações

> Preencha este documento após executar as etapas 01, 02 e 03. Ele é parte essencial do seu portfólio porque mostra maturidade analítica e transparência.

## 1. Resumo de Qualidade dos Dados

| Indicador | Quantidade | % do Total |
|---|---:|---:|
| Linhas brutas recebidas (`pedidos_raw`) | _preencher_ | 100% |
| Registros válidos (`pedidos_tratados`) | _preencher_ | _preencher_ |
| Registros enviados para quarentena (`pedidos_quarentena`) | _preencher_ | _preencher_ |

## 2. Anomalias Encontradas e Regras Aplicadas

| Tipo de Anomalia | Exemplo Encontrado | Decisão Tomada | Justificativa de Negócio |
|---|---|---|---|
| Duplicidade de `pedido_id` | _preencher_ | _preencher_ | _preencher_ |
| Data malformada / inválida | _preencher_ | _preencher_ | _preencher_ |
| Quantidade ou preço <= 0 | _preencher_ | _preencher_ | _preencher_ |
| Campos nulos (`cliente_id`, `categoria`, etc.) | _preencher_ | _preencher_ | _preencher_ |
| Status fora do contrato (`estornado_manual`) | _preencher_ | _preencher_ | _preencher_ |

## 3. Limitações Conhecidas e Recomendações ao Time de Engenharia

- **Impacto nas métricas:** _Explique o que pode estar subestimado ou superestimado caso os registros em quarentena representem vendas reais._
- **Correções na origem:** _Liste 2 a 3 validações que deveriam existir no sistema de checkout antes da exportação do CSV._
