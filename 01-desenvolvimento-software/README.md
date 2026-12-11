# Trilha 01 — Desenvolvimento de Software
## Projeto: API de Gestão de Tarefas e Agendamentos com Validação e Testes

> **Mentor de IA indicado:** Mentor de Engenharia de Software (Kit Bônus)  
> **Conexão no E-Book:** Capítulo 4 (Mês 2 — Portfólio com Problemas Reais) e Capítulo 6 (Uso de Documentações Oficiais)

---

## 1. Contexto e Problema Real

Um pequeno estúdio de atendimento (pode ser uma clínica, barbearia, consultoria ou equipe de suporte técnico) controla seus **agendamentos e tarefas internas** em planilhas e mensagens soltas no WhatsApp. Isso gera três dores recorrentes:

- **Conflito de horários:** dois agendamentos marcados para o mesmo profissional no mesmo horário.
- **Dados inválidos no cadastro:** agendamentos salvos sem data válida, no passado ou com status inexistente.
- **Erros silenciosos:** quando algo dá errado, o sistema quebra sem retornar um código HTTP ou mensagem clara para o cliente.

Seu objetivo é implementar uma **API REST limpa, validada e testada** para gerenciar tarefas e agendamentos, garantindo regras de negócio consistentes e respostas HTTP padronizadas.

---

## 2. Arquitetura e Componentes

```mermaid
flowchart LR
    Client["Cliente HTTP (curl / Insomnia / Frontend)"] --> Routes["Camada de Rotas (HTTP)"]
    Routes --> Validation["Validação de Entrada (Schema/Regras)"]
    Validation --> Service["Regras de Negócio (Conflito de Horário / Status)"]
    Service --> Repo["Persistência (SQLite / PostgreSQL)"]
    Routes --> ErrorHandler["Middleware Global de Erros HTTP"]
```

### Componentes que precisam existir
- **Entidade `Agendamento` (`src/entities/agendamento.js`):** define os campos, status permitidos (`pendente`, `confirmado`, `concluido`, `cancelado`) e regras de transição.
- **Rotas HTTP (`src/routes/agendamentos.routes.js`):** contrato REST (`GET /health`, `POST /agendamentos`, `GET /agendamentos`, `PATCH /agendamentos/:id/status`, `DELETE /agendamentos/:id`).
- **Camada de Validação:** valida formato de data ISO-8601, campos obrigatórios e rejeita entradas malformadas com `400 Bad Request` ou `422 Unprocessable Entity`.
- **Persistência Real:** banco relacional leve (ex.: SQLite local ou PostgreSQL em container) — sem deixar tudo apenas em array de memória na versão final.
- **Tratamento Global de Erros:** converte erros conhecidos (`400`, `404`, `409 Conflict`) e evita vazar stack traces em produção (`500`).
- **Testes Automatizados (`tests/agendamentos.test.js`):** cobrem fluxo feliz, entrada inválida e conflito de horário.

> **Nota:** o esqueleto abaixo usa Node.js como referência, mas você pode implementar o mesmo contrato em **Python (FastAPI)**, **Java (Spring Boot)**, **C# (.NET)** ou **Go** se essa for a linguagem da sua trilha.

---

## 3. Configuração e Implementação Guiada (Consulta à Documentação Oficial)

Os arquivos na pasta `src/` e `tests/` contêm marcações `TODO` propositais. Consulte a documentação oficial para resolver cada ponto:

1. **Variáveis de ambiente e inicialização:**
   - Copie `.env.example` para `.env` (nunca versione `.env`).
   - Consulte a documentação do Node.js (`--env-file` ou `dotenv`) / seu framework escolhido para carregar `PORT` e `DATABASE_URL`.
2. **Validação de payload e regras de negócio:**
   - Leia a documentação da biblioteca de validação escolhida (ex.: [Zod](https://zod.dev/) ou [Pydantic](https://docs.pydantic.dev/)) para validar título, data/hora futura e profissional responsável.
   - Implemente a checagem de **conflito de horário** retornando `409 Conflict` ([MDN HTTP Status Codes](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status)).
3. **Persistência e consultas parametrizadas:**
   - Consulte a documentação do driver/ORM escolhido (ex.: [SQLite / better-sqlite3](https://www.sqlite.org/docs.html), [Prisma](https://www.prisma.io/docs), [PostgreSQL](https://www.postgresql.org/docs/)).
   - Garanta que todas as queries usem **parâmetros vinculados (prepared statements)** para evitar SQL Injection.
4. **Tratamento centralizado de erros HTTP:**
   - Leia a seção de *Error Handling* da documentação oficial do seu framework ([Express Error Handling](https://expressjs.com/en/guide/error-handling.html) ou equivalente).
   - Retorne JSON padronizado `{ "erro": "...", "codigo": "...", "detalhes": [...] }`.
5. **Testes automatizados:**
   - Leia a documentação do [Node Test Runner](https://nodejs.org/api/test.html) (ou Vitest/Jest/Pytest) e implemente pelo menos **5 cenários** em `tests/agendamentos.test.js`.

### Estrutura do Template

```text
01-desenvolvimento-software/
├── README.md
├── .env.example
├── package.json
├── src/
│   ├── server.js
│   ├── entities/
│   │   └── agendamento.js
│   └── routes/
│       └── agendamentos.routes.js
└── tests/
    └── agendamentos.test.js
```

---

## 4. Checklist de Entendimento ("Prova Real")

Só marque o projeto como concluído quando conseguir responder às perguntas abaixo **sem consultar o código linha por linha**:

- [ ] Qual a diferença prática entre retornar `400`, `404`, `409` e `422` na minha API?
- [ ] Como minha aplicação impede que dois agendamentos ocupem o mesmo horário para o mesmo responsável?
- [ ] Se um cliente enviar um campo extra inesperado ou uma data inválida, o que acontece exatamente?
- [ ] Por que devo usar queries parametrizadas em vez de concatenar strings SQL?
- [ ] Se o banco de dados cair durante uma requisição, o que minha API devolve para o cliente e o que ela registra nos logs?
- [ ] Os meus testes automatizados passam de forma isolada (sem depender da ordem de execução)?

### Prompt de Validação com o Mentor de Engenharia de Software

```text
Atue como o Mentor de Engenharia de Software (revisor técnico sênior).
Concluí a implementação guiada da API de Gestão de Tarefas e Agendamentos.
Vou colar: (1) a estrutura das minhas rotas e validações, (2) meus casos de teste e (3) minhas respostas para a Prova Real.
Não reescreva o projeto por mim: aponte falhas de raciocínio, casos de borda que deixei passar e faça 3 perguntas de code review como se fosse uma entrevista técnica para vaga júnior.
```
