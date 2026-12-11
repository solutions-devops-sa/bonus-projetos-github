# Plano de Testes, Cenários de Borda e Matriz de Rastreabilidade

> Consulte o glossário/syllabus ISTQB para aplicar **Partição de Equivalência**, **Análise de Valor Limite** e **Transição de Estados**.

## 1. Escopo e Estratégia de Testes
- **Dentro do escopo:** _preencher_
- **Fora do escopo (nesta entrega):** _preencher_
- **Tipos de teste previstos:** Funcionais (fluxo principal + erro), Valor Limite, Concorrência, Usabilidade/Mensagens.

## 2. Casos de Teste Rastreáveis (Mínimo 12 Cenários)

| ID | Regra Ligada | Tipo / Técnica | Cenário de Teste | Dados de Entrada | Resultado Esperado |
|---|---|---|---|---|---|
| CT-01 | RN01, RN03 | Fluxo Principal | Aplicar cupom percentual válido | `PROMO10` (10%), pedido R$ 100,00 | Desconto R$ 10,00; total final R$ 90,00 |
| CT-02 | RN01 | Valor Limite | Cupom usado 1 minuto antes da expiração | _preencher_ | _preencher_ |
| CT-03 | RN01 | Valor Limite | Cupom usado 1 minuto após a expiração | _preencher_ | _preencher_ |
| CT-04 | RN03 | Valor Limite | Cupom de valor fixo maior que o subtotal | _preencher_ | _preencher_ |
| CT-05 | RN04 | Fluxo Alternativo | Código com espaços nas pontas e minúsculas | `" promo10 "` | _preencher_ |
| CT-06 | RN02 | Erro / Regra | Mesmo cliente tenta reutilizar cupom de uso único | _preencher_ | _preencher_ |
| CT-07 | RN06 | Concorrência | 2 clientes aplicam simultaneamente o último cupom | _preencher_ | _preencher_ |
| CT-08 | RN05 | Fluxo Principal | Reagendar dentro da janela permitida | _preencher_ | _preencher_ |
| CT-09 | RN05 | Valor Limite | Reagendar exatamente no limite da janela mínima | _preencher_ | _preencher_ |
| CT-10 | RN05 | Erro / Estado | Tentar reagendar pedido já cancelado ou concluído | _preencher_ | _preencher_ |
| CT-11 | RN06 | Concorrência | Escolher horário que acabou de ser reservado | _preencher_ | _preencher_ |
| CT-12 | UX / Erro | Negativo | Enviar campo de cupom vazio ou com caracteres inválidos | _preencher_ | _preencher_ |

## 3. Verificação de Cobertura (Matriz Regra × Testes)

| Regra de Negócio | Casos de Teste Vinculados | Cobertura Completa? |
|---|---|---|
| RN01 | CT-01, CT-02, CT-03 | [ ] Sim |
| RN02 | _preencher_ | [ ] Sim |
| RN03 | _preencher_ | [ ] Sim |
| RN04 | _preencher_ | [ ] Sim |
| RN05 | _preencher_ | [ ] Sim |
| RN06 | _preencher_ | [ ] Sim |
