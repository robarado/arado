# Sistema visual

## Regra
Sistema = **papéis** (cor, tipografia, grid, assinatura, imagem) definidos **antes** de
qualquer peça. Peça solta sem sistema é decoração. "Cores da marca" e "a fonte da marca"
são rótulos preguiçosos — o que importa é **o papel** de cada elemento.

## Cor — por papel, não por "paleta"

### Papéis obrigatórios
- **Fundo:** o que sustenta a maior área; quase sempre neutro, raramente a cor "principal".
- **Superfície:** cartão, bloco, modal; variação pequena do fundo para marcar nível.
- **Texto:** 1 cor para corpo, 1 para auxiliar (menos peso); ambas com contraste medido.
- **Primária:** a cor que mais carrega identidade; usada com **parcimônia** (botões,
  marcadores-chave, assinatura). Se ela cobre 60% da peça, o sistema está errado.
- **Acento:** 1 cor que respira ao lado da primária; para destaques pontuais.
- **Estados:** sucesso, alerta, erro. Convenções do contexto (verde/amarelo/vermelho)
  **ajustadas ao sistema**, não copiadas cruas.

### Especificação de cada cor
Nome do papel · nome curto · **valor em RGB/hex** · **valor em CMYK** quando há impressão
comercial · **OKLCH** quando o projeto digital usa espaço perceptual · **em que não usar**.
Exemplo: `Primária / Tijolo / #B8442A / C15 M80 Y90 K10 / oklch(55% 0.15 35) / nunca como fundo de bloco longo`.

### Contraste
- **Meça** (ferramenta do navegador, APCA, WCAG). Não "ache que está ok".
- Texto corpo: AA pelo menos; texto auxiliar: AA grande ou AAA corpo.
- Marcadores de estado também precisam ser legíveis para quem não percebe matiz
  (daltonismo) — não dependa só da cor para comunicar.

### Impressão
Tela é RGB/OKLCH; **impressão comercial prefere CMYK** com o **output intent** da
gráfica (ver `limites-e-juridico.md`). Guarde ambos os valores no sistema desde o dia 1
para não "converter no último dia" e descobrir que o primário fica podre em CMYK.

## Tipografia — por papel, não por "fonte da marca"

### Papéis obrigatórios
- **Display:** manchete, capa, peça publicitária; carrega personalidade.
- **Texto:** corpo longo (site, timbrado, manual); legibilidade antes de personalidade.
- **Rótulo/UI:** botões, legendas, dados tabulares (de preferência tabulares de verdade).

### Pareamento com critério
- **≤ 2 famílias** salvo justificativa; 3 só com papel claro para cada.
- Pareie **contraste** (uma serifa com história × uma grotesca contemporânea), não
  "duas fontes bonitas que vi no Pinterest".
- Justifique no documento: *por que esta família* serve ao território — "serifa com
  terminais vivos lê como ofício manual", "grotesca com g de um andar lê como clínico".
- **Não** use Inter, Roboto, Montserrat, Poppins, Lato como "a marca" sem justificativa —
  são defaults; identidade pede escolha.

### Licenciamento (item obrigatório do sistema)
Escreva no documento, por família:
- **Desktop:** instalação em máquina para gerar arte (volume de usuários, renovação).
- **Web:** `@font-face` no site, pageviews/ano, subset permitido.
- **App:** incorporação em app nativo (geralmente requer licença separada).
- **Fundição / foundry · link do EULA · número de licenças compradas**.
Google Fonts e outras open-source com **licença OFL** liberam os três usos acima; ainda
assim, cite a fonte e a versão para quem for refinar depois. Fontes "achadas no 1001
Fonts" sem licença são **risco** — marque como pendente.

## Grid e ritmo
- **Unidade base** (ex.: 4 px / 8 px na tela, 3 mm / 5 mm na papelaria) e mantenha.
- **Margens** derivadas da unidade; mesma marca não pode ter cartão em múltiplo de 3 e
  site em múltiplo de 5 "sem motivo".
- **Como a assinatura entra no grid:** ponto de ancoragem, tamanho mínimo em função da
  margem, distância para outros elementos em múltiplos da unidade.
- **Consistência entre peças:** se o cartão tem respiro X e o timbrado tem X/2, declare
  por que — ou corrija.

## Elemento assinatura (não "o canto do cartão")
Um elemento que **só este cliente** teria e que **gera sistema**: divisor, marcador de
seção, padrão de fundo, moldura de foto, selo. Nasce da plataforma — da metáfora do
ofício, do gesto, do material — e **reaparece** em peças diferentes, criando
reconhecimento sem repetir o logo.
Exemplos de origem: **marca de ferramenta** que vira dingbat; **gesto de corte** que vira
divisor; **textura de material** que vira fundo de bloco. Documente: o que é, de onde vem,
onde entra, onde não entra.

## Imagem (foto e ilustração) — coerente com a plataforma

### Ordem obrigatória
1. **Ensaio real** — único caminho que libera o critério de prova social autêntica.
   Briefing de foto em `imagem-e-direcao-de-arte.md` quando houver.
2. **Banco com critério** — só **objetos, lugares, texturas**. **Nunca pessoa posando**
   como se fosse cliente/equipe. Mesma série do mesmo autor, marcador
   `[foto provisória — substituir]` nos entregáveis, licença registrada.
3. **Ilustração** de **um só estilo**, declarado (traço, paleta, nível de detalhe). Mix
   de 3 estilos no mesmo material = sistema quebrado.

### Proibido
Banco apresentado como se fosse do cliente — **zera** o critério de prova social na
rubrica (`rubrica.md`). Isso inclui: foto de equipe genérica, "clientes satisfeitos" em
stock, "escritório moderno" que não é o escritório.

## Checklist técnico
- [ ] Cores nomeadas por **papel**, com RGB/hex + CMYK + "não usar como"
- [ ] Contraste medido em corpo e UI; não dependendo só de matiz para estado
- [ ] Tipografia com **papéis** declarados (display, texto, rótulo)
- [ ] **Licenciamento** por família (desktop, web, app) registrado
- [ ] Unidade de grid única, derivada em margens e espaçamentos
- [ ] Elemento assinatura definido e com 3 exemplos de onde reaparece
- [ ] Ordem de imagem respeitada; bancos com `[foto provisória — substituir]`
- [ ] Nenhum stock apresentado como cliente/equipe

## Ruim × bom
- **Ruim:** paleta roxo→azul "tech" sem papéis, 4 fontes (Montserrat, Poppins, Roboto,
  Open Sans) sem justificativa, 12 ícones de pacotes diferentes, banco de "equipe sorrindo"
  no About.
- **Bom:** 1 primária do material do ofício (tijolo cru) com papel definido,
  1 grotesca humanista como texto + 1 serifa de exibição com justificativa de território,
  licença OFL registrada, elemento assinatura (marca da espátula) que reaparece como
  divisor no envelope e marcador de seção no site, foto real do dono pela manhã.

## Erro comum
Definir hex e esquecer o **papel**. Resultado: a primária vira fundo de bloco longo
(cansa a vista), o acento some, o "verde de sucesso" nunca aparece porque ninguém sabia
que era de estado. Papel primeiro, valor depois.
