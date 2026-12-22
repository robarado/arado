# Hardening de VPS Ubuntu 24.04 (runbook)

Execute **com aprovação do usuário**, mantendo uma segunda sessão SSH aberta. Substitua `deploy` e `SEU_IP`.

## 1. Atualizar
```
sudo apt update && sudo apt full-upgrade -y && sudo reboot
```

## 2. Usuário não-root
```
adduser deploy
usermod -aG sudo deploy
```
Na sua máquina, gere chave se não tiver e envie a pública:
```
ssh-keygen -t ed25519 -C "vps-deploy"
ssh-copy-id deploy@SEU_IP
```
Teste `ssh deploy@SEU_IP` em **outra** janela antes de continuar.

## 3. SSH endurecido
Crie `/etc/ssh/sshd_config.d/00-hardening.conf` (prefixo 00: o sshd vale o primeiro valor lido, e `50-cloud-init.conf` pode liberar senha):
```
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
MaxAuthTries 3
AllowUsers deploy
```
Valide, confira o valor efetivo e recarregue (sessão atual continua aberta):
```
sudo sshd -t && sudo sshd -T | grep -Ei 'passwordauthentication|permitrootlogin'   # deve mostrar no
sudo systemctl reload ssh
```
Abra nova sessão para confirmar que entra. Só então feche a antiga. Mudar a porta SSH é opcional e não substitui chave.

## 4. Firewall
```
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status verbose
```
Se o provedor tem firewall de painel, replique a mesma regra lá.

## 5. fail2ban e atualizações automáticas
```
sudo apt install -y fail2ban unattended-upgrades
sudo systemctl enable --now fail2ban
sudo dpkg-reconfigure -plow unattended-upgrades
```
`/etc/fail2ban/jail.local`:
```
[sshd]
enabled = true
backend = systemd
maxretry = 4
bantime = 1h
findtime = 10m
```
`sudo systemctl restart fail2ban`

## 6. Docker (repositório oficial)
Instale pelo repositório apt oficial da Docker (docs.docker.com/engine/install/ubuntu), não pelo script de terceiros. Depois:
```
sudo usermod -aG docker deploy
```
Aviso: quem está no grupo `docker` equivale a root. Só o usuário de deploy.
`/etc/docker/daemon.json` para limitar logs:
```
{ "log-driver": "json-file", "log-opts": { "max-size": "10m", "max-file": "3" } }
```
`sudo systemctl restart docker`

## 7. Extras recomendados
- `sudo timedatectl set-timezone America/Sao_Paulo`
- Swap de 1 a 2 GB se RAM ≤ 2 GB.
- Snapshot do provedor após hardening, antes do primeiro deploy.
- 2FA na conta do provedor e no registrador do domínio.
- Auditoria periódica: `sudo lynis audit system` (ler resultado, não obedecer cegamente).

## Verificação
`sudo sshd -T | grep -E "permitrootlogin|passwordauthentication"` → `no`/`no`; `sudo ufw status`; `sudo ss -tlnp`; `sudo fail2ban-client status sshd`.
