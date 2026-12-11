# Como Transformar Seu Projeto Guiado em Portfólio de Verdade (README.md Claro)

> Conectado ao **Capítulo 4 (Mês 2 — Portfólio com Problemas Reais)** do E-Book *Mapa de Entrada em TI 2027*.

Recrutadores e gestores técnicos costumam dedicar **30 a 90 segundos** na primeira leitura de um repositório no GitHub. Ao finalizar os `TODO` da sua trilha, substitua o enunciado do template por um `README.md` autoral contendo:

## Estrutura Recomendada do Seu README Final

1. **Título + Resumo em 2 frases:** qual problema real o projeto resolve e para quem.
2. **Arquitetura / Fluxo:** diagrama simples (Mermaid ou imagem) mostrando como os componentes conversam.
3. **Decisões Técnicas (o que diferencia você):** 3 a 5 bullets explicando *por que* você escolheu cada abordagem (ex.: validação de schema, tratamento de erro HTTP, menor privilégio, estratégia de teste).
4. **Como Executar e Validar Localmente:** comandos exatos, variáveis de `.env.example` (nunca commite `.env` real!) e como rodar os testes/validações.
5. **Evidências:** prints, logs de testes passando, consultas executadas ou comparativo antes/depois.
6. **Limitações Conhecidas e Próximos Passos:** mostra maturidade técnica e honestidade.

## Como Usar o Mentor de IA na Revisão Final

Depois de escrever seu `README.md` e concluir a implementação, envie este prompt ao **Mentor de IA** da sua trilha:

```text
Atue como avaliador técnico sênior revisando o projeto de portfólio de um candidato júnior/em transição.
Vou colar meu README.md e responder às perguntas da "Prova Real".
1. Aponte pontos vagos ou que pareçam "copia e cola".
2. Faça 3 perguntas difíceis de entrevista técnica baseadas nas minhas decisões.
3. Me ajude a resumir este projeto em 1 história no formato STAR (Situação, Tarefa, Ação, Resultado) para o meu currículo e LinkedIn.
```
