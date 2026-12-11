# Trilha 04 — Cibersegurança (Defensiva & SecOps)
## Projeto: Checklist e Hardening de Ambiente com Revisão de Permissões e Segredos

> **Mentor de IA indicado:** Especialista em Cibersegurança & SecOps (Kit Bônus)  
> **Conexão no E-Book:** Capítulo 4 (Mês 2 — Portfólio) e Capítulo 6 (Referências Oficiais: OWASP, CIS, IAM)

---

## 1. Contexto e Problema Real

Você entrou como analista júnior de Segurança Defensiva / SecOps e recebeu os arquivos de configuração de um serviço interno prestes a ir para homologação (`cenario-vulneravel/`). Em uma revisão rápida, o time percebeu sinais preocupantes:

- Credenciais e tokens escritos diretamente em arquivo versionado.
- Política IAM com permissão administrativa irrestrita (`*`) em todos os recursos.
- Portas administrativas e banco de dados abertos para toda a internet (`0.0.0.0/0`).
- Container rodando como `root`, modo `DEBUG` ligado e ausência de cabeçalhos básicos de proteção HTTP.

Seu objetivo é **mapear os riscos com base em documentação oficial (OWASP, IAM, CIS)**, criar versões corrigidas seguindo o **princípio do menor privilégio** (em uma nova pasta `cenario-corrigido/`) e documentar o **antes e depois** com evidências verificáveis.

---

## 2. Arquitetura e Componentes

```mermaid
flowchart LR
    Audit["cenario-vulneravel/ (3 Artefatos Inseguros)"] --> Map["Mapeamento de Riscos (OWASP / IAM / CIS)"]
    Map --> Fix["cenario-corrigido/ (Arquivos Endurecidos)"]
    Fix --> Verify["Validação Antes vs. Depois (Checklist & Evidências)"]
    Verify --> Report["relatorio/matriz_riscos_antes_depois.md"]
```

### Componentes que precisam existir
- **Cenário Vulnerável (`cenario-vulneravel/`):**
  - `app-config.example.yaml` — configuração de aplicação e rede com falhas intencionais (segredos fictícios hardcoded, debug ativo, CORS aberto, TLS desativado).
  - `iam-policy-insegura.json` — política de acesso excessivamente permissiva.
  - `Dockerfile.inseguro` — imagem sem versão fixa, rodando como `root` e copiando arquivos sensíveis.
- **Cenário Corrigido (`cenario-corrigido/` — criado por você):** versões endurecidas dos três artefatos + `.dockerignore`.
- **Relatório de Hardening (`relatorio/matriz_riscos_antes_depois.md`):** tabela estruturada com severidade, referência oficial, risco de negócio, correção aplicada e método de validação.

> **Aviso de segurança e custos:** todos os valores em `cenario-vulneravel/` são **placeholders fictícios** para fins estritamente educacionais em ambiente local. Nunca exponha credenciais reais em repositórios. Caso decida testar políticas IAM ou configurações em conta gratuita de **AWS, Google Cloud ou Azure**, siga antes o [Guia de Contas Gratuitas e Como Apagar Seus Labs](../GUIA_NUVEM_GRATUITA_E_LIMPEZA.md) (ative MFA na conta root, configure alerta de orçamento e apague os recursos de lab ao finalizar).

---

## 3. Configuração e Implementação Guiada (Consulta à Documentação Oficial)

Consulte as documentações oficiais abaixo para identificar **todas** as falhas escondidas em `cenario-vulneravel/` e propor correções justificadas:

1. **Revisão de Segredos e Configuração de Aplicação (`app-config.example.yaml`):**
   - Consulte o [OWASP Top 10](https://owasp.org/www-project-top-ten/) (especialmente *Security Misconfiguration* e *Identification and Authentication Failures*) e o [OWASP Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html).
   - Remova segredos fixos do YAML (substituindo por injeção via Cofre de Segredos / variáveis de ambiente), desative `debug`, restrinja `cors_allowed_origins`, habilite TLS e restrinja portas administrativas/banco.
2. **Revisão de IAM e Menor Privilégio (`iam-policy-insegura.json`):**
   - Consulte a documentação oficial de [Princípio do Menor Privilégio em IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#grant-least-privilege) (ou equivalente GCP/Azure).
   - Reescreva a política assumindo que a aplicação precisa **apenas** ler objetos do bucket `arn:aws:s3:::app-relatorios-prod/exports/*` e escrever logs no grupo `/aws/app/relatorios-prod`.
3. **Hardening de Container (`Dockerfile.inseguro`):**
   - Consulte o [OWASP Docker Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html).
   - Crie `cenario-corrigido/Dockerfile` + `.dockerignore` eliminando `:latest`, usuário `root`, `COPY . .` indiscriminado e privilégios desnecessários.
4. **Relatório Antes vs. Depois (`relatorio/matriz_riscos_antes_depois.md`):**
   - Mapeie no mínimo **8 falhas distintas**, classificando severidade (Crítica, Alta, Média) e explicando **como verificar objetivamente** que cada correção funcionou (ex.: linter, scanner de segredos, `hadolint`, `checkov`, teste de negação de acesso).

### Estrutura do Template

```text
04-ciberseguranca-secops/
├── README.md
├── cenario-vulneravel/
│   ├── app-config.example.yaml
│   ├── iam-policy-insegura.json
│   └── Dockerfile.inseguro
└── relatorio/
    └── matriz_riscos_antes_depois.md
```

---

## 4. Checklist de Entendimento ("Prova Real")

Só marque o projeto como concluído quando conseguir responder às perguntas abaixo com domínio:

- [ ] Se um segredo foi commitado por acidente no Git e depois apagado em um novo commit, ele está seguro? O que realmente precisa ser feito?
- [ ] Por que `Action: "*"` com `Resource: "*"` viola o princípio do menor privilégio e qual é o impacto prático em um incidente?
- [ ] Qual a diferença de risco entre expor a porta `443` ao público vs. expor a porta `5432` (banco) ou `22` (SSH) para `0.0.0.0/0`?
- [ ] Como o `.dockerignore` e um usuário não-root reduzem a superfície de ataque de um container?
- [ ] Como eu provaria para um auditor ou gestor que as correções aplicadas não quebraram o funcionamento legítimo da aplicação?

### Prompt de Validação com o Especialista em Cibersegurança & SecOps

```text
Atue como o Especialista em Cibersegurança & SecOps (revisor técnico sênior).
Concluí a auditoria e o hardening do cenário vulnerável.
Vou colar minha matriz de riscos (antes e depois), minha nova política IAM e meu Dockerfile corrigido.
1. Aponte se deixei passar alguma falha silenciosa nos arquivos originais.
2. Avalie se minha nova política IAM realmente respeita o menor privilégio sem bloquear a função esperada.
3. Faça 3 perguntas de entrevista de segurança defensiva baseadas nas minhas escolhas.
```
