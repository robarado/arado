// Cancelas: o controle com barreira (na viagem) e o selo que abre sozinho (na demonstração do início).
import { el, prefersReducedMotion, wait } from './dom.js';

const AUTOMATIC_CHECK_MS = 1100;

const ACTION_LABEL = {
  manual: 'Dar o OK',
  automatic: 'Rodar as checagens',
  checking: 'Checando…',
  close: 'Fechar de novo',
};

const PILL_STATUS = {
  manual: { waiting: 'Esperando você', open: 'Aprovada' },
  automatic: { waiting: 'Checando', open: 'Passou' },
};

const kindOf = (gate) => (gate.isAutomatic ? 'automatic' : 'manual');

const gateCode = (gate) =>
  el('span', { class: 'gate__code', 'aria-hidden': 'true', text: gate.id.toUpperCase() });

function barrier() {
  return el('div', { class: 'barrier', 'aria-hidden': 'true' }, [
    el('span', { class: 'barrier__post' }),
    el('span', { class: 'barrier__arm' }),
  ]);
}

// Cancela que você abre e fecha. A automática "roda as checagens" antes de abrir.
export function gateControl(gate) {
  const idleLabel = ACTION_LABEL[kindOf(gate)];
  const nameId = `gate-name-${gate.id}`;
  const status = el('p', { class: 'gate__status', 'aria-live': 'polite', text: 'Fechada' });
  const action = el('button', {
    type: 'button',
    class: 'button button--small',
    'aria-describedby': nameId,
    text: idleLabel,
  });
  const item = el('div', { class: `gate${gate.isAutomatic ? ' gate--automatic' : ''}` }, [
    gateCode(gate),
    el('p', { class: 'gate__name', id: nameId }, [
      el('span', { class: 'visually-hidden', text: `Cancela ${gate.id.toUpperCase()}: ` }),
      gate.name,
    ]),
    barrier(),
    el('p', { class: 'gate__approver', text: gate.approver }),
    status,
    action,
  ]);

  function setOpen(isOpen) {
    item.classList.toggle('is-open', isOpen);
    status.textContent = isOpen ? 'Aberta' : 'Fechada';
    action.disabled = false;
    action.textContent = isOpen ? ACTION_LABEL.close : idleLabel;
  }

  action.addEventListener('click', async () => {
    const willOpen = !item.classList.contains('is-open');
    if (willOpen && gate.isAutomatic && !prefersReducedMotion()) {
      action.disabled = true;
      action.textContent = ACTION_LABEL.checking;
      await wait(AUTOMATIC_CHECK_MS);
    }
    setOpen(willOpen);
  });

  return item;
}

// Selo da cancela na demonstração: começa esperando e `open()` o libera.
export function gatePill(gate) {
  const labels = PILL_STATUS[kindOf(gate)];
  const status = el('span', { class: 'gate-pill__status', text: labels.waiting });
  const element = el('div', { class: 'gate-pill' }, [
    gateCode(gate),
    el('span', { class: 'gate-pill__name', text: gate.name }),
    status,
  ]);
  return {
    element,
    open() {
      element.classList.add('is-open');
      status.textContent = labels.open;
    },
  };
}
