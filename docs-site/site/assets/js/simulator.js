// Simulador de pedido: mostra qual linha o dev-fluxo escolheria e onde você aprova.
// A rota em si aparece no mapa logo abaixo, avisado por `onResult`.
import { approvalsIn, paintLine, sizesById } from './catalog.js';
import { classifyRequest } from './classifier.js';
import { REQUEST_EXAMPLES } from './data.js';
import { el } from './dom.js';

const INPUT_ID = 'request-input';

function noMatch() {
  return el('p', {
    class: 'simulator__empty',
    text: 'Nenhuma pista conhecida nesse texto. O dev-fluxo de verdade entende o contexto e, na dúvida, faz uma pergunta curta antes de seguir.',
  });
}

function matchedTerms(matches) {
  const terms = matches.flatMap((match) => match.terms.map((term) => term.trim()));
  return el('p', { class: 'simulator__terms' }, [
    'Pistas encontradas: ',
    ...terms.map((term) => el('mark', { text: term })),
  ]);
}

function summaryFacts(result) {
  const size = sizesById.get(result.size);
  const approvals = approvalsIn(result.route);
  return el('dl', { class: 'facts facts--inline' }, [
    el('dt', { text: 'Linha' }),
    el('dd', {}, [
      paintLine(el('span', { class: 'line-badge', text: result.mode.label }), result.mode.id),
    ]),
    el('dt', { text: 'Tamanho' }),
    el('dd', { text: `${size.label}. ${size.rule}` }),
    el('dt', { text: 'Você aprova' }),
    el('dd', { text: approvals === 1 ? 'em 1 ponto' : `em ${approvals} pontos` }),
  ]);
}

function renderResult(result) {
  if (!result) return noMatch();
  return el('div', { class: 'simulator__result' }, [
    summaryFacts(result),
    result.chainedDeploy
      ? el('p', {
          class: 'simulator__note',
          text: 'Você também pediu para publicar, então a linha continua até a VPS.',
        })
      : null,
    matchedTerms(result.matches),
  ]);
}

export function renderSimulator(container, { onResult = () => {} } = {}) {
  const input = el('input', {
    id: INPUT_ID,
    class: 'field__input',
    type: 'text',
    autocomplete: 'off',
    maxlength: 160,
    value: REQUEST_EXAMPLES[0],
  });
  const output = el('div', { class: 'simulator__slot', 'aria-live': 'polite' });
  const ticket = el('div', { class: 'simulator__output' }, [
    el('p', { class: 'ticket__title', text: 'Bilhete do dev-fluxo' }),
    output,
  ]);
  const classify = () => {
    const result = classifyRequest(input.value);
    output.replaceChildren(renderResult(result));
    if (result) onResult(result);
  };

  const form = el(
    'form',
    {
      class: 'simulator__form',
      on: {
        submit: (event) => {
          event.preventDefault();
          classify();
        },
      },
    },
    [
      el('label', {
        class: 'field__label',
        for: INPUT_ID,
        text: 'Escreva como você pediria no chat',
      }),
      el('div', { class: 'field composer' }, [
        input,
        el('button', { type: 'submit', class: 'button', text: 'Ver o caminho' }),
      ]),
    ],
  );

  const examples = el(
    'div',
    { class: 'chips', role: 'group', 'aria-label': 'Exemplos de pedido' },
    REQUEST_EXAMPLES.map((example) =>
      el('button', {
        type: 'button',
        class: 'chip',
        text: example,
        on: {
          click: () => {
            input.value = example;
            classify();
          },
        },
      }),
    ),
  );

  container.replaceChildren(form, examples, ticket);
  classify();
}
