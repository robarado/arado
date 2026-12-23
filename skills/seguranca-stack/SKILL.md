---
name: seguranca-stack
description: Regras de segurança de aplicação em projeto existente (segredos, autorização no servidor, superfície, dependências, logs sem PII) e camadas defensivas contra clonagem ou engenharia reversa assistida por IA no software que o operador possui ou tem autorização para proteger. Use ao revisar authz, vazamento de segredo, logging sensível, hardening de artefato de release próprio, honeytoken/canary ou ferramenta defensiva de hardening (ex. BLA). Não use para crack, bypass de DRM, malware, engenharia reversa ofensiva de software de terceiros, fluxo git/PR (use PipelineGuardian se existir), SQL/modelagem de banco (use banco-de-dados-stack), desenho de módulos (use arquitetura-stack) nem processo de entrega (use os skills de devflow).
---

# Segurança: regras de aplicação e defesa

Só defesa do software e dos dados sob autorização do operador. Nunca ensine, planeje nem execute ataque, crack, bypass de proteção de terceiros ou malware.

## Fronteira: defesa vs ofensa
- Defesa: proteger o próprio artefato, detectar vazamento, negar acesso indevido, alertar uso de isca.
- Ofensa (proibida nesta skill): decompilar, contornar ou clonar software alheio; explorar vulnerabilidade em sistema sem autorização; fabricar payload malicioso.
- Se o pedido misturar os dois, faça só a parte defensiva autorizada e recuse o resto com o motivo.

## Segredos
- Segredo não vai para código-fonte, frontend, artefato de build client-side nem log.
- Use vault / key vault do ambiente; privilégio mínimo; expire e rotacione conforme a doc do provedor.
- Chave de alto valor fica em servidor controlado ou HSM; não embuta no cliente.
- Antes de commit/push: secret scanning e push protection do host do repositório, se existirem; custom pattern só para formato interno já documentado.
- Se um segredo vazou: rotacione, revogue, registre o incidente; não “esconda” o valor no histórico.

## Autorização e superfície
- Controle de acesso no servidor; deny by default; checar ownership do recurso, não só “está logado”.
- Autenticação e autorização em um lugar coerente (não espalhar regras só na UI).
- Desligue debug, directory listing e exposição de `.git` ou painéis internos em ambiente publicado.
- Remova dependência não usada; mantenha SBOM ou inventário; rode o scanner de dependências que o projeto já usa.
- SQL parametrizado e permissão mínima de banco: siga `banco-de-dados-stack`; não duplique o corpo dela aqui.

## Logs sem PII
- Não logue senha, token, cookie de sessão em claro, cartão, nem dado pessoal além do estritamente exigido por lei.
- Mascare ou hasheie identificadores sensíveis quando o log precisar de correlação.
- Envie logs de segurança para destino separado da aplicação quando o ambiente permitir.
- Falhas de access control devem gerar evento auditável.

## Honeytoken / canary (detecção)
- Use só iscas que **não** entram no fluxo de negócio normal (credencial falsa, usuário técnico, linha de tabela isca).
- Qualquer uso da isca gera alerta com poucos falsos positivos (OWASP Top 10:2025 A09).
- Canary de provedor (ex. canarytokens) só com conta/projeto autorizado; não coloque isca em produção sem dono do alerta definido.
- Honeytoken **não** substitui vault, authz nem scanning.

## Hardening de artefato próprio (anti RE / clonagem por IA)
- Só no software que o operador possui ou tem autorização escrita para proteger (DISCLAIMER do projeto).
- Ferramenta defensiva confirmada na pesquisa: **BLA** / Blind LLM Agents — repo `https://github.com/qybaihe/bla`, licença MIT, pacote npm `bla-agents`, homepage `https://bla.tools`.
- Fluxo típico (README): `npx bla-agents harden .` (espelho); `--apply` só no **build output**, nunca no source; `--restore` desfaz; verificar (`bla verify` / testes) antes de publicar.
- Node recomendado pelo projeto: `^22.23.4` ou `>=24.0.0`. Se o runtime faltar, registre o erro e pare; não instale Node sem pedido.
- BLA e obfuscação legítima **aumentam custo** de análise automatizada; não garantem segredo absoluto no cliente. Segredos de alto valor ficam no servidor. [Não verificado]: eficácia fora dos benchmarks do próprio projeto.
- Não use hardening como desculpa para deixar segredo no cliente.

## O que esta skill NÃO faz
- Crack, keygen, bypass de DRM/licença de terceiros.
- Engenharia reversa ofensiva, exploit PoC, malware, phishing.
- Fundir com PipelineGuardian (fluxo git/PR) ou reescrever regras de banco/arquitetura.
- Instalar ferramenta sem pedido explícito; se o runtime faltar, registre o erro e pare.

## Passos
1. Confirmar escopo: defesa autorizada do próprio software/dados; recusar pedido ofensivo.
2. Listar riscos do pedido (segredo, authz, superfície, dep, log, artefato client-side).
3. Aplicar a menor mudança defensiva: vault/authz/scanning primeiro; honeytoken e hardening de release depois, se couber.
4. Rodar os checks já existentes do projeto (secret scan, testes, `bla verify` se BLA estiver em uso).
5. Relatar o que mudou, o alvo (dev/teste), e marcar [Não verificado] o que não foi medido.
