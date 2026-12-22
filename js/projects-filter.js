/* ==========================================================================
   projects-filter — type + problem-area filters on the project library (/work/).
   Without JS every project stays visible. A filter can be preset from the URL,
   e.g. work/?type=concept or work/?area=crm
   ========================================================================== */
(() => {
  const list = document.querySelector('[data-filter-list]');
  if (!list) return;

  const rows = Array.from(list.querySelectorAll('.pj-row'));
  const chips = Array.from(document.querySelectorAll('[data-filter-group]'));
  const count = document.querySelector('[data-filter-count]');
  const empty = document.querySelector('[data-filter-empty]');
  const state = { type: 'all', area: 'all' };

  const params = new URLSearchParams(location.search);
  ['type', 'area'].forEach((group) => {
    const v = params.get(group);
    if (v && chips.some((c) => c.dataset.filterGroup === group && c.dataset.filterValue === v)) state[group] = v;
  });

  function apply() {
    let shown = 0;
    rows.forEach((row) => {
      const okType = state.type === 'all' || row.dataset.type.split(' ').includes(state.type);
      const okArea = state.area === 'all' || row.dataset.areas.split(' ').includes(state.area);
      row.hidden = !(okType && okArea);
      if (!row.hidden) shown += 1;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(state[c.dataset.filterGroup] === c.dataset.filterValue)));
    if (count) count.textContent = `Showing ${shown} of ${rows.length}`;
    if (empty) empty.hidden = shown > 0;

    const url = new URL(location.href);
    ['type', 'area'].forEach((g) => (state[g] === 'all' ? url.searchParams.delete(g) : url.searchParams.set(g, state[g])));
    history.replaceState(null, '', url);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      state[chip.dataset.filterGroup] = chip.dataset.filterValue;
      apply();
    })
  );

  apply();
})();
