# Modelos de arquivos da spec

## proposta.md
```
# <Nome da mudança>
## Por quê
(1 parágrafo: problema, quem sofre, custo de não fazer)
## O que muda
- ...
## Fora do escopo
- ...
## Sucesso
- [ ] critério medível 1
- [ ] critério medível 2
```

## spec.md
```
## Requisito: <comportamento em uma frase>
O sistema DEVE ...
### Cenário: <nome>
- DADO <estado inicial>
- QUANDO <ação>
- ENTÃO <resultado observável>
```
Um requisito por comportamento. Inclua cenários de erro e de permissão.

## design.md
```
## Arquitetura (diagrama mermaid ou ASCII)
## Stack e ADRs
- Decisão: ... | Motivo: ... | Descartado: ...
## Modelo de dados (tabelas, chaves, índices)
## Contratos de API (método, rota, entrada, saída, erros, quem pode chamar)
## Segurança (autenticação, autorização, dados sensíveis, validação)
## Riscos e mitigação
## Perguntas abertas
```

## tasks.md
```
- [ ] T1 <fatia vertical>  | Pronto quando: <critério> | Prova: <teste/comando>
- [ ] T2 ...
Ordem: T1 primeiro (esqueleto andando ponta a ponta), depois valor, depois polimento.
Últimas tarefas fixas: segurança (dev-qualidade), deploy (dev-deploy-vps).
```

## features.json
```
[{"id":"F1","cenario":"Cliente agenda horário","passes":false}]
```
Só o teste real muda `passes` para true. Nunca apague nem edite a descrição de um item.
