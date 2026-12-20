/*
 * Hartlemere Roofing: shared behaviour for every page. No libraries.
 * Every page reads and works without this file: it only adds behaviour. Each part is keyed to
 * its own markup and does nothing on a page without it.
 *
 * 1. Menu on small screens   [data-menu], with aria-controls naming the nav
 * 2. Header hairline         [data-header] gets .is-scrolled once the page has moved
 * 3. Split screen            [data-split] holds a [data-stage] and the sections beside it.
 *                            A section with data-shot="figure-id" asks the stage to show that
 *                            photo once its top passes the middle of the screen, and gets
 *                            .is-current while it holds the stage.
 *                            An item with data-peek="figure-id" shows its photo while it is
 *                            pointed at or focused. Photos that only appear on a peek wait in a
 *                            <template data-shots>, so they download only if they are needed.
 * 4. Phone bar               [data-callbar] steps away while any [data-callbar-hide] is on screen
 */
(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = window.matchMedia('(min-width: 1024px)');

  /* Run a function at most once a frame while the page scrolls. */
  const onScrollFrame = (fn) => {
    let queued = false;
    return () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(() => { queued = false; fn(); });
    };
  };

  /* 1. Menu. Without the script, Menu is a link to the same links in the footer. */
  const menu = document.querySelector('[data-menu]');
  const nav = menu && document.getElementById(menu.getAttribute('aria-controls'));
  if (menu && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close' : 'Menu';
    };
    menu.setAttribute('role', 'button');
    menu.setAttribute('aria-expanded', 'false');
    menu.addEventListener('click', (event) => {
      event.preventDefault();
      setOpen(!nav.classList.contains('is-open'));
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === ' ') { event.preventDefault(); menu.click(); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); menu.focus(); }
    });
    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menu.contains(event.target)) setOpen(false);
    });
  }

  /* 2. Header hairline. Without the script the hairline is always there. */
  const header = document.querySelector('[data-header]');
  if (header) {
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
    window.addEventListener('scroll', onScrollFrame(update), { passive: true });
    update();
  }

  /*
   * 3. Split screen. On a screen 1024px wide or more the stage shows one photo at a time. The photo
   * comes from the section whose top last passed the middle of the screen, worked out from where
   * the sections are, so it is right after any jump. The new photo fades in over the old one, and
   * only once it has loaded, so the stage is never empty. With reduced motion it swaps at once.
   * The copies on the stage are hidden from screen readers: the originals stay in the sections.
   */
  const FADE = 450; /* milliseconds. Keep in step with the fade in site.css, section 8. */

  document.querySelectorAll('[data-split]').forEach((split) => {
    const stage = split.querySelector('[data-stage]');
    const first = stage && stage.querySelector('.shot[id]');
    const markers = [...split.querySelectorAll('[data-shot]')];
    if (!first || !markers.length) return;

    const waiting = new Map();
    split.querySelectorAll('template[data-shots]').forEach((template) => {
      template.content.querySelectorAll('.shot[id]').forEach((shot) => waiting.set(shot.id, shot));
    });

    const layers = new Map([[first.id, first]]);
    let shown = first.id;      /* the photo on the stage now */
    let wanted = first.id;     /* the photo asked for last, which may still be loading */
    let fromScroll = first.id; /* the photo the scroll position asks for */
    let peeking = null;        /* the photo a pointed-at item asks for, which wins while it lasts */
    let live = false;
    let loaded = document.readyState === 'complete';
    let timer = 0;

    /* The photo fills the stage, cropped, so it is drawn as wide as the stage or as its height allows, whichever is more. */
    const fit = (layer) => {
      const img = layer.querySelector('img');
      const ratio = img ? Number(img.getAttribute('width')) / Number(img.getAttribute('height')) || 1.5 : 1.5;
      const width = Math.ceil(Math.max(stage.clientWidth, stage.clientHeight * ratio));
      layer.querySelectorAll('source, img').forEach((el) => el.setAttribute('sizes', `${width}px`));
    };

    const layerFor = (id) => {
      if (layers.has(id)) return layers.get(id);
      const original = document.getElementById(id) || waiting.get(id);
      if (!original) return null;
      const layer = original.cloneNode(true);
      layer.removeAttribute('id');
      layer.setAttribute('aria-hidden', 'true');
      /* Set the size before the copy may load, so it fetches the file that fits the stage, and only that one. */
      fit(layer);
      layer.querySelectorAll('img').forEach((img) => { img.alt = ''; img.loading = 'eager'; });
      stage.append(layer);
      layers.set(id, layer);
      return layer;
    };

    const reveal = (id) => {
      if (id !== wanted || id === shown) return;
      const next = layers.get(id);
      const last = layers.get(shown);
      window.clearTimeout(timer);
      layers.forEach((layer) => layer.classList.remove('is-leaving'));
      last.classList.remove('is-shown');
      last.classList.add('is-leaving');
      next.classList.add('is-shown');
      shown = id;
      timer = window.setTimeout(() => last.classList.remove('is-leaving'), reduceMotion.matches ? 0 : FADE);
    };

    const show = (id) => {
      wanted = id;
      if (id === shown) return;
      const layer = layerFor(id);
      if (!layer) return;
      const img = layer.querySelector('img');
      if (!img || (img.complete && img.naturalWidth)) { reveal(id); return; }
      img.decode().then(() => reveal(id), () => reveal(id));
    };

    const pick = () => {
      const middle = window.innerHeight / 2;
      let index = 0;
      markers.forEach((marker, i) => { if (marker.getBoundingClientRect().top <= middle) index = i; });
      markers.forEach((marker, i) => marker.classList.toggle('is-current', i === index));
      fromScroll = markers[index].dataset.shot;
      /* Once the page has loaded, fetch the next section's photo before it is needed. */
      const next = markers.slice(index + 1).find((marker) => marker.dataset.shot !== fromScroll);
      if (loaded && next) layerFor(next.dataset.shot);
      if (!peeking) show(fromScroll);
    };
    const onScroll = onScrollFrame(pick);

    /* Peeks: the photo follows the item pointed at or focused, and goes back when the pointer or focus leaves the list. */
    const groups = new Set();
    split.querySelectorAll('[data-peek]').forEach((item) => {
      const start = () => { if (!live) return; peeking = item.dataset.peek; show(peeking); };
      item.addEventListener('pointerenter', start);
      item.addEventListener('focusin', start);
      groups.add(item.parentElement);
    });
    groups.forEach((group) => {
      const stop = () => { if (!peeking) return; peeking = null; show(fromScroll); };
      group.addEventListener('pointerenter', () => {
        if (live) group.querySelectorAll('[data-peek]').forEach((item) => layerFor(item.dataset.peek));
      });
      group.addEventListener('pointerleave', stop);
      group.addEventListener('focusout', (event) => { if (!group.contains(event.relatedTarget)) stop(); });
    });

    const setLive = () => {
      live = wide.matches;
      if (live) {
        layers.get(shown).classList.add('is-shown');
        split.classList.add('is-live');
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        pick();
      } else {
        split.classList.remove('is-live');
        markers.forEach((marker) => marker.classList.remove('is-current'));
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        peeking = null;
      }
    };
    setLive();
    wide.addEventListener('change', setLive);
    if (!loaded) window.addEventListener('load', () => { loaded = true; if (live) pick(); }, { once: true });
  });

  /* 4. Phone bar. It steps away while the same buttons, or the quote form, are on screen. */
  const bar = document.querySelector('[data-callbar]');
  const covers = document.querySelectorAll('[data-callbar-hide]');
  if (bar && covers.length && 'IntersectionObserver' in window) {
    const onScreen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? onScreen.add(entry.target) : onScreen.delete(entry.target)));
      bar.classList.toggle('is-away', onScreen.size > 0);
    });
    covers.forEach((cover) => observer.observe(cover));
  }
})();
