/**
 * Ponto de entrada da API — Template Guiado (Trilha 01)
 *
 * TODO (Documentação oficial):
 * 1. Carregue variáveis de ambiente (PORT, DATABASE_URL) sem expor segredos no código.
 * 2. Inicialize a conexão com o banco de dados (SQLite/PostgreSQL).
 * 3. Configure parser de JSON, rotas e middleware global de tratamento de erros.
 * 4. Separe a criação do `app` do `listen()` para permitir testes de integração limpos.
 */

import http from "node:http";

const PORT = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        status: "ok",
        mensagem: "Esqueleto ativo. Implemente as rotas conforme o README.md.",
        timestamp: new Date().toISOString(),
      })
    );
    return;
  }

  res.writeHead(501, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      erro: "Rota ainda não implementada",
      dica: "Consulte src/routes/agendamentos.routes.js e o README.md da trilha.",
    })
  );
});

server.listen(PORT, () => {
  console.log(`Servidor base ouvindo em http://localhost:${PORT}/health`);
});
