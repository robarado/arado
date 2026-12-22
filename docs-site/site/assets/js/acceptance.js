// Checklist dos 6 testes de instalação. Fica salvo só neste navegador.
import { ACCEPTANCE_PASS_MARK, ACCEPTANCE_TESTS } from './data.js';
import { el } from './dom.js';

const STORAGE_KEY = 'arado-docs:acceptance:v1';

function loadPassed() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
  } catch {
    return new Set();
  }
}

function savePassed(passed) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...passed]));
  } catch {
    // Navegador sem armazenamento: o checklist funciona, só não lembra depois.
  }
}

function scoreText(count) {
  const total = ACCEPTANCE_TESTS.length;
  if (count >= ACCEPTANCE_PASS_MARK) {
    return `${count} de ${total} passaram. As skills estão funcionando no seu agente.`;
  }
  return `${count} de ${total} passaram. A meta é ${ACCEPTANCE_PASS_MARK} de ${total}. Se um falhar, ajuste só a skill dele.`;
}

export function renderAcceptance(container) {
  const passed = loadPassed();
  const score = el('p', { class: 'acceptance__score', 'aria-live': 'polite' });
  const meter = el('span', { class: 'meter__fill' });

  function update() {
    savePassed(passed);
    score.textContent = scoreText(passed.size);
    meter.style.setProperty('--ratio', passed.size / ACCEPTANCE_TESTS.length);
    container.classList.toggle('is-passing', passed.size >= ACCEPTANCE_PASS_MARK);
  }

  const items = ACCEPTANCE_TESTS.map((test, index) => {
    const inputId = `acceptance-${test.id}`;
    const checkbox = el('input', {
      type: 'checkbox',
      id: inputId,
      class: 'check__input',
      checked: passed.has(test.id),
      on: {
        change: (event) => {
          if (event.target.checked) passed.add(test.id);
          else passed.delete(test.id);
          update();
        },
      },
    });
    return el('li', { class: 'check' }, [
      checkbox,
      el('label', { class: 'check__label', for: inputId }, [
        el('span', { class: 'check__number', text: String(index + 1) }),
        el('span', { class: 'check__ask', text: `Peça: ${test.ask}` }),
        el('span', { class: 'check__expect', text: `Passa se: ${test.expect}` }),
      ]),
    ]);
  });

  const reset = el('button', {
    type: 'button',
    class: 'button button--quiet',
    text: 'Limpar marcações',
    on: {
      click: () => {
        passed.clear();
        for (const input of container.querySelectorAll('.check__input')) input.checked = false;
        update();
      },
    },
  });

  container.replaceChildren(
    el('ol', { class: 'checks' }, items),
    el('div', { class: 'acceptance__footer' }, [
      el('span', { class: 'meter', 'aria-hidden': 'true' }, [meter]),
      score,
      reset,
    ]),
  );
  update();
}
