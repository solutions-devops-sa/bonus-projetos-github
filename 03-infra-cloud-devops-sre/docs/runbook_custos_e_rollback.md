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

## 3. Checklist Anti-Fatura (Obrigatório Após o Laboratório)
- [ ] Alerta de orçamento configurado na conta de nuvem (se aplicável).
- [ ] Nenhum recurso ocioso (VMs, Load Balancers, IPs públicos, bancos) deixado ligado.
- [ ] Comando de encerramento testado e documentado (`terraform destroy` / `docker stop && docker rm`).
