# Como contribuir

Uma skill por função, curta, com prova de que funciona.

## Regras

- Uma skill falhou? Ajuste só ela, não crie outra parecida.
- `SKILL.md` curto, com `name` e `description` no topo. O detalhe vai para `references/`.
- Código com as boas práticas da linguagem e sem repetição (`skills/dev-qualidade/references/codigo-limpo.md`).
- Mostre a prova no pull request: o pedido que você fez e o que o agente entregou.
- Nada de dado pessoal, caminho do seu computador, chave ou token. A checagem `scripts/check-privacy.sh` roda em todo pull request.

## Formato de uma skill

```text
skills/minha-skill/
├─ SKILL.md
│    ---
│    name: minha-skill
│    description: o que faz e quando usar
│    ---
│    passos curtos
└─ references/     detalhe lido só quando precisa
```

## Antes de abrir o pull request

```sh
sh scripts/check-privacy.sh
cd docs-site
docker compose run --rm tools node --test "tests/*.test.js"
docker compose run --rm tools npx --yes @biomejs/biome@2.6.11 ci .
docker compose run --rm tools npx --yes jscpd@4
```

Mexeu no texto do site? Todo o conteúdo fica em `docs-site/site/assets/js/data.js`.
