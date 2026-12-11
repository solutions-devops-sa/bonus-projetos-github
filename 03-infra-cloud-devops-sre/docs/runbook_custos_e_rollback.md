# Runbook de Observabilidade, Rollback e Controle de Custos

> Preencha este runbook antes de encerrar o laboratório. Em SRE/DevOps, saber **reverter uma falha** e **evitar desperdício de nuvem** vale tanto quanto fazer o deploy.

## 1. Como Verificar Saúde e Logs
- **Endpoint de Liveness (`/health`):** _Descreva o comando e a resposta esperada._
- **Endpoint de Readiness (`/ready`):** _Explique o que acontece quando `SIMULATE_NOT_READY=true`._
- **Leitura de logs estruturados (JSON):** _Qual comando usar para inspecionar erros rapidamente?_

## 2. Procedimento de Rollback (Se o Deploy Falhar)
1. **Detecção:** _Qual sinal indica falha (exit code no smoke test, status != 200, container reiniciando)?_
2. **Reversão:** _Como voltar imediatamente para a imagem identificada pela tag/SHA anterior?_
3. **Validação pós-rollback:** _Como confirmar que o serviço voltou a responder `200 OK`?_

## 3. Checklist Anti-Fatura — Como Apagar o Lab (Obrigatório Após Testar)

> Consulte o passo a passo completo por provedor em [GUIA_NUVEM_GRATUITA_E_LIMPEZA.md](../../GUIA_NUVEM_GRATUITA_E_LIMPEZA.md).

- [ ] **Evidências salvas antes de apagar:** prints, logs e `README.md` atualizados (não precisa deixar o lab ligado 24/7 para mostrar no portfólio).
- [ ] **Alerta de orçamento ativo** antes do lab (AWS Budgets / GCP Billing Budgets / Azure Cost Management Budgets).
- [ ] **Recursos destruídos via código:** `terraform destroy` (ou `docker stop && docker rm`) executado sem erros.
- [ ] **Limpeza de nível superior concluída:**
  - **Azure:** Resource Group exclusivo do lab excluído (`az group delete`).
  - **Google Cloud (GCP):** Projeto exclusivo do lab encerrado (`gcloud projects delete`).
  - **AWS:** Verificado no Tag Editor/Console que não sobraram instâncias EC2, NAT Gateways, Load Balancers, discos EBS, snapshots ou Elastic IPs soltos.
- [ ] **Conferência em 24 horas:** painel de faturamento revisado no dia seguinte confirmando custo diário zerado.
