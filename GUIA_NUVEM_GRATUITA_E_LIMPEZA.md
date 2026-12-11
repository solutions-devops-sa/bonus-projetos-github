# Guia Prático: Contas Gratuitas (AWS, Google Cloud e Azure) e Como Apagar Seus Labs Sem Surpresa na Fatura

> **Conectado ao Capítulo 6 (Recursos Gratuitos com Consciência de Custo) e ao Bônus de Projetos & Templates Guiados.**

Um dos erros mais comuns — e mais caros — de quem está começando em TI é criar uma conta na nuvem, seguir um tutorial e **esquecer uma máquina virtual, banco de dados, IP público ou Load Balancer ligado**.

Este guia mostra como praticar de forma **segura, controlada e com custo zero (ou mínimo avisado)** na **AWS**, **Google Cloud (GCP)** e **Microsoft Azure**, e como **apagar tudo corretamente ao terminar cada laboratório**.

---

## 0. Regra de Ouro Antes de Abrir Conta na Nuvem

1. **Comece sempre localmente primeiro:**
   - Trilha 01 (Dev), Trilha 02 (Dados & IA), Trilha 04 (SecOps) e Trilha 05 (Produto/QA) rodam **100% no seu computador** (Node/Python, SQLite/DuckDB, Docker) sem gastar 1 centavo em nuvem.
   - Mesmo na Trilha 03 (Cloud/DevOps/SRE), valide primeiro o `Dockerfile`, o app e o `terraform validate` localmente antes de provisionar qualquer recurso online.
2. **Entenda a diferença entre os dois tipos de gratuidade:**
   - **Créditos iniciais / Trial:** saldo promocional com prazo de validade (ex.: 30 dias ou 90 dias). Quando o prazo acaba ou o saldo zera, o uso passa a ser cobrado se você habilitar conta paga.
   - **Always Free / Free Tier mensal:** cotas mensais pequenas que continuam gratuitas dentro de limites rígidos (ex.: horas/mês, GB de armazenamento, requisições). **Se passar do limite, há cobrança.**
3. **Nunca confie só na memória:** antes de subir o primeiro recurso, configure **alerta de orçamento (Budget Alert)** e isole tudo em um **grupo/projeto exclusivo do lab** para apagar com um único comando.

---

## 1. Como Configurar Cada Nuvem com Segurança de Custo

### A) Amazon Web Services (AWS)

**Documentação oficial:** [AWS Free Tier](https://aws.amazon.com/free/) | [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

**Antes do primeiro laboratório (obrigatório):**
1. Ative **MFA (autenticação em dois fatores)** na conta Root imediatamente e **não use a conta Root no dia a dia** — crie um usuário/perfil IAM com o menor privilégio necessário.
2. Ative o **Free Tier Usage Alerts** nas preferências de faturamento (*Billing Preferences*) para receber e-mail automático antes de atingir 85% e 100% da cota gratuita.
3. Crie um **AWS Budget de custo zero/baixo** (ex.: alerta quando gasto real ou previsto passar de **US$ 1,00** e **US$ 5,00**).
4. **Atenção à Região:** escolha **sempre a mesma região** para todos os labs (ex.: `us-east-1` ou `sa-east-1`) e nunca saia criando recursos espalhados em várias regiões, pois fica difícil lembrar onde cada recurso foi criado.
5. **Coloque tags obrigatórias** em tudo (`project=lab-ti2027`, `delete_after_lab=true`).

**Como apagar o lab na AWS ao terminar:**
- Se usou Terraform: rode `terraform destroy` e confirme que **0 recursos** restaram.
- Se criou manualmente no console: abra o **AWS Resource Groups & Tag Editor** (filtrando por todas as regiões ou pela sua região do lab) e exclua nesta ordem:
  1. Load Balancers / NAT Gateways (costumam cobrar por hora!).
  2. Instâncias EC2 (*Terminate*, não apenas *Stop* — instância parada ainda cobra disco EBS e IP elástico!).
  3. Bancos RDS (desmarque criação de snapshot final se for só lab).
  4. **Volumes EBS**, **Snapshots** e **Elastic IPs** soltos (IP elástico não associado gera cobrança).
  5. Buckets S3 de teste (esvazie os objetos antes de deletar o bucket).

---

### B) Google Cloud Platform (GCP)

**Documentação oficial:** [Google Cloud Free Program](https://cloud.google.com/free/docs/free-cloud-features) | [Cloud Billing Budgets](https://cloud.google.com/billing/docs/how-to/budgets)

**Antes do primeiro laboratório (obrigatório):**
1. No menu **Faturamento (Billing) → Orçamentos e alertas (Budgets & alerts)**, crie um alerta baixo (ex.: **R$ 5,00** ou **US$ 1,00** com avisos em 50%, 90% e 100%).
   - *Atenção:* um alerta de orçamento **envia e-mail**, mas **não desliga recursos automaticamente** — você precisa apagar o lab ao terminar.
2. **Truque mais seguro do GCP — 1 Projeto por Laboratório:**
   - Crie um projeto novo exclusivo só para o estudo (ex.: `lab-devops-ti2027`).
   - Nunca misture recursos pessoais importantes no projeto do laboratório.

**Como apagar o lab no GCP ao terminar:**
- Se usou Terraform: rode `terraform destroy`.
- **Limpeza garantida:** vá em **IAM e administrador → Configurações (Settings)** do projeto do lab e clique em **Encerrar / Excluir projeto (Shut down)** — ou via CLI:
  ```bash
  gcloud projects delete ID_DO_PROJETO_DO_LAB
  ```
- Excluir o projeto inteiro desativa APIs, faturamento e remove VMs, redes, discos, IPs e bancos vinculados ao lab de uma só vez.

---

### C) Microsoft Azure

**Documentação oficial:** [Azure Free Account](https://azure.microsoft.com/free/) | [Azure Cost Management Budgets](https://learn.microsoft.com/azure/cost-management-billing/costs/tutorial-acm-create-budgets)

**Antes do primeiro laboratório (obrigatório):**
1. Em **Cost Management + Billing → Budgets**, crie um orçamento de aviso baixo (ex.: **R$ 10,00** ou **US$ 2,00**) com notificação por e-mail.
2. **Truque mais seguro do Azure — 1 Resource Group por Laboratório:**
   - Crie um **Resource Group** dedicado exclusivamente ao lab (ex.: `rg-lab-sre-ti2027`).
   - Coloque **todos** os recursos do laboratório (VM, rede, IP público, disco, container, Key Vault) dentro desse mesmo Resource Group.

**Como apagar o lab no Azure ao terminar:**
- Se usou Terraform: rode `terraform destroy`.
- **Limpeza garantida:** exclua o **Resource Group inteiro** no portal do Azure ou via Azure CLI:
  ```bash
  az group delete --name rg-lab-sre-ti2027 --yes --no-wait
  ```
- Isso remove automaticamente todos os recursos filhos criados dentro dele (discos, placas de rede, IPs públicos e bancos), evitando "sobras" invisíveis cobrando por hora.

---

## 2. Os 6 Recursos "Vilões" Que Mais Geram Cobrança Esquecida

Fique especialmente atento a estes itens em qualquer nuvem (muitos **não** entram em cota gratuita ou cobram por hora mesmo sem tráfego):

1. **NAT Gateway / Cloud NAT / Azure NAT:** cobra por hora só de existir ligado.
2. **Load Balancers (ALB/NLB/Application Gateway):** cobram taxa horária fixa mesmo sem acessos.
3. **IPs Públicos / Elastic IPs ociosos:** cobram quando ficam reservados ou sem uso adequado.
4. **Discos (EBS / Managed Disks / Persistent Disks) e Snapshots:** continuarão cobrando mesmo se a VM estiver *Stopped*.
5. **Bancos Gerenciados (RDS / Cloud SQL / Azure SQL) e Clusters Kubernetes (EKS/AKS/GKE):** podem consumir créditos ou gerar cobrança rapidamente se deixados ligados 24/7.
6. **APIs de IA / LLMs (OpenAI, Gemini API, Anthropic, Bedrock):** se usar APIs pagas em testes, configure **Hard Spending Limit** (limite mensal rígido) no painel da API antes de rodar qualquer script em loop.

---

## 3. Ritual Obrigatório Pós-Lab (5 Minutos Que Evitam Dor de Cabeça)

Nunca feche o computador após terminar um laboratório na nuvem sem concluir os **5 passos abaixo**:

- [ ] **1. Salvar evidências antes de destruir:** tire os prints, salve os logs e atualize o `README.md` do seu portfólio (você não precisa deixar o servidor ligado 24/7 para provar que construiu o projeto!).
- [ ] **2. Destruir via código:** execute `terraform destroy` (se usou IaC) e confirme a saída sem erros.
- [ ] **3. Limpeza de nível superior:** exclua o **Resource Group** (Azure), encerre o **Projeto** (GCP) ou revise o **Tag Editor / Resource Groups** (AWS).
- [ ] **4. Conferir sobras:** verifique especificamente **IPs públicos**, **discos/volumes**, **snapshots**, **Load Balancers** e **NAT Gateways**.
- [ ] **5. Checagem de 24 horas:** no dia seguinte, abra o painel de **Billing / Cost Management** da nuvem utilizada para confirmar que o gráfico de custo diário voltou a **R$ 0,00 / US$ 0,00**.

---

> **Dica de Ouro para Portfólio:** Recrutadores **não esperam** que um iniciante pague servidor em nuvem o mês inteiro só para manter um lab no ar. Um repositório limpo com **arquitetura clara, código IaC, prints/vídeo curto de 1 minuto da execução e runbook de rollback + `destroy`** demonstra **muito mais senioridade e consciência de custo (FinOps)** do que um servidor esquecido ligado.
