# Trilha 02 — Dados & IA
## Projeto: Pipeline de Consulta e Análise de Dados com Validação de Schema e Perguntas de Negócio

> **Mentor de IA indicado:** Especialista em Dados & IA (Kit Bônus)  
> **Conexão no E-Book:** Capítulo 4 (Mês 2 — Portfólio com Problemas Reais) e Capítulo 6 (Ferramentas Gratuitas e Documentação Oficial)

---

## 1. Contexto e Problema Real

Uma operação de comércio digital exporta diariamente um arquivo CSV de pedidos (`data/pedidos_brutos.csv`) a partir de três canais (Site, App e WhatsApp). A liderança quer tomar decisões sobre receita, taxa de cancelamento e desempenho por categoria — mas o último relatório apresentou **números que não batem com o financeiro** porque o arquivo bruto contém:

- Pedidos duplicados com o mesmo `pedido_id`.
- Valores nulos ou negativos em quantidade e preço unitário.
- Datas em formatos misturados e até datas impossíveis.
- Status e canais escritos com maiúsculas/minúsculas e espaços inconsistentes.

Seu objetivo é montar um **pipeline reprodutível de validação, limpeza e análise** (em SQL com DuckDB/PostgreSQL/SQLite ou Python + SQL) que separe dados confiáveis de quarentena, responda às perguntas de negócio e documente claramente as limitações encontradas.

---

## 2. Arquitetura e Componentes

```mermaid
flowchart LR
    Raw["data/pedidos_brutos.csv (Dados Brutos)"] --> Check["01_validacao_schema.sql (Auditoria & Quarentena)"]
    Check --> Clean["02_limpeza_transformacao.sql (Camada Tratada)"]
    Check --> Quarantine["Tabela/Relatório de Rejeitados"]
    Clean --> Metrics["03_metricas_negocio.sql (KPIs Confiáveis)"]
    Metrics --> Report["docs/limitacoes_template.md (Decisões & Limitações)"]
```

### Componentes que precisam existir
- **Contrato de Dados (`schema/contrato_dados.json`):** define tipos esperados, nulabilidade, faixas válidas e domínios permitidos.
- **Etapa 1 — Validação e Quarentena (`sql/01_validacao_schema.sql`):** identifica e contabiliza cada anomalia *antes* de excluir qualquer linha silenciosamente.
- **Etapa 2 — Limpeza e Padronização (`sql/02_limpeza_transformacao.sql`):** gera uma tabela/view limpa com deduplicação explícita, datas normalizadas e texto padronizado.
- **Etapa 3 — Perguntas de Negócio (`sql/03_metricas_negocio.sql`):** responde 5 perguntas objetivas de negócio com definição explícita do que entra e do que fica fora do cálculo.
- **Documento de Limitações (`docs/limitacoes_template.md`):** registra quantas linhas foram rejeitadas, hipóteses assumidas e riscos para decisão (e, opcionalmente, um resumo executivo validado contra dados reais se testar apoio de LLM/RAG).

---

## 3. Configuração e Implementação Guiada (Consulta à Documentação Oficial)

Escolha uma ferramenta gratuita e leve (ex.: [DuckDB](https://duckdb.org/docs/), [PostgreSQL](https://www.postgresql.org/docs/), [SQLite](https://www.sqlite.org/docs.html) ou Python com [pandas](https://pandas.pydata.org/docs/) / [Polars](https://docs.pola.rs/)) e resolva os `TODO` consultando a documentação oficial:

1. **Inspeção e leitura do CSV bruto:**
   - Consulte a documentação da sua ferramenta sobre importação de CSV sem inferência cega de tipos (ex.: importar como texto inicialmente para não perder linhas malformadas).
2. **Validação contra o contrato (`sql/01_validacao_schema.sql`):**
   - Escreva consultas para detectar: `pedido_id` duplicados, `cliente_id` nulo/vazio, datas fora do padrão `YYYY-MM-DD`, `quantidade <= 0`, `valor_unitario <= 0` e valores de `status` fora do domínio esperado.
3. **Limpeza rastreável (`sql/02_limpeza_transformacao.sql`):**
   - Consulte funções oficiais de string (`TRIM`, `LOWER`), tratamento de nulos (`COALESCE`), datas (`TRY_CAST` / `STRPTIME` / `TO_DATE`) e funções de janela (`ROW_NUMBER() OVER (PARTITION BY ...)`).
   - Decida e documente sua regra de desempate para duplicatas.
4. **Cálculo de métricas confiáveis (`sql/03_metricas_negocio.sql`):**
   - Responda às 5 perguntas de negócio deixando explícito se **receita líquida** exclui pedidos `cancelado` e `reembolsado`.
5. **Documentação de limitações (`docs/limitacoes_template.md`):**
   - Preencha a tabela de qualidade (% de registros válidos vs. quarentena) e explique o impacto financeiro das linhas problemáticas.
   - *(Opcional para quem mira IA/LLMs):* monte um prompt estruturado que receba apenas a tabela agregada já validada e avalie se o LLM inventa algum número fora dos dados fornecidos.

### Estrutura do Template

```text
02-dados-e-ia/
├── README.md
├── data/
│   └── pedidos_brutos.csv
├── schema/
│   └── contrato_dados.json
├── sql/
│   ├── 01_validacao_schema.sql
│   ├── 02_limpeza_transformacao.sql
│   └── 03_metricas_negocio.sql
└── docs/
    └── limitacoes_template.md
```

---

## 4. Checklist de Entendimento ("Prova Real")

Só marque o projeto como concluído quando conseguir responder às perguntas abaixo com clareza:

- [ ] Quais anomalias exatas eu encontrei em `data/pedidos_brutos.csv` e quantas linhas foram afetadas por cada tipo?
- [ ] Qual regra eu usei para tratar `pedido_id` duplicados e por que essa regra faz sentido para o negócio?
- [ ] Qual a diferença entre **receita bruta**, **receita confirmada (paga)** e **taxa de cancelamento/reembolso** nas minhas queries?
- [ ] Por que devo separar linhas inválidas em uma camada de quarentena em vez de simplesmente rodar `DELETE` silencioso?
- [ ] Se um gestor perguntar "posso confiar 100% nesse número hoje?", quais limitações dos dados eu precisaria informar com transparência?

### Prompt de Validação com o Especialista em Dados & IA

```text
Atue como o Especialista em Dados & IA (revisor técnico sênior).
Concluí o pipeline guiado de validação de schema e análise de negócio.
Vou colar minhas queries SQL (validação, limpeza e métricas) e meu resumo de limitações.
1. Verifique se existe algum risco de contagem dupla, divisão por zero ou filtro silencioso errado.
2. Questione minhas decisões de deduplicação e tratamento de nulos.
3. Faça 3 perguntas técnicas que um gestor de dados faria em entrevista sobre esse projeto.
```
