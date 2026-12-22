// Quadro de skills: um baralho que corre de lado. Cada carta mostra o que a skill entrega,
// a versão em placas que viram e, sob demanda, a ficha completa.
import { renderArtifact } from './artifacts.js';
import { stationsById } from './catalog.js';
import { SKILLS } from './data.js';
import { el, moreDetails, prefersReducedMotion, whenVisible } from './dom.js';
import { renderSkillDetail } from './station-dialog.js';

const VERSION_DIGITS = 2;
const FLAP_STAGGER_MS = 60;
const DECK_ID = 'skills-deck';
const TEAM_ARTIFACT = 'agentes';

function flaps(text, rowIndex) {
  return el(
    'span',
    { class: 'flaps', 'aria-label': text },
    [...text].map((character, index) => {
      const flap = el('span', { class: 'flap', 'aria-hidden': 'true', text: character });
      flap.style.setProperty('--delay', `${(rowIndex + index) * FLAP_STAGGER_MS}ms`);
      return flap;
    }),
  );
}

function platform(skill) {
  return skill.station ? `Estação ${stationsById.get(skill.station).label}` : 'Agentes e equipes';
}

function skillCard(skill, index) {
  const version = `v${String(skill.version).padStart(VERSION_DIGITS, '0')}`;
  return el('li', { class: 'deck__card' }, [
    el('div', { class: 'deck__art' }, [renderArtifact(skill.station ?? TEAM_ARTIFACT)]),
    el('div', { class: 'deck__meta' }, [
      flaps(version, index),
      el('span', { class: 'deck__platform', text: platform(skill) }),
    ]),
    el('h3', { class: 'deck__name', text: skill.id }),
    el('p', { class: 'deck__role', text: skill.role }),
    moreDetails('Ver completo', [renderSkillDetail(skill)], { topic: skill.id }),
  ]);
}

// Anda uma carta para o lado; o navegador encaixa a carta no lugar (scroll-snap).
function deckButton(deck, direction, label) {
  return el('button', {
    type: 'button',
    class: `deck__step deck__step--${direction > 0 ? 'next' : 'prev'}`,
    'aria-controls': DECK_ID,
    'aria-label': label,
    on: {
      click: () => {
        const card = deck.querySelector('.deck__card');
        deck.scrollBy({
          left: direction * (card?.offsetWidth ?? deck.clientWidth),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      },
    },
  });
}

export function renderSkillsBoard(container) {
  const deck = el(
    'ol',
    { class: 'deck tone-light', id: DECK_ID, 'aria-label': `${SKILLS.length} skills` },
    SKILLS.map(skillCard),
  );
  container.replaceChildren(
    el('div', { class: 'deck__nav' }, [
      deckButton(deck, -1, 'Skill anterior'),
      deckButton(deck, 1, 'Próxima skill'),
    ]),
    deck,
  );
  whenVisible(deck, () => deck.classList.add('is-flipping'));
}
