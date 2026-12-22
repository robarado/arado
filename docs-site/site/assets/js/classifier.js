// Simulação didática do roteamento do dev-fluxo por palavras-chave.
// O agente real entende contexto; aqui só mostramos a lógica de caminhos e cancelas.
import { DEPLOY_TAIL, MODE_PRIORITY, MODES, SIZES } from './data.js';

const DEPLOY_MODE_ID = 'deploy';

export function normalize(text) {
  return ` ${text} `
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ');
}

// A pista é um prefixo de palavra: "corrig" casa com "corrige" e "corrigir".
function findTriggers(normalizedText, triggers) {
  return triggers.filter((trigger) => normalizedText.includes(` ${trigger}`));
}

function scoreModes(normalizedText) {
  return MODES.map((mode) => ({ mode, terms: findTriggers(normalizedText, mode.triggers) })).filter(
    (match) => match.terms.length > 0,
  );
}

function byScoreThenPriority(first, second) {
  const scoreDifference = second.terms.length - first.terms.length;
  if (scoreDifference !== 0) return scoreDifference;
  return MODE_PRIORITY.indexOf(first.mode.id) - MODE_PRIORITY.indexOf(second.mode.id);
}

function detectSize(normalizedText, mode) {
  const size = SIZES.find(
    (candidate) => findTriggers(normalizedText, candidate.triggers).length > 0,
  );
  return size?.id ?? mode.defaultSize;
}

// Uma linha de trabalho chega à produção se já termina no deploy ou se pode encadeá-lo.
function reachesProduction(mode) {
  return mode.chainsDeploy || mode.route.includes(DEPLOY_MODE_ID);
}

// Publicar é o fim de outra linha: se o pedido também pede trabalho que chega à produção,
// a linha do trabalho vence ("redesenha o site e publica" é Redesign, não Deploy).
function pickWinner(matches) {
  const [best] = matches;
  if (best.mode.id !== DEPLOY_MODE_ID) return best;
  const work = matches.find(({ mode }) => mode.id !== DEPLOY_MODE_ID && reachesProduction(mode));
  return work ?? best;
}

function buildRoute(mode, matches) {
  const asksDeploy = matches.some((match) => match.mode.id === DEPLOY_MODE_ID);
  if (!mode.chainsDeploy || !asksDeploy) return { route: mode.route, chainedDeploy: false };
  return { route: [...mode.route, ...DEPLOY_TAIL], chainedDeploy: true };
}

export function classifyRequest(text) {
  const normalizedText = normalize(text);
  const matches = scoreModes(normalizedText).sort(byScoreThenPriority);
  if (matches.length === 0) return null;

  const { mode } = pickWinner(matches);
  return {
    mode,
    size: detectSize(normalizedText, mode),
    matches,
    ...buildRoute(mode, matches),
  };
}
