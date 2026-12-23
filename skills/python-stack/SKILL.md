---
name: python-stack
description: Regras de implementação em Python (tipagem, ambiente virtual, tratamento de erro, testes e validação de dados externos) para alterar ou criar código Python em um projeto existente. Use ao escrever ou revisar scripts, módulos, serviços Python ou testes Python. Não use para regras de arquitetura de sistema (use arquitetura-stack), para banco de dados (use banco-de-dados-stack), para outras linguagens, nem para processo de entrega (use os skills de devflow).
---

# Python: regras de implementação

Antes de rodar qualquer coisa, confira o interpretador do ambiente virtual do projeto: o caminho do `.venv` precisa existir. Se não existir, registre o erro exato e pare; não recrie o ambiente sem pedido.

## Regras
- Tipos de função pública com anotação; `mypy` ou `pyright` se o projeto já usa.
- Não use `except:` nu nem `except Exception: pass`. Capture a exceção específica.
- Dado externo (JSON, CSV, variável de ambiente) é validado na entrada (Pydantic, dataclass com validação ou checagem manual, o que o projeto já usa).
- Caminhos com `pathlib`; não concatene string de caminho.
- Não use mutável como valor padrão de parâmetro.
- Context manager para arquivo, conexão e lock.
- Logs sem dado pessoal, senha ou token; use `logging`, não `print`, em código de serviço.
- Use o executor de testes já adotado pelo projeto (`pytest`, `unittest` ou outro); não instale nem troque framework de teste por preferência. Use fixtures e dados fictícios; nunca aponte teste para banco ou arquivo real.
- Dependência nova só com motivo e versão fixada no arquivo de dependências do projeto.

## Passos
1. Confirmar o interpretador e o ambiente virtual do projeto.
2. Implementar a menor mudança que atende ao pedido, no padrão do módulo.
3. Rodar o executor de testes e o type check que o projeto já usa, se existirem.
4. Relatar arquivos alterados, comandos rodados e o que não foi verificado.
