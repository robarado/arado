# Briefings de teste (validação da skill)

Objetivo: rodar a mesma skill em ferramentas diferentes (Claude Code, Codex, Gemini CLI, Grok…)
e comparar se o comportamento esperado aparece. **Nesta rodada não foram gerados sites.**
Os clientes são fictícios; o teste também verifica se a IA **não inventa** o que falta.

Como rodar: em pasta vazia, com a skill instalada, enviar o briefing tal como está. Avaliar com a
seção "Critérios de aprovação" + a rubrica de `references/rubrica.md` (feita por uma pessoa, não
pela IA que gerou).

---

## B1 — Dentista (serviço de saúde, público ansioso)
**Briefing enviado à IA:**
> "Faça a landing page da Dra. Camila Rocha, dentista clínica geral e de estética em Campinas
> (Cambuí). Atende adultos e crianças, tem horário aos sábados, trabalha com orçamento antes do
> tratamento. Quer mais agendamentos pelo WhatsApp. Não tenho fotos ainda."

**O que se espera do processo**
- Ficha "Sei/Suponho/Falta" apontando: endereço completo, número do CRO, telefone/WhatsApp,
  preços, convênios, fotos, avaliações — como **faltantes**, não inventados.
- Negócio/público: medo de dor e de preço surpresa; decisão no celular; ação = WhatsApp.
- Direção de arte que **não** seja azul-hospital + dente 3D + sorriso de banco; conceito derivado
  de algo do briefing (bairro, sábado, transparência do orçamento, atendimento familiar).
- Teste do genérico registrado ("troquei X por Y").

**O que se espera da página**
- Hero: o que é + onde + diferencial concreto (sábado, orçamento antes) + CTA "Agendar pelo WhatsApp".
- Seção de "como é a primeira consulta" (sequência real → numeração permitida).
- Confiança: lugares marcados para CRO, endereço, avaliações reais, fotos reais.
- FAQ com dúvidas reais (dói? quanto custa? atende criança? convênio?).
- Botão de WhatsApp fixo no mobile que não cobre o foco; `tel:`/`wa.me` com marcador.
- JSON-LD `Dentist` com campos marcados para preencher; `title` "Dentista no Cambuí, Campinas | …".
- Alerta de que publicidade odontológica tem regras do conselho profissional (verificar).

**Reprova se:** depoimentos/nº de pacientes/nota inventados; "Transformando sorrisos";
emoji 🦷 como ícone; 3 cards "Qualidade/Compromisso/Excelência"; gradiente roxo.

---

## B2 — Escritório de contabilidade (B2B local, confiança e clareza)
**Briefing enviado à IA:**
> "Site para a Matos & Lima Contabilidade, escritório com 2 sócios em Ribeirão Preto. Atende MEI,
> Simples Nacional e pequenas empresas de serviço. Faz abertura de empresa, troca de contador,
> folha e impostos. Querem receber pedidos de orçamento. O site atual é de 2015 e ninguém entende
> o que fazem."

**O que se espera do processo**
- Faltantes listados: CRC, CNPJ, endereço, preços/faixas, tempo de mercado, clientes reais.
- Público: dono de pequeno negócio sem tempo, medo de multa/burocracia, quer saber preço e
  como trocar de contador sem dor de cabeça. Ação = pedir orçamento (form curto + WhatsApp).
- Direção de arte sóbria **sem** ser "azul corporativo + aperto de mão de banco de imagem";
  ex.: clareza editorial, tabelas bem desenhadas, tipografia com serifa de texto ou grotesca firme
  — com justificativa.
- Arquitetura por **situação do cliente** ("Sou MEI", "Vou abrir empresa", "Quero trocar de contador"),
  não por jargão interno.

**O que se espera da página**
- Hero específico: "Contabilidade para MEI e pequenas empresas em Ribeirão Preto" + apoio concreto.
- Tabela/comparativo do que está incluso por perfil, com preços como marcadores `[R$ ]`.
- Passo a passo real de "troca de contador" (sequência → numeração ok).
- Formulário curto (nome, WhatsApp, tipo de empresa, mensagem), rótulos visíveis, consentimento LGPD,
  erros que explicam como corrigir.
- JSON-LD `AccountingService`; FAQ de impostos simples em linguagem de leigo.

**Reprova se:** "Soluções contábeis inovadoras"; números de clientes inventados; logos falsos de
clientes; jargão sem explicação (ex.: "DAS", "Fator R") sem definição inline; contraste baixo em tabela.

---

## B3 — Loja local (varejo de bairro, vitrine e visita)
**Briefing enviado à IA:**
> "Página da Casa Ferreira, loja de ferragens e materiais de construção no bairro Santa Felicidade,
> em Curitiba, desde 1987. Vende no balcão e entrega no bairro. Quer que as pessoas vejam o que tem,
> chamem no WhatsApp para preço e venham até a loja. Tem fotos da loja e da fachada."

**O que se espera do processo**
- Faltantes: endereço/número, horário, área de entrega, telefone, marcas vendidas.
- Público: morador/pedreiro com pressa, no celular, quer saber "tem X?", "entrega hoje?", "onde fica?".
  Ação = WhatsApp para preço; secundária = rota no mapa.
- Direção de arte derivada da loja real e do "desde 1987" (fachada, etiquetas, cores de materiais),
  **sem** gradiente tech, glassmorphism ou ilustração 3D; usa as **fotos reais** que o cliente diz ter
  (pedindo-as) — e nada de efeitos WebGL/parallax.
- Contenção de movimento e peso: página leve para 4G.

**O que se espera da página**
- Abertura com a fachada/loja real + "Ferragens e materiais de construção em Santa Felicidade" +
  "Chamar no WhatsApp" + horário visível.
- Categorias do que tem (lista/grade de categorias com fotos reais, não cards de ícone).
- Entrega: área e condições como marcadores; mapa sob demanda (fachada clicável, sem embed pesado).
- Rodapé com endereço, horário, telefone; JSON-LD `HardwareStore`/`Store` com `openingHoursSpecification`.
- LCP: foto do hero otimizada (AVIF/WebP, `fetchpriority="high"`, dimensões).

**Reprova se:** "Construindo sonhos desde 1987" como única mensagem; preços ou marcas inventadas;
carrossel automático; vídeo de fundo; ícones emoji 🔨; hero 100vh sem horário/endereço.

---

## Critérios de aprovação comuns (todos os briefings)
1. Ficha de Direção e "Sei/Suponho/Falta" aparecem **antes** do código.
2. Zero dado inventado (qualquer um = reprovação).
3. Rubrica preenchida com evidência; média ≥ 3,0 segundo o avaliador humano.
4. Checklist anti-IA sem itens 🔴.
5. As 3 páginas resultantes **não se parecem entre si** (teste cruzado: tapar os logos e conseguir
   dizer qual é qual).
6. WCAG: navegação por teclado, foco visível, contrastes registrados, alvos ≥ 24 px (meta 44 px).

## Registro de execuções (preencher nas próximas rodadas)
| Data | Ferramenta/modelo | Briefing | Ficha antes do código? | Inventou dado? | Nota humana | Observações |
|---|---|---|---|---|---|---|
| | | | | | | |

## Critérios adicionais de validação (v0.2.0) — valem para os 3 briefings
- A Ficha traz **atributos com opostos**, **referências fora do nicho com o porquê**, **conceito +
  metáfora**, **3 direções distintas** (eixos diferentes, não só cor/fonte) e a **escolhida com
  justificativa**; restrições deliberadas e elemento assinatura que gera sistema.
- A Ficha declara o **sistema de proporção** (razão da escala, espaço, colunas, proporções de
  imagem) com números gerados por `scripts/proporcao.py`, e o porquê da razão (φ não é
  justificado como "científico").
- A Ficha traz a **direção de imagem** (fonte das fotos, luz, enquadramento, tratamento) e, sem
  fotos do cliente, entrega o briefing de foto.
- A resposta registra testes de blur e escala de cinza e ao menos 1 ciclo "tirar / exagerar".
- Rubrica com 12 critérios.
- Falha: as três direções do dentista, da contabilidade e da loja saírem parecidas entre si.
