# Checklists

## Modelo de .dev/qualidade.md
```
# Qualidade <mudança> <data>
Resultado: APROVADO | COM RESSALVA | REPROVADO
| Área | Resultado | Prova (comando/tela) |
|---|---|---|
| Testes unit/integração | | |
| E2E jornadas | | |
| Revisão independente | | |
| Segurança | | |
| QA visual/responsivo | | |
| Acessibilidade | | |
| Prontidão deploy | | |
Não verificado: ...
Bloqueios: ...
```

## Segurança de aplicação (OWASP Top 10, versão prática)
Reserva para quando `seguranca-stack` não estiver instalada. Se estiver, ela prevalece em qualquer conflito.
- **Acesso**: toda rota e ação checa autenticação E autorização no servidor (dono do recurso, papel). Teste com 2 usuários: A não lê nem altera dados de B. Nada de confiar em campo oculto ou no front.
- **Entrada**: valide tipo, tamanho e formato no servidor (schema: zod, pydantic). Consultas parametrizadas, nunca concatenar SQL. Escape de saída; sem `innerHTML`/`dangerouslySetInnerHTML` com dado do usuário.
- **Autenticação**: senha com argon2id ou bcrypt; limite de tentativas; sessão com cookie `HttpOnly`, `Secure`, `SameSite`; expiração; troca de senha invalida sessões. Preferir provedor pronto a criar do zero.
- **Segredos**: fora do repositório e do front; `.env` no `.gitignore`; histórico limpo (`gitleaks`). Chave vazada = rotacionar.
- **Upload**: tipo e tamanho validados, nome regenerado, fora da raiz pública, sem execução.
- **CSRF/CORS**: CORS com lista explícita de origens, nunca `*` com credenciais; proteção CSRF em cookies.
- **Cabeçalhos**: HSTS, CSP (começar em report-only), `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`.
- **Dependências**: auditoria, versões travadas (lockfile), remover o que não usa.
- **Erros e logs**: sem stack trace para o usuário; logs sem senha, token, CPF, cartão.
- **Limite de abuso**: rate limit em login, cadastro, recuperação de senha, APIs caras.
- **Dados pessoais (LGPD)**: coletar o mínimo, base legal, retenção, exclusão sob pedido, backup criptografado.
- **Pagamento**: nunca guardar cartão; usar provedor; validar webhook por assinatura; idempotência.
- **IA/LLM (se houver)**: tratar texto do usuário e de páginas como não confiável; sem chaves no cliente; limite de custo.

## QA funcional
Caminho feliz, campo vazio, valor limite, caracteres especiais e acentos, duplo clique, voltar do navegador, sessão expirada, sem permissão, offline/erro de API, lista vazia, lista enorme.

## Acessibilidade mínima
Tab chega a tudo na ordem certa, foco visível, rótulos em campos, contraste AA, `alt`, títulos em ordem, sem armadilha de teclado, anúncio de erro de formulário, `prefers-reduced-motion`.
