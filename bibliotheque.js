/* Bibliothèque — catalogue des livres de La Cité du Savoir (bostani.org). Module 5 du hub.
   Données : bibliotheque-catalogue.js (BIBLIOTHEQUE : id, title, theme, credit, path, sections…) et
   bibliotheque-en-ligne.js (window.BIBLIO_EN_LIGNE : numéro → révision des livres lisibles ici).
   Chaque livre s'ouvre dans livre.html?l=N, dans sa version corrigée quand elle est disponible.
   État reçu (ancre, recherche globale) : "livre-N" ou "livre-N:cK" → le lecteur si le livre est lisible ; sinon le
   livre est montré dans la liste. Les changements de page passent par location.replace (pas d'entrée d'historique :
   le bouton Retour du hub quitte la Bibliothèque). Message envoyé au hub : {type:'nav', state:''}. */
(() => {
  const get = id => document.getElementById(id);
  const books = BIBLIOTHEQUE;
  const online = window.BIBLIO_EN_LIGNE || {};
  const query = get('query');
  const theme = get('theme');
  const onlyOnline = get('only-online');

  function normalize(value) {
    return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  const revised = book => Object.hasOwn(online, book.id);
  const readable = book => revised(book) || Object.hasOwn(BIBLIOTHEQUE_EDITIONS, book.id);
  // Le jeton de version du hub (?v=…) suit vers le lecteur : une mise en ligne n'est pas masquée par le cache
  const rev = (/[?&]v=([\w.-]+)/.exec(location.search) || [])[1];
  const readerUrl = (id, state) => 'livre.html?l=' + id + (rev ? '&v=' + rev : '') + '#' + (state || 'livre-' + id);

  for (const name of [...new Set(books.map(book => book.theme))].sort((a, b) => a.localeCompare(b, 'fr'))) {
    theme.add(new Option(name, name));
  }

  const done = books.filter(revised).length;
  get('progress-label').textContent = done + (done > 1 ? ' éditions corrigées' : ' édition corrigée') + ' sur ' + books.length;
  const bar = get('progress-bar');
  bar.setAttribute('aria-valuemax', String(books.length));
  bar.setAttribute('aria-valuenow', String(done));
  get('progress-fill').style.width = (books.length ? done / books.length * 100 : 0) + '%';
  onlyOnline.disabled = !done;

  function sourceNotes(book, entries) {
    const details = document.createElement('details');
    details.className = 'source-notes';
    const summary = document.createElement('summary');
    summary.textContent = 'Coquilles dans l’édition originale (' + entries.length + ')';
    details.append(summary);
    // Ne construire les liens que pour les notices que le lecteur déplie.
    details.addEventListener('toggle', () => {
      if (!details.open || details.childElementCount > 1) return;
      const list = document.createElement('ul');
      for (const [original, correction, page] of entries) {
        const item = document.createElement('li');
        const source = new URL(book.path, 'https://www.bostani.org');
        source.hash = page ? 'page=' + page : ':~:text=' + encodeURIComponent(original).replace(/-/g, '%2D');
        const link = document.createElement('a');
        link.href = source.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = page ? 'page ' + page : 'source';
        link.setAttribute('aria-label', 'Consulter le passage dans l’édition originale (nouvel onglet)');
        item.append('« ' + original + ' » se lit « ' + correction + ' ». ', link);
        list.append(item);
      }
      details.append(list);
    });
    return details;
  }

  function filterBooks() {
    const terms = normalize(query.value).split(' ');
    const list = get('books');
    list.replaceChildren();
    for (const book of books) {
      const ok = readable(book);
      const words = normalize([book.title, book.theme, book.credit || '', book.language || 'Français'].join(' '));
      if ((theme.value && theme.value !== book.theme) || (onlyOnline.checked && !revised(book)) || !terms.every(term => words.includes(term))) continue;
      const li = document.createElement('li');
      li.id = 'livre-' + book.id;
      const meta = document.createElement('small');
      meta.textContent = [book.theme, book.credit, book.language].filter(Boolean).join(' · ');
      if (ok) {
        const link = document.createElement('a');
        link.href = readerUrl(book.id);
        link.textContent = book.title;
        const tag = document.createElement('span');
        tag.className = 'tag is-online';
        tag.textContent = revised(book) ? 'Lire · édition corrigée' : 'Lire · édition originale';
        link.append(meta, tag);
        li.append(link);
      } else {
        li.className = 'is-soon';
        const title = document.createElement('span');
        title.className = 'title';
        title.textContent = book.title;
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = 'En préparation · ';
        const out = document.createElement('a');
        out.href = new URL(book.path, 'https://www.bostani.org').href;
        out.target = '_blank';
        out.rel = 'noopener noreferrer';
        out.textContent = 'original sur bostani.org';
        tag.append(out);
        li.append(title, meta, tag);
      }
      const errata = BIBLIOTHEQUE_ERRATA[book.id];
      if (errata) li.append(sourceNotes(book, errata));
      list.append(li);
    }
    const count = list.children.length;
    get('count').textContent = count ? count + (count === 1 ? ' publication' : ' publications') : 'Aucun ouvrage ne correspond à cette recherche.';
  }

  // Un état « livre-N[:cK] » : le lecteur si le livre est lisible, sinon le livre dans la liste
  function route() {
    let hash = location.hash.replace(/^#/, '');
    try { hash = decodeURIComponent(hash); } catch (e) {}
    const m = /^livre-(\d+)(?::c(\d+)|-s(\d+))?$/.exec(hash);
    if (m) {
      const book = books.find(b => b.id === Number(m[1]));
      if (book && readable(book)) {
        const chapter = m[2] || (BIBLIOTHEQUE_EDITIONS[book.id] && m[3]);
        location.replace(readerUrl(book.id, chapter ? 'livre-' + book.id + ':c' + chapter : ''));
        return;
      }
      if (book) {
        query.value = '';
        theme.value = '';
        onlyOnline.checked = false;
        filterBooks();
        const li = get('livre-' + book.id);
        if (li) {
          li.classList.add('is-flash');
          li.scrollIntoView({ block: 'center' });
          setTimeout(() => li.classList.remove('is-flash'), 2000);
        }
      }
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    }
    if (window.parent !== window) window.parent.postMessage({ type: 'nav', state: '' }, location.origin);
  }

  get('books').addEventListener('click', event => {
    const link = event.target.closest('a[href^="livre.html"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    location.replace(link.getAttribute('href'));
  });
  query.addEventListener('input', filterBooks);
  theme.addEventListener('change', filterBooks);
  onlyOnline.addEventListener('change', filterBooks);
  window.addEventListener('hashchange', route);
  window.addEventListener('message', event => {
    if (event.source !== window.parent) return;
    const d = event.data;
    if (d && d.type === 'gs-navigate' && typeof d.state === 'string') {
      try { history.replaceState(null, '', location.pathname + location.search + (d.state ? '#' + d.state : '')); } catch (e) {}
      route();
    }
  });
  filterBooks();
  route();
})();
