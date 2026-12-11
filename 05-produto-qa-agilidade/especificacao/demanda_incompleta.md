# Demanda Bruta do Stakeholder (Intencionalmente Incompleta)

**Solicitante:** Área Comercial / Operações  
**Prioridade informada:** "Precisamos disso para a campanha do próximo mês"

---

## Mensagem recebida

> "Pessoal, queremos colocar um campo de **cupom de desconto** no checkout da plataforma de cursos/atendimentos. O cliente digita o código, aplica o desconto e paga menos. Também queremos que quem já agendou consiga **reagendar sozinho** pela tela do pedido, porque o suporte está recebendo muita mensagem no WhatsApp pedindo troca de horário.
>
> O cupom pode ser em porcentagem ou valor fixo. E tem que ter uma data para acabar, porque a campanha é só por uma semana. Se der erro no cupom, mostra um aviso na tela. Obrigado!"

---

## Seu Trabalho (NÃO pule esta etapa)

Perceba tudo o que **não foi definido** nessa mensagem:
- O que acontece se o valor fixo do cupom for maior que o valor do pedido?
- O cliente pode acumular dois cupons? Pode usar o mesmo cupom mais de uma vez?
- Qual fuso horário define o momento exato em que o cupom expira?
- O código do cupom diferencia maiúsculas/minúsculas ou espaços extras?
- Até quantas horas antes do horário marcado o cliente pode reagendar? Quantas vezes?
- O que acontece se duas pessoas tentarem usar o último cupom disponível ao mesmo tempo?

Use estas lacunas (e outras que você descobrir) para preencher os arquivos em `templates/`.
