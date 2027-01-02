// Team: people rows and cards that expand to reveal details
const teamTerm = typeof term !== 'undefined' ? term : '2026-27';
mount('team', `
<section id="team">
  <div class="w">
    <div class="head fade"><h2>2026–27 Organizing Team</h2><p>Three organizers, five functional teams.</p></div>
    <div class="fade"><h3 class="label">Faculty Coordinators</h3><div class="row" id="fac"></div></div>
    <div class="fade"><h3 class="label">Student Organizers</h3><div class="row" id="orgs"></div></div>
    <div class="fade"><h3 class="label">Five Functional Teams</h3><div class="teams"></div></div>
  </div>
</section>
`);

{ // braces keep these names private to this file
  // First letters of the first two words, shown inside the circles
  const initials = n => n.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  // Name -> file slug (e.g. "Rajan Sonawane" -> "rajan-sonawane")
  const slug = n => n.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Circle, name and role of one person. Shows image when provided, otherwise initials.
  // If the image fails to load, it falls back to initials.
  const face = (n, r, img) => `<div class="av">${img ? `<img src="${encodeURI(img)}" alt="${n}" loading="lazy" data-fallback="${initials(n)}">` : initials(n)}</div><h4>${n}</h4><p>${r}</p>`;
  // Card inside a tree. A lead/member can be a name string or { name, image }.
  // Objects without an image auto-load assets/images/members/<name-slug>.jpeg;
  // strings only show initials (keeps placeholder names from firing 404s).
  const node = (p, r) => {
    const o = typeof p === 'string' ? { name: p } : p;
    const img = o.image || (typeof p === 'string' ? '' : `assets/images/members/${slug(o.name)}.jpeg`);
    return `<div class="node">${face(o.name, r, img)}</div>`;
  };
  // Row of connected cards under a line
  const branch = (list, role) => `<div class="stem"></div><div class="kids">${list.map(m => `<div class="kid">${node(m, role)}</div>`).join('')}</div>`;
  // Swap broken/missing images to initials (no inline handlers, CSP-safe)
  const bindImageFallbacks = root => $$('.av img[data-fallback]', root).forEach(img => img.addEventListener('error', () => {
    img.parentElement.textContent = img.dataset.fallback;
  }, { once: true }));

  // Faculty cards don't open (image from assets/images/faculty/<name-slug>.jpeg; falls back to initials)
  $('#fac').innerHTML = faculty.map(p => {
    const o = typeof p === 'string' ? { name: p, role: 'Faculty Coordinator, SJCEM' } : p;
    const img = o.image || `assets/images/faculty/${slug(o.name)}.jpeg`;
    return `<div class="person">${face(o.name, o.role || 'Faculty Coordinator, SJCEM', img)}</div>`;
  }).join('');

  // Organizer cards (no popup)
  // Single source of truth: organizers entries in team.data.js
  const organizerList = organizers.map(o => typeof o === 'string'
    ? { name: o, role: (typeof organizerRole !== 'undefined' ? organizerRole : 'Organizer') }
    : o);
  $('#orgs').innerHTML = organizerList.map((o) => {
    const img = o.image || `assets/images/organizers/${slug(o.name)}.jpeg`;
    return `<div class="person">${face(o.name, o.role || (typeof organizerRole !== 'undefined' ? organizerRole : 'Organizer'), img)}</div>`;
  }).join('');

  // Team cards: same idea
  $('.teams').innerHTML = teams.map((t, i) => `<div class="team box" style="--bgc:${t.bg};--fg:${t.fg};--bgd:${t.bgd};view-transition-name:team${i}">
      <button class="top" aria-expanded="false"><img src="assets/images/team-${t.name.toLowerCase()}.jpeg" alt="" loading="lazy"><h4>${t.name}</h4></button>
      <div class="body" hidden><div class="tree" style="--k:${t.k}"><h3>${t.role}</h3><p>${t.about}</p>${node(t.lead, 'Team Lead')}${branch(t.members, 'Member')}</div></div></div>`).join('');

  // Attach fallbacks after both people rows and team trees exist
  bindImageFallbacks(document.getElementById('team'));

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; // no animation if set

  // Opens one box at a time in each group
  $$('.box > .top').forEach(top => top.onclick = () => {
    const box = top.parentElement;
    const opening = !box.classList.contains('open');
    const update = () => {
      // Close every box in the same group, then open the clicked one
      [...box.parentElement.children].forEach(other => {
        const show = opening && other === box;
        other.classList.toggle('open', show);
        other.querySelector('.top').setAttribute('aria-expanded', show);
        other.querySelector('.body').hidden = !show;
      });
      if (opening) {
        if (matchMedia('(max-width:760px)').matches) {
          box.scrollIntoView({ block: 'start' });
        } else {
          // Keep the row of team buttons in view: only nudge the page if the
          // opened details start low in the viewport, instead of jumping the
          // card to the very top every time another team is clicked.
          const rect = box.getBoundingClientRect();
          const target = innerHeight * .55;
          if (rect.top > target) scrollBy(0, rect.top - target);
        }
      }
    };
    // Animate the boxes moving on desktop only. On phones the view-transition
    // snapshots overlap neighbouring cards and ghost while the page scrolls.
    const animate = !calm && !matchMedia('(max-width:760px)').matches && document.startViewTransition;
    animate ? document.startViewTransition(update) : update();
  });
}