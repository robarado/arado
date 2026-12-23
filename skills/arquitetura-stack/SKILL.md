---
name: arquitetura-stack
description: Regras gerais de arquitetura de software para dividir módulos, definir fronteiras entre frontend, API e banco, e escolher entre monólito e serviços separados. Use ao planejar um sistema novo, ao decidir onde fica uma responsabilidade, ou ao revisar acoplamento entre camadas. Não use para detalhes de uma linguagem ou framework (use a skill da linguagem), para regras de banco (use banco-de-dados-stack), para direção visual, nem para processo de entrega (use os skills de devflow).
---

# Arquitetura: regras gerais

Arquitetura começa pelo que o sistema precisa fazer agora. Não crie camada, fila ou serviço sem um problema concreto que o justifique, escrito no relato.

## Regras
- Comece com um monólito modular, salvo exigência de escala, equipe separada ou isolamento de segurança declarado.
- Cada módulo tem uma responsabilidade e uma interface pública pequena; o resto é interno.
- Dependência aponta para dentro: regra de negócio não importa framework, banco nem HTTP.
- Fronteira de dado externo (API, arquivo, evento) é validada na entrada e tem contrato escrito.
- Estado compartilhado tem um dono; dois módulos não escrevem na mesma tabela sem acordo explícito.
- Autenticação e autorização ficam em um lugar só, não espalhadas por tela.
- Segredo nunca no código ou no frontend; vem de configuração segura.
- Toda decisão relevante vai para um registro curto: contexto, opção escolhida, alternativa descartada e motivo.
- Não adicione abstração para um caso só. Três usos parecidos antes de generalizar.

## Passos
1. Listar o que o sistema precisa fazer e quem usa cada parte.
2. Propor os módulos e as fronteiras, com a menor quantidade de partes que atende.
3. Apontar onde há acoplamento e como cortar.
4. Relatar a decisão, as alternativas descartadas e o que não foi verificado com teste real.
