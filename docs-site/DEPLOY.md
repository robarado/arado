# Publicar em `seudominio.com.br/arado`

O site é estático e usa caminhos relativos, então funciona na raiz do domínio ou numa subpasta. O container escuta só em `127.0.0.1:8080`; o proxy da VPS cuida do HTTPS.

Troque `seudominio.com.br` pelo seu domínio em todos os passos. Para o passo a passo de servidor (SSH por chave, firewall, backup), siga a skill `dev-deploy-vps`.

## 1. Subir o container na VPS

```sh
git clone https://github.com/robarado/arado.git
cd arado/docs-site
docker build --target prod -t arado-docs:v1 .
APP_TAG=v1 IMAGE=arado-docs docker compose -f compose.yaml -f compose.prod.yaml up -d site
sh tests/smoke.sh http://127.0.0.1:8080
```

## 2. Apontar o proxy (Caddy)

No `Caddyfile` da VPS, dentro do bloco do seu domínio:

```caddyfile
seudominio.com.br {
	header -Server

	# Sem a barra final, os caminhos relativos quebram: redireciona antes.
	redir /arado /arado/ 308

	handle_path /arado/* {
		reverse_proxy 127.0.0.1:8080
	}

	# ... o resto do seu site continua aqui
}
```

`handle_path` tira o `/arado` antes de passar ao container, que serve o site como se estivesse na raiz. O Caddy emite e renova o certificado HTTPS sozinho.

Usa Nginx? O equivalente é:

```nginx
location = /arado { return 308 /arado/; }
location /arado/ {
    proxy_pass http://127.0.0.1:8080/;
    proxy_set_header Host $host;
}
```

## 3. Conferir

```sh
sh tests/smoke.sh https://seudominio.com.br/arado
```

## Atualizar ou voltar versão

```sh
git pull
docker build --target prod -t arado-docs:v2 .
APP_TAG=v2 IMAGE=arado-docs docker compose -f compose.yaml -f compose.prod.yaml up -d site
# deu errado? volte com APP_TAG=v1
```
