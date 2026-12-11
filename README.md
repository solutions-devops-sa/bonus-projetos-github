# Mapa de Entrada em TI 2027 — Bônus: Projetos & Templates Guiados

> **Acelerador prático liberado no 8º dia** para quem concluiu a primeira semana de leitura, definiu sua trilha principal na **Matriz de Decisão (Capítulo 2)** e está pronto para construir portfólio com autonomia no **Mês 2 do Plano de Ação de 90 Dias (Capítulo 4)**.

Este repositório **não é um conjunto de receitas prontas para copiar e colar**. Cada projeto foi desenhado como um **laboratório guiado** que força o hábito mais valorizado por recrutadores e gestores em 2027: **ler documentações oficiais, tomar decisões técnicas conscientes e explicar o próprio raciocínio**.

---

## Como Funciona o Método em 4 Etapas Obrigatórias

Todo projeto neste repositório segue exatamente o mesmo padrão:

1. **Contexto e Problema Real** — Qual dor de negócio, operação ou produto o projeto resolve.
2. **Arquitetura e Componentes** — O que precisa existir e como as partes se comunicam (sem entregar o código ou a configuração mastigada).
3. **Configuração e Implementação Guiada (Consulta à Documentação)** — Arquivos-base com marcações `TODO` que exigem leitura da documentação oficial da tecnologia escolhida.
4. **Checklist de Entendimento ("Prova Real")** — Perguntas técnicas e de negócio que você precisa responder com suas próprias palavras — e validar usando o **Mentor de IA** correspondente do Kit Bônus.

---

## Trilhas Disponíveis

Escolha **apenas 1 trilha inicial** (a mesma que venceu na sua Matriz de Decisão do Capítulo 2) e execute do começo ao fim antes de abrir outra:

| # | Trilha do E-Book | Projeto Guiado | Mentor de IA Recomendado | Pasta |
|---|---|---|---|---|
| 01 | **Desenvolvimento de Software** | API de Gestão de Tarefas e Agendamentos com Validação e Testes | Mentor de Engenharia de Software | [`01-desenvolvimento-software/`](./01-desenvolvimento-software/) |
| 02 | **Dados & IA** | Pipeline de Consulta e Análise de Dados com Validação de Schema e Perguntas de Negócio | Especialista em Dados & IA | [`02-dados-e-ia/`](./02-dados-e-ia/) |
| 03 | **Infraestrutura, Cloud & DevOps/SRE** | Ambiente Base Modular e Pipeline de Deploy/Observabilidade em Laboratório | Arquiteto DevOps, Cloud & SRE | [`03-infra-cloud-devops-sre/`](./03-infra-cloud-devops-sre/) |
| 04 | **Cibersegurança (Defensiva & SecOps)** | Checklist e Hardening de Ambiente com Revisão de Permissões e Segredos | Especialista em Cibersegurança & SecOps | [`04-ciberseguranca-secops/`](./04-ciberseguranca-secops/) |
| 05 | **Produto, QA & Agilidade** | Plano de Testes, Cenários de Borda e Especificação de Funcionalidade | Tech Recruiter & RH + Mentor de Eng. Software | [`05-produto-qa-agilidade/`](./05-produto-qa-agilidade/) |

---

## Como Usar Este Repositório no Seu Portfólio (Passo a Passo)

1. **Crie um repositório próprio no seu GitHub** para o projeto da trilha escolhida (ex.: `api-agendamentos-nodejs`, `analise-pedidos-sql`, `lab-deploy-observabilidade`, `hardening-iam-secops`, `qa-plano-testes-agendamento`).
2. **Copie apenas a pasta da sua trilha** para esse novo repositório.
3. **Leia o `README.md` da trilha** por completo antes de escrever uma linha de código ou configuração.
4. **Resolva os `TODO` consultando a documentação oficial** listada no projeto.
5. **Reescreva o `README.md` do seu repositório final** usando o [guia de README para portfólio](./GUIA_PORTFOLIO_README.md) — explicando o problema, suas decisões, como rodar localmente, evidências de testes e limitações conhecidas.
6. **Faça a "Prova Real" com o Mentor de IA**: cole seu resultado e peça que ele faça perguntas críticas e revisão técnica — **nunca peça para a IA resolver os `TODO` no seu lugar**.

---

## Regra de Ouro (Capítulo 1 + Capítulo 4 + Capítulo 6)

- **IA como apoio ao raciocínio, nunca como muleta:** se você não consegue explicar em 2 minutos por que uma linha ou regra existe, pause e revise a documentação oficial.
- **Consciência de custo na nuvem (AWS, Google Cloud e Azure):** antes de subir qualquer laboratório online, leia obrigatoriamente o [Guia de Contas Gratuitas e Como Apagar Seus Labs](./GUIA_NUVEM_GRATUITA_E_LIMPEZA.md). Comece localmente, configure alertas de orçamento e **apague os recursos ao concluir o laboratório** (ex.: `terraform destroy`, excluir Resource Group no Azure ou excluir o Projeto de lab no GCP).
- **Qualidade vence quantidade:** 1 projeto bem documentado, testado e explicado no método STAR vale mais do que 10 repositórios copiados de tutoriais.
