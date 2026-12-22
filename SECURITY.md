# Segurança

Achou uma falha nas skills ou no site (por exemplo, uma instrução que leva o agente a expor um segredo ou a rodar comando perigoso sem pedir)?

- **Não abra issue pública.**
- Use o relato privado do GitHub: https://github.com/robarado/arado/security/advisories/new
- Conte o pedido que você fez, o que o agente fez e o que deveria ter feito.

A resposta vem pelo próprio relato. Correções saem numa versão nova, com crédito a quem relatou, se a pessoa quiser.

## O que as skills já fazem por padrão

- Nenhum comando em servidor real sem aprovação explícita (ponto G4).
- Segredos fora do repositório e do navegador.
- Texto vindo de usuários e de páginas da web é tratado como não confiável.
