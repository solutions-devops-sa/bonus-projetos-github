# Especificação de Funcionalidade — Histórias de Usuário e Critérios de Aceite

> Preencha os blocos `TODO` consultando a documentação oficial de Gherkin/BDD e boas práticas de Produto.

## 1. Perguntas de Refinamento (Lacunas Levantadas Antes do Desenvolvimento)

| # | Dúvida / Lacuna Identificada | Risco se Não For Definida | Premissa Adotada nesta Especificação |
|---|---|---|---|
| Q01 | _ex.: Cupom de valor fixo maior que o pedido gera saldo negativo?_ | _Prejuízo / erro no gateway_ | _preencher_ |
| Q02 | _preencher_ | _preencher_ | _preencher_ |
| Q03 | _preencher_ | _preencher_ | _preencher_ |
| Q04 | _preencher_ | _preencher_ | _preencher_ |
| Q05 | _preencher_ | _preencher_ | _preencher_ |
| Q06 | _preencher_ | _preencher_ | _preencher_ |

## 2. Regras de Negócio Numeradas (Para Rastreabilidade)

- **RN01:** _TODO — Defina regra de validade e fuso horário do cupom._
- **RN02:** _TODO — Defina regra de limite de uso (global e por cliente)._
- **RN03:** _TODO — Defina regra de cálculo (% e valor fixo, piso mínimo do pedido)._
- **RN04:** _TODO — Defina regra de cumulatividade e normalização do código (trim/case)._
- **RN05:** _TODO — Defina janela mínima de antecedência e limite de reagendamentos._
- **RN06:** _TODO — Defina comportamento de concorrência (último cupom / horário disputado)._

## 3. História de Usuário 01 — Aplicar Cupom no Checkout

**Como** _[perfil de usuário]_  
**Quero** _[ação]_  
**Para** _[benefício mensurável]_

### Critérios de Aceite (Gherkin)

```gherkin
Funcionalidade: Aplicação de cupom de desconto no checkout

  Cenário: Aplicar cupom percentual válido dentro do prazo (RN01, RN03)
    Dado TODO
    Quando TODO
    Então TODO

  Cenário: Rejeitar cupom expirado exibindo mensagem específica (RN01)
    Dado TODO
    Quando TODO
    Então TODO

  # TODO: Adicione cenários para valor fixo acima do total, cupom já utilizado,
  # código com espaços/minúsculas e remoção de cupom antes do pagamento.
```

## 4. História de Usuário 02 — Reagendamento Autônomo pelo Cliente

**Como** _[perfil de usuário]_  
**Quero** _[ação]_  
**Para** _[benefício mensurável]_

### Critérios de Aceite (Gherkin)

```gherkin
Funcionalidade: Reagendamento autônomo de pedido confirmado

  # TODO: Escreva pelo menos 3 cenários cobrindo reagendamento permitido,
  # tentativa fora da janela mínima de antecedência e horário já ocupado.
```
