# Trilha 05 — Produto, QA & Agilidade
## Projeto: Plano de Testes, Cenários de Borda e Especificação de Funcionalidade

> **Mentores de IA indicados:** Mentor de Engenharia de Software (revisão técnica de critérios/testes) + Tech Recruiter & RH (posicionamento STAR)  
> **Conexão no E-Book:** Capítulo 2 (Rotina real de Produto/QA/UX) e Capítulo 4 (Mês 2 — Portfólio com Problemas Reais)

---

## 1. Contexto e Problema Real

Em times reais de tecnologia, uma grande parte dos bugs em produção **não nasce no código** — nasce de **especificações vagas, regras implícitas e cenários de borda que ninguém mapeou antes do desenvolvimento**.

Você recebeu um pedido incompleto de negócio (`especificacao/demanda_incompleta.md`) solicitando a funcionalidade de **"Reagendamento e Cupom de Desconto no Checkout"**. O texto é curto, cheio de ambiguidades e não especifica limites, exceções nem mensagens de erro.

Seu objetivo é atuar na ponte entre Produto, QA e Engenharia para:
1. **Levantar as lacunas e perguntas críticas** antes de começar o desenvolvimento.
2. **Escrever a especificação estruturada** com Histórias de Usuário, Regras de Negócio numeradas e Critérios de Aceite testáveis (Given/When/Then).
3. **Construir um Plano de Testes rastreável** cobrindo fluxo principal, fluxos alternativos, erros e cenários de borda.
4. **Simular e documentar 2 relatórios de bug claros e reproduzíveis**.

---

## 2. Arquitetura e Componentes

```mermaid
flowchart LR
    Input["especificacao/demanda_incompleta.md"] --> Discovery["Mapa de Lacunas & Perguntas ao Stakeholder"]
    Discovery --> Spec["templates/historia_usuario_criterios_aceite.md (RN + Gherkin)"]
    Spec --> QA["templates/plano_de_testes_e_borda.md (Matriz Rastreável)"]
    QA --> Bugs["templates/relatorio_bug_template.md (Evidências Reproduzíveis)"]
```

### Componentes que precisam existir
- **Demanda Bruta (`especificacao/demanda_incompleta.md`):** pedido original do stakeholder com ambiguidades propositais.
- **Especificação Estruturada (`templates/historia_usuario_criterios_aceite.md`):** perguntas de refinamento, regras de negócio (RN01..RN08), critérios de aceite em Gherkin e fluxos de erro/alternativos.
- **Plano de Testes & Matriz de Rastreabilidade (`templates/plano_de_testes_e_borda.md`):** casos de teste ligados 1-a-1 às Regras de Negócio (incluindo valores-limite, fuso horário, duplo clique/concorrência e permissão).
- **Relatórios de Bug (`templates/relatorio_bug_template.md`):** registro objetivo com pré-condições, passos de reprodução, resultado esperado vs. obtido, severidade e prioridade.

---

## 3. Configuração e Implementação Guiada (Consulta à Documentação Oficial)

Consulte referências oficiais e reconhecidas de Produto e QA para preencher os templates em `templates/`:

1. **Refinamento e Critérios de Aceite (Gherkin / BDD):**
   - Consulte a documentação oficial do [Cucumber / Gherkin Reference](https://cucumber.io/docs/gherkin/reference/) sobre boas práticas de `Dado / Quando / Então` (cenários declarativos, curtos e independentes).
   - Identifique pelo menos **6 lacunas** na `demanda_incompleta.md` (ex.: cupom cumulativo? limite por CPF? valor mínimo? expiração por fuso horário? estorno se cancelar? limite de reagendamentos?).
2. **Técnicas de Design de Testes (Partição de Equivalência e Valor Limite):**
   - Consulte o [ISTQB Syllabus / Glossário](https://www.istqb.org/) para aplicar técnicas formais de teste (*Equivalence Partitioning*, *Boundary Value Analysis*, *State Transition*).
   - Crie no mínimo **12 casos de teste rastreáveis** cobrindo: caminho feliz, valores-limite (0%, 100%, 1 minuto antes/depois da expiração), dados inválidos, concorrência (uso simultâneo do último cupom) e acessibilidade/usabilidade de mensagens de erro.
3. **Relatório de Defeitos Profissional:**
   - Preencha 2 exemplos realistas em `templates/relatorio_bug_template.md` demonstrando a diferença entre **Severidade** (impacto técnico/negócio) e **Prioridade** (urgência de correção).

### Estrutura do Template

```text
05-produto-qa-agilidade/
├── README.md
├── especificacao/
│   └── demanda_incompleta.md
└── templates/
    ├── historia_usuario_criterios_aceite.md
    ├── plano_de_testes_e_borda.md
    └── relatorio_bug_template.md
```

---

## 4. Checklist de Entendimento ("Prova Real")

Só marque o projeto como concluído quando conseguir responder às perguntas abaixo com segurança:

- [ ] Quais foram as 3 ambiguidades mais perigosas na `demanda_incompleta.md` que poderiam gerar prejuízo financeiro ou suporte excessivo se fossem para código sem refinamento?
- [ ] Como a minha Matriz de Rastreabilidade prova que **nenhuma Regra de Negócio ficou sem teste**?
- [ ] Qual é a diferença prática entre um cenário de **Partição de Equivalência** e um cenário de **Análise de Valor Limite** no meu plano de testes?
- [ ] Por que **Severidade** e **Prioridade** de um bug nem sempre são iguais? (Dê 1 exemplo real.)
- [ ] Se um desenvolvedor ler meus critérios de aceite e meu relatório de bug hoje, ele consegue implementar/reproduzir sem precisar marcar uma reunião de 1 hora?

### Prompt de Validação com os Mentores de IA

```text
Atue como um Tech Lead + QA Lead avaliando o portfólio de um iniciante em Produto/QA.
Vou colar minhas perguntas de refinamento, critérios de aceite (Gherkin) e matriz de testes sobre a demanda de Cupom de Desconto e Reagendamento.
1. Aponte cenários de borda críticos que ainda ficaram descobertos.
2. Critique critérios vagos ou ambíguos (ex.: "sistema deve ser rápido" ou "mensagem amigável").
3. Faça 3 perguntas práticas de entrevista para vaga júnior de QA / Analista de Produto.
```
