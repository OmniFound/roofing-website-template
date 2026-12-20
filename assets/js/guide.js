/*
 * The cost estimator on the guide. No libraries.
 * The guide works without this file: the price table holds every figure, and CSS marks the row that
 * matches the choices. This file adds the rough total, the ruler and how the price is made up.
 * It reads every figure from the table in the page, so each price is written in one place only.
 * The total sits in a live region, so screen readers read it out each time a choice changes.
 */
(() => {
  const est = document.querySelector('.est');
  const form = document.getElementById('estimator');
  const table = document.querySelector('[data-prices]');
  if (!est || !form || !table) return;

  const out = (name) => form.querySelector(`[data-out="${name}"]`);
  const pair = (text) => text.split(',').map(Number);
  const money = (n) => '£' + n.toLocaleString('en-GB');
  const range = ([low, high]) => `${money(low)} to ${money(high)}`;
  const add = (...ranges) => ranges.reduce((sum, r) => [sum[0] + r[0], sum[1] + r[1]], [0, 0]);

  const words = ['no', 'one', 'two', 'three'];
  const houses = { terraced: 'terraced house', semi: 'semi-detached house', detached: 'detached house' };
  const roofs = { tile: 'concrete tile', slate: 'natural slate' };
  const chimney = pair(table.dataset.chimney);
  const SCALE = [5000, 21000]; /* the ends of the ruler, in pounds. Keep in step with the marks in the HTML. */
  const at = (n) => ((n - SCALE[0]) / (SCALE[1] - SCALE[0])) * 100;

  const row = (label, value, none) => {
    const tr = document.createElement('tr');
    if (none) tr.className = 'working__none';
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = label;
    const td = document.createElement('td');
    td.textContent = value;
    tr.append(th, td);
    return tr;
  };

  /* Only write text that has changed, so the live region speaks once for each change. */
  const say = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  let summary = '';

  function update() {
    const type = form.elements.type.value;
    const roof = form.elements.roof.value;
    const storeys = Number(form.elements.storeys.value);
    const chimneys = Number(form.elements.chimneys.value);
    const fascias = form.elements.fascias.checked;

    const line = table.querySelector(`tr[data-type="${type}"][data-storeys="${storeys}"]`);
    if (!line) return;
    const whole = pair(line.querySelector(`td[data-roof="${roof}"]`).dataset.range);
    const scaffold = pair(line.dataset.scaffold);
    const cover = [whole[0] - scaffold[0], whole[1] - scaffold[1]];
    const lead = [chimney[0] * chimneys, chimney[1] * chimneys];
    const gutters = fascias ? pair(line.dataset.fascias) : [0, 0];
    const total = add(whole, lead, gutters);

    const label = `A ${words[storeys]}-storey ${houses[type]} in ${roofs[roof]}, with ${chimneys === 1 ? 'one chimney' : words[chimneys] + ' chimneys'}${fascias ? ' and new fascias and gutters' : ''}`;
    say(out('label'), label);
    say(out('total'), range(total));
    summary = `${label}. The estimator gave ${range(total)}.`;

    const band = out('band');
    band.style.left = `${at(total[0])}%`;
    band.style.width = `${at(total[1]) - at(total[0])}%`;

    out('lines').replaceChildren(
      row(`New roof in ${roofs[roof]}, with skips`, range(cover)),
      row(`Scaffold for ${words[storeys]} ${storeys === 1 ? 'storey' : 'storeys'}`, range(scaffold)),
      chimneys
        ? row(chimneys === 1 ? 'New lead around the chimney' : `New lead around ${words[chimneys]} chimneys`, range(lead))
        : row('Chimneys', 'None', true),
      fascias
        ? row('New fascias, soffits and gutters', range(gutters))
        : row('New fascias, soffits and gutters', 'Not included', true)
    );
  }

  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => event.preventDefault());

  /* "Get a fixed quote" copies the answers into the quote form, unless you have written your own message there. */
  const message = document.getElementById('quote-message');
  const toQuote = form.querySelector('[data-quote]');
  let copied = '';
  if (message && toQuote) {
    toQuote.addEventListener('click', () => {
      if (message.value.trim() && message.value !== copied) return;
      message.value = summary;
      copied = summary;
    });
  }

  update();
  est.classList.add('is-live');
})();
