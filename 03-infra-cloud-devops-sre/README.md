# Trilha 03 — Infraestrutura, Cloud & DevOps/SRE
## Projeto: Ambiente Base Modular e Pipeline de Deploy/Observabilidade em Laboratório

> **Mentor de IA indicado:** Arquiteto DevOps, Cloud & SRE (Kit Bônus)  
> **Conexão no E-Book:** Capítulo 4 (Mês 2 — Portfólio) e Capítulo 6 (Camadas Gratuitas com Consciência de Custo)

---

## 1. Contexto e Problema Real

Um time de produto precisa colocar no ar um pequeno serviço HTTP de diagnóstico e saúde (`app/health_app.py`), mas hoje todo deploy é manual, sem validação automatizada, sem verificação de saúde (*health check*), com permissões amplas demais e sem procedimento documentado de rollback ou desligamento. O resultado é:

- Deploys que quebram o serviço silenciosamente sem alerta ou reversão rápida.
- Configurações de rede e permissões criadas "no clique" sem rastreabilidade em código (IaC).
- Recursos esquecidos ligados na nuvem gerando surpresas na fatura.

Seu objetivo é estruturar um **ambiente base modular em laboratório** (container + IaC + CI/CD + observabilidade mínima + runbook de custos e rollback) seguindo o princípio do **menor privilégio** e **custo controlado**.

---

## 2. Arquitetura e Componentes

```mermaid
flowchart LR
    Dev["Git Push / Pull Request"] --> CI["GitHub Actions (Lint + Test + Build)"]
    CI --> Registry["Imagem Container (Tag Imutável / SHA)"]
    IaC["Terraform Modular (iac/)"] --> Net["Rede + Regras Restritas + IAM Menor Privilégio"]
    Registry --> Runtime["Container em Execução (/health e /ready)"]
    Runtime --> Obs["Logs Estruturados + Health Check + Alerta/Rollback"]
```

### Componentes que precisam existir
- **Serviço de referência (`app/health_app.py`):** aplicação mínima sem dependências externas que expõe `/health`, `/ready` e logs em JSON.
- **Container endurecido (`Dockerfile`):** imagem com versão fixada, usuário não-root e `HEALTHCHECK` configurado.
- **Infraestrutura como Código (`iac/main.tf` e `iac/variables.tf`):** define rede/porta restrita, tags obrigatórias (para rastreio de custo) e política de menor privilégio (pode ser testado localmente com `terraform validate` / `plan` ou em camada gratuita com alerta de orçamento).
- **Pipeline CI/CD (`.github/workflows/ci-cd.yml`):** valida código/container em PRs, publica artefato com tag rastreável e prevê estratégia de rollback.
- **Runbook de Custos e Rollback (`docs/runbook_custos_e_rollback.md`):** checklist obrigatório de rollback em incidente e de `destroy` para não deixar recursos ligados à toa.

---

## 3. Configuração e Implementação Guiada (Consulta à Documentação Oficial)

Resolva os `TODO` em cada arquivo lendo a documentação oficial correspondente:

1. **Docker & Containerização (`Dockerfile`):**
   - Consulte a documentação oficial de [Dockerfile Best Practices](https://docs.docker.com/build/building/best-practices/).
   - Fixe a versão da imagem base (evite `:latest`), crie e use um usuário sem privilégios de `root` e configure `HEALTHCHECK` apontando para `/health`.
2. **Infraestrutura como Código (`iac/variables.tf` e `iac/main.tf`):**
   - Consulte a documentação oficial do [Terraform](https://developer.hashicorp.com/terraform/docs) e do provedor escolhido (AWS, GCP, Azure ou Docker provider local para laboratório gratuito).
   - Configure variáveis sem valores sensíveis hardcoded, tags de identificação de custo (`environment`, `owner`, `managed_by`) e permissões estritamente limitadas ao necessário.
3. **Pipeline CI/CD (`.github/workflows/ci-cd.yml`):**
   - Consulte a documentação oficial do [GitHub Actions](https://docs.github.com/en/actions) (especialmente *permissions*, *secrets* e *environment protection*).
   - Implemente as etapas de: verificação de sintaxe/testes, build do container, validação do `health` em teste de fumaça (*smoke test*) e definição de rollback por tag/digest anterior.
4. **Observabilidade, Contas Gratuitas e Limpeza Pós-Lab (`docs/runbook_custos_e_rollback.md`):**
   - Antes de criar qualquer recurso em **AWS, Google Cloud (GCP) ou Microsoft Azure**, leia obrigatoriamente o [Guia de Contas Gratuitas e Como Apagar Seus Labs](../GUIA_NUVEM_GRATUITA_E_LIMPEZA.md).
   - Documente como verificar logs estruturados, como acionar rollback em menos de 5 minutos, como configurar o alerta de orçamento (Budget Alert) e o comando exato de encerramento (**`terraform destroy`**, exclusão de **Resource Group** no Azure, exclusão do **Projeto de lab** no GCP ou revisão de sobras na AWS) para **apagar tudo após o lab** e não deixar recursos cobrando à toa.

### Estrutura do Template

```text
03-infra-cloud-devops-sre/
├── README.md
├── Dockerfile
├── app/
│   └── health_app.py
├── iac/
│   ├── variables.tf
│   └── main.tf
├── .github/
│   └── workflows/
│       └── ci-cd.yml
└── docs/
    └── runbook_custos_e_rollback.md
```

---

## 4. Checklist de Entendimento ("Prova Real")

Só marque o projeto como concluído quando conseguir responder às perguntas abaixo sem hesitar:

- [ ] Qual a diferença entre `liveness` (`/health`) e `readiness` (`/ready`) em um ambiente containerizado?
- [ ] Por que usar `:latest` em produção e rodar containers como `root` são riscos operacionais e de segurança?
- [ ] Como o meu pipeline garante que segredos e credenciais de deploy não vazem nos logs ou no repositório?
- [ ] Se a versão recém-publicada começar a falhar no `/health`, qual é o passo a passo exato de rollback que documentei?
- [ ] Como garanti que nenhum recurso cobrável da nuvem fique ligado após o encerramento do laboratório?

### Prompt de Validação com o Arquiteto DevOps, Cloud & SRE

```text
Atue como o Arquiteto DevOps, Cloud & SRE (revisor técnico sênior).
Concluí o laboratório modular de container, IaC, CI/CD e runbook de rollback/custos.
Vou colar meu Dockerfile, o esqueleto Terraform/CI e minhas respostas da Prova Real.
1. Aponte falhas de confiabilidade, permissões excessivas ou risco de custo inesperado.
2. Simule um incidente real ("container sobe localmente mas falha no health check após deploy") e me faça perguntas para testar meu diagnóstico.
```
