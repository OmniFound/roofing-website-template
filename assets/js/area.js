/*
 * Hartlemere Roofing: the Wexcombe page only. Small, no libraries. The page reads and works without it.
 *
 * On a wide screen site.js puts the map of Wexcombe on the stage while the jobs and the drive are
 * read, and gives the section or job being read the class .is-current. This script follows that
 * class. Each of those parts names what it is about with data-map: a street, "route" for the road
 * to the yard, or "all". The script draws that street in plum on the map, and writes the job onto
 * the ticket at the foot of the stage. Without it, the map shows every job as a moss dot and the
 * ticket shows the drive from the yard.
 */
(() => {
  const parts = [...document.querySelectorAll('[data-map]')];
  const original = document.querySelector('.split__flow .shot--map .ticket');
  if (!parts.length || !original || !('MutationObserver' in window)) return;

  const resting = original.innerHTML;
  let last = null;

  /* The ticket for one job: what it was, the month, the street and the time on site. */
  const ticketFor = (job) => {
    const span = (name, html) => `<span class="ticket__${name}">${html}</span>`;
    return span('work', job.dataset.work) +
      span('when', job.querySelector('.job__when').innerHTML) +
      span('where', job.querySelector('.job__where').textContent) +
      span('days', job.dataset.days);
  };

  const update = () => {
    const current = parts.find((part) => part.classList.contains('is-current'));
    const key = current ? current.dataset.map : '';
    if (key === last) return;
    last = key;

    document.querySelectorAll('.wexmap').forEach((map) => {
      if (key) map.dataset.mark = key; else delete map.dataset.mark;
      map.querySelectorAll('[data-street]').forEach((el) => el.classList.toggle('is-on', el.dataset.street === key));
    });

    /* Only the copy on the stage changes its ticket. The ticket in the page keeps the drive. */
    const html = current && current.dataset.work ? ticketFor(current) : resting;
    document.querySelectorAll('[data-stage] .shot--map .ticket').forEach((ticket) => { ticket.innerHTML = html; });
  };

  const watch = new MutationObserver(update);
  parts.forEach((part) => watch.observe(part, { attributes: true, attributeFilter: ['class'] }));
  update();
})();
