---
name: dev-deploy-vps
description: Leva um site ou sistema já aprovado em dev-qualidade até uma VPS Linux de forma segura e repetível - hardening do servidor (SSH por chave, firewall, fail2ban, atualizações), Docker Compose, proxy com HTTPS automático, banco isolado, segredos, backup com teste de restauração, deploy com health check e rollback. Use quando pedirem "sobe pra VPS", "publica", "configura o servidor", HTTPS, domínio, backup ou atualização em produção. Todo comando em servidor real exige aprovação explícita do usuário.
---

# dev-deploy-vps

Alvo padrão: **Ubuntu 24.04 LTS (ou Debian estável) + Docker Compose + Caddy**. Simples, auditável, uma pessoa consegue manter.

## Regra de segurança do processo

- O agente **não guarda** senha de root nem chave privada em chat. Credenciais ficam no cofre do OpenBot (`request_vault_item`) ou com o usuário.
- Preparar arquivos e runbooks localmente é livre. **Executar no servidor** (SSH, DNS, firewall, deploy) só com OK explícito (G4), comando a comando em ações destrutivas. Mostre o comando e o efeito antes.
- Nunca faça mudança de SSH/firewall sem manter uma segunda sessão aberta para reverter.
- Antes de produção: `dev-qualidade` em modo completo com resultado APROVADO.

## Fases

### 0. Entradas
Provedor e plano, IP, domínio (e acesso ao DNS), tamanho esperado de uso, dados pessoais sim/não, quem recebe alertas. Região próxima dos usuários (Brasil: preferir datacenter no país ou próximo por latência e LGPD).

### 1. Preparar o repositório (local)
O projeto já deve chegar com Docker (regra `dev-fluxo`): aqui só se confere paridade dev/prod e se completa o que falta. Gere/complete: `Dockerfile` (multi-stage, usuário não-root, imagem enxuta, sem segredos), `compose.yaml`, `Caddyfile`, `.env.example`, `deploy.sh`, `backup.sh`, `.dockerignore`. Modelos em `references/modelos.md`. Healthcheck na API (`/health`).

### 2. Hardening do servidor (uma vez)
Siga `references/hardening.md` na ordem: atualizar, usuário não-root com sudo, chave SSH, desligar senha e login de root, `ufw` (22/80/443), `fail2ban`, atualizações automáticas de segurança, fuso e NTP, swap se RAM baixa. Valide cada passo antes do próximo.

### 3. Domínio e HTTPS
Aponte `A`/`AAAA` para a VPS. Caddy emite e renova o certificado sozinho. Redirecione `www`/http para a forma canônica. Confirme HSTS e nota A no teste de TLS (ex.: SSL Labs) antes de divulgar.

### 4. Deploy
- Imagens com **tag de versão** (hash do commit), não `latest`.
- Fluxo: build (local ou CI) → push para registro (GHCR/Docker Hub privado) → no servidor `docker compose pull && docker compose up -d` → health check → fumaça (rota principal, login, uma escrita) → registre a versão.
- Migração de banco: backup antes, rodar uma vez, reversível.
- Banco e cache **sem porta publicada**; só na rede interna do Compose. Atenção: porta publicada no Docker contorna o `ufw`; publique só `80/443` pelo Caddy e use `127.0.0.1:` para o resto.
- Segredos em `.env` e `secrets/` no servidor (`chmod 600`, fora do git) ou Docker secrets. Nunca na imagem nem no repositório.

### 5. Operação
- **Backup**: banco diário + arquivos enviados, cópia **fora da VPS** (restic/borg para storage S3, criptografado), retenção 7 diários e 4 semanais. **Teste de restauração** documentado, senão não é backup.
- **Rollback**: voltar para a tag anterior e, se preciso, restaurar o banco. Ensaie uma vez.
- **Monitoramento**: uptime externo (UptimeRobot/Healthchecks) com alerta no celular, `docker logs` com rotação (`max-size`), disco e RAM com alerta a 80%.
- **Atualizações**: pacotes do SO semanais (automático para segurança), imagens base mensais, reinício planejado.

### 6. Entrega final (G4 concluído)
Entregue `docs/operacao.md`: endereços, como fazer deploy, rollback, backup/restauração, renovar chaves, quem chamar. Sem segredos.

## Checklist de verificação (cada item com evidência)

- [ ] Login SSH só por chave; root e senha desativados
- [ ] `ufw status` mostra só 22, 80, 443
- [ ] `ss -tlnp` não mostra banco/cache em `0.0.0.0`
- [ ] HTTPS válido, http redireciona, cabeçalhos de segurança presentes
- [ ] Containers sem root e com `restart: unless-stopped`
- [ ] Segredos fora do git e da imagem (`git log -p` e `docker history` limpos)
- [ ] Backup externo criado e **restaurado em teste**
- [ ] Rollback ensaiado
- [ ] Alerta de uptime chegando
- [ ] Logs sem dado pessoal

## Riscos para avisar o usuário
Perder o acesso SSH ao mexer em firewall; porta de banco aberta; backup só na mesma máquina; `latest` quebrando deploy; certificado bloqueado por DNS errado (limite do Let's Encrypt); deixar a VPS sem atualizações.
