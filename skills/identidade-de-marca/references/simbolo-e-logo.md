# Símbolo e logotipo

## Regra
Logo = **construção + regras**, não um PNG bonito. Tem de funcionar em **1 cor** e em
**pequeno**. O agente entrega **SVG limpo + descrição geométrica** suficiente para um
humano com editor vetorial refinar sem adivinhar. Ajuste óptico fino de curvas e junções
é handoff humano — a skill descreve o que precisa ser corrigido, nomeando o defeito.

## Como aplicar

### 1. Decidir o eixo
- **Wordmark:** nome do cliente é a marca (ex.: tipografia desenhada, não fonte pronta).
- **Símbolo + wordmark:** par que convive; o símbolo precisa funcionar isolado em avatar.
- **Monograma:** iniciais com construção; exige geometria clara para não virar ruído.
- **Só símbolo com sistema:** marcas consolidadas; raramente para projeto novo.
Escolha a partir da **plataforma** (territorio, metáfora, ofício), **nunca** do "logo médio
do setor".

### 2. Eixos de exploração (antes de escolher 1)
Para cada rota, gere **3 direções** radicalmente diferentes, não variações da mesma ideia:
- **Rota literal** (o objeto do ofício reduzido ao essencial).
- **Rota metafórica** (ideia que o cliente representa — "inventário", "cuidado", "corte").
- **Rota tipográfica** (o nome em si como forma; sem símbolo).
Descarte rotas que poderiam servir a qualquer um do setor.

### 3. Grade e módulos
Toda forma precisa de **sistema de construção** documentado:
- **Grade base:** quadrada (8×8, 10×10) ou circular (raios-guia a 30°/45°).
- **Módulo:** unidade mínima (x) que define traço, respiro e raio.
- **Proporções:** altura-x do wordmark, altura do símbolo em relação à altura-x,
  distância símbolo–wordmark em múltiplos de x.
- **Alinhamentos:** topo óptico × topo matemático (curvas e pontas ultrapassam a linha
  reta em ~2–4% da altura-x para parecerem alinhadas — teste e registre o valor desta marca).

### 4. Contraste de espessura
- **Mono-linear:** espessura única; precisão de ângulos e junções.
- **Contraste modulado:** espessuras variam por eixo (humanista, didone). Declare o eixo
  do contraste (vertical, oblíquo) e a razão fina/grossa (ex.: 1:3).
- **Sem gradiente de espessura "porque sim":** cada variação precisa ler como intenção,
  não acidente.

### 5. Correções ópticas (nomear o que precisa)
Liste no documento o que o humano precisa ajustar em editor:
- **Ultrapassagem:** curvas (O, C, S) e pontas (A, V) saem da linha de base/topo em
  ~2–4% para alinhar oticamente.
- **Junções:** onde duas hastes se encontram (K, Y, X) a massa engrossa — afinar com
  entalhe (ink trap) sutil ou corte de material.
- **Peso de hastes:** em pequeno, hastes verticais parecem mais grossas que horizontais
  do mesmo valor matemático — afinar verticais em ~3–5%.
- **Respiros internos:** contraformas (a, e, o) de letras pequenas pedem mais ar que a
  régua sugere.
Descreva o defeito ("a junção do K engrossa", "o O parece pequeno") e deixe o humano
corrigir no vetor.

### 6. Variantes (e quando usar cada uma)
- **Cor:** uso principal; fundos da identidade.
- **1 cor positiva** (preto em claro): papelaria sem cor, carimbo, fax.
- **1 cor negativa** (branco em escuro): uniforme, fundo fotográfico escuro.
- **Mono-contorno:** gravação, baixo-relevo, bordado sem preenchimento; exige traço com
  peso declarado em milímetros no tamanho final.
- **Reduzida:** versão simplificada para favicon/avatar (detalhes removidos, não "a mesma
  em miniatura"). Declare a partir de que tamanho a reduzida substitui a principal.

### 7. Teste de redução (passo a passo)
1. Exporte o SVG em **tamanho final de uso** para 4 alvos: **16 px** (favicon),
   **32 px** (avatar), **24 mm** (cartão), **5 mm** (bordado/gravação).
2. Em cada alvo, confira: **traços mantêm separação**, **contraformas não entopem**,
   **detalhes pequenos não viram borrão**.
3. Onde falhar: anote o defeito e proponha **a variante reduzida** (não "aumentar o
   contraste do PNG").
4. Registre o **tamanho mínimo desta marca** em px e mm — valor próprio, não copiado.

### 8. SVG — entrega limpa
- `viewBox` começando em 0 0 com proporção inteira (ex.: `0 0 240 80`).
- Paths consolidados; nada de `<g>` sobrando do editor, filtros, máscaras do Illustrator.
- Cores por `fill`, não por `style` inline, para variantes serem trocadas no CSS.
- Nome do arquivo: `logo-primario.svg`, `logo-mono-positivo.svg`, `simbolo.svg`, etc.
- **PNG só como derivado** gerado a partir do SVG, nunca como entrega principal.

### 9. Descrição geométrica (o que escrever)
Documento curto que acompanha o SVG, contendo:
- Grade base e módulo (x = Y mm no tamanho de referência).
- Altura-x, altura de maiúscula, altura do símbolo em x.
- Ultrapassagens ópticas registradas (valor por letra/curva).
- Correções pendentes nomeadas ("afinar junção do K", "ink trap no e").
- Clear space em múltiplos de x (não em mm fixos).
- Tamanho mínimo com evidência do teste de redução.

## Checklist técnico
- [ ] Legível em 1 cor positiva e negativa
- [ ] Legível em 16 px, 32 px, 24 mm, 5 mm
- [ ] Sem glow / fake-3D / sombra que morre em bordado (salvo restrição deliberada)
- [ ] Wordmark com acentos pt-BR revisados (til, cedilha, acento agudo)
- [ ] Grade, módulo e proporções documentados
- [ ] Ultrapassagens e junções nomeadas
- [ ] Clear space em múltiplos de x, tamanho mínimo declarado
- [ ] SVG limpo (viewBox, paths, fill) + descrição; PNG só derivado
- [ ] Variante reduzida quando o teste exige
- [ ] Passa no anti-genérico (ver `anti-generico-marca.md`)

## Ruim × bom
- **Ruim:** gradiente roxo→azul + sombra + ícone de banco "profissional" exportado em PNG
  250×80 px, sem SVG, sem variante mono, "funciona no site".
- **Bom:** símbolo do ofício em grade 8×8, módulo x = 10 mm na referência, wordmark em
  grotesca humanista com ultrapassagem de 3% nas curvas, SVG com `viewBox="0 0 240 80"`,
  3 variantes (cor, mono+, mono−), descrição geométrica apontando "afinar junção do K no
  tamanho 16 px" para o humano refinar.

## Erro comum
Entregar só o mockup colorido no cartão fotográfico e chamar de "logo final". Sem SVG,
sem variante 1 cor, sem teste de redução, sem descrição de construção, não é logo — é
ilustração.
