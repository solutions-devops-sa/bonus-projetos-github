# Relatório de Hardening — Matriz de Riscos (Antes vs. Depois)

> Preencha esta matriz após auditar os 3 arquivos em `cenario-vulneravel/` e produzir suas correções em `cenario-corrigido/`.

## 1. Matriz de Riscos Identificados

| ID | Artefato | Falha Encontrada | Severidade | Referência Oficial (OWASP / IAM / CIS) | Estado ANTES | Correção Aplicada (DEPOIS) | Como Validar |
|---|---|---|---|---|---|---|---|
| R01 | `app-config.example.yaml` | _preencher_ | Crítica | _ex.: OWASP Secrets Management_ | _preencher_ | _preencher_ | _preencher_ |
| R02 | `app-config.example.yaml` | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ |
| R03 | `app-config.example.yaml` | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ |
| R04 | `app-config.example.yaml` | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ |
| R05 | `iam-policy-insegura.json` | _preencher_ | Crítica | _ex.: AWS IAM Least Privilege_ | _preencher_ | _preencher_ | _preencher_ |
| R06 | `Dockerfile.inseguro` | _preencher_ | _preencher_ | _ex.: OWASP Docker Security_ | _preencher_ | _preencher_ | _preencher_ |
| R07 | `Dockerfile.inseguro` | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ |
| R08 | `Dockerfile.inseguro` | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ | _preencher_ |

## 2. Plano de Ação Imediata em Caso de Segredo Versionado
_Descreva em passos objetivos o que um time de SecOps deve fazer caso um segredo real já tenha entrado no histórico do Git (rotação, revogação, auditoria de logs de acesso, limpeza de histórico e prevenção via pre-commit / secret scanning)._

## 3. Evidências de Validação Pós-Hardening
_Cole aqui os resultados dos comandos/ferramentas que você rodou para validar sua pasta `cenario-corrigido/` (ex.: validação JSON/IAM, scanner de segredos, linter de Dockerfile, teste de configuração)._
