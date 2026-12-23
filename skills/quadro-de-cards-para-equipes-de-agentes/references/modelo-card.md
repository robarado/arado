# Modelo de card

## Campos do arquivo de dados
| Campo | Conteúdo |
|---|---|
| id | curto e estável (ex.: PAG-01) |
| titulo | verbo + objeto |
| faixa | grupo de arquivos |
| estado | pronto, backlog ou decisao |
| tamanho | P, M ou G. G grande demais: dividir |
| objetivo | 1 ou 2 frases do ponto de vista de quem usa |
| rota | onde ver |
| frames | telas do protótipo cobertas |
| depende | ids que precisam estar concluídos |
| front | itens verificáveis de tela |
| back | itens de servidor, ou "sem mudança" |
| arquivos | o que pode tocar |
| compartilhado | o que não pode tocar e onde registrar o pedido |
| decisoes | dúvida -> decisão padrão |
| aceite | condições observáveis de pronto |
| seguranca | permissão, validação no servidor, dados |
| revisor | verdadeiro em permissão, sessão, dado sensível ou dinheiro |

## Texto do card, nesta ordem
1. Objetivo, rota, faixa, equipe, tamanho
2. Telas no protótipo e imagens de referência
3. Antes de começar (ler guias, conferir dependências, comparar tela atual, não recriar o que existe)
4. Depende de
5. Front e Backend
6. Arquivos que pode tocar e compartilhados
7. Decisões padrão
8. Pronto quando e Segurança
9. Como entregar (modelo de comentário)
10. Regras anti-loop

Listas de verificação no card: telas (uma por item) e entrega (código, testes, revisão, QA, merge).

## Teste do card
Um agente que nunca viu o projeto consegue começar só com o card e o guia comum? Se precisaria perguntar algo, escreva a resposta no card.
