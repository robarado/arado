// Ponto de entrada: monta cada seção a partir dos dados.
import { renderAcceptance } from './acceptance.js';
import { UPDATED_AT } from './data.js';
import { renderDeploySimulator } from './deploy-sim.js';
import { mount } from './dom.js';
import { drawer } from './drawer.js';
import { renderHeroPlayer } from './hero-player.js';
import { renderJourney } from './journey.js';
import { renderMetroMap } from './metro-map.js';
import { renderQuickstart } from './quickstart.js';
import { renderSimulator } from './simulator.js';
import { renderSkillsBoard } from './skills-board.js';
import { createStationDialog } from './station-dialog.js';
import { renderTeam } from './team.js';
import { renderRules, renderSecurity } from './topics.js';
import {
  setupMoreDrawer,
  setupNavOverflow,
  setupPins,
  setupPrintExpansion,
  setupProgress,
  setupReadingMode,
  setupRide,
  setupScrollSpy,
  setupThemeToggle,
} from './ui.js';

const SECTIONS = {
  player: renderHeroPlayer,
  journey: renderJourney,
  skills: renderSkillsBoard,
  security: renderSecurity,
  rules: renderRules,
  deploy: renderDeploySimulator,
  team: renderTeam,
  quickstart: renderQuickstart,
  acceptance: renderAcceptance,
};

// O pedido escrito no simulador escolhe a linha do mapa.
const metro = renderMetroMap(mount('metro'), { onOpenStation: createStationDialog() });
renderSimulator(mount('simulator'), { onResult: (result) => metro.select(result.mode.id) });
for (const [name, render] of Object.entries(SECTIONS)) render(mount(name));

mount('updated-at').textContent = new Date(`${UPDATED_AT}T12:00:00`).toLocaleDateString('pt-BR', {
  dateStyle: 'long',
});

setupThemeToggle(document.querySelector('[data-theme-toggle]'));
setupReadingMode(document.querySelector('[data-reading-toggle]'));
setupPrintExpansion();
setupMoreDrawer(drawer());
setupNavOverflow(document.querySelector('.nav'));
setupScrollSpy([...document.querySelectorAll('.nav__link')]);
setupProgress(document.querySelector('[data-progress]'));

const topbar = document.querySelector('.topbar');
setupPins(topbar, document.querySelectorAll('.pin'));
setupRide(document.querySelector('.ride'), topbar);
