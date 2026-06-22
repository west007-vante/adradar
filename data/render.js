/* AdRadar — renders LP dynamic sections from market.json (single source of truth) */
const CK = '<svg class="ck" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const EVENT_LABEL = { new: 'New ad', changed: 'Offer changed', paused: 'Paused' };

fetch('data/market.json').then(r => r.json()).then(d => {
  // --- pains
  const pains = document.getElementById('pains');
  if (pains) pains.innerHTML = d.pains_reddit.map(p => `
    <div class="card card-hover reveal" style="display:flex;gap:1rem;align-items:flex-start;">
      <span class="mono" style="color:var(--green);opacity:.6;">&ldquo;</span>
      <p style="font-size:1.05rem;line-height:1.55;">${p}</p>
    </div>`).join('');

  // --- value stack
  const vs = document.getElementById('valuestack');
  if (vs) vs.innerHTML = d.value_stack.map(v => `<li>${CK}<span>${v}</span></li>`).join('');

  // --- demo preview (3 rows, labeled example)
  const dp = document.getElementById('demo-preview');
  if (dp) {
    dp.innerHTML = d.demo_feed.slice(0,3).map(a => feedRow(a)).join('') +
      `<p class="mono dim" style="font-size:.72rem;margin-top:4px;">Example feed · illustrative data</p>`;
  }

  // --- compare table
  const ct = document.getElementById('compare-table');
  if (ct) {
    ct.innerHTML = `<thead><tr><th>Tool</th><th>Price</th><th>What you get</th></tr></thead><tbody>` +
      d.competitors.map(c => `
        <tr class="${c.us ? 'us' : ''}">
          <td><strong>${c.name}</strong> ${c.us ? '<span class="tag">← you</span>' : ''}</td>
          <td class="price">${c.price}</td>
          <td class="muted">${c.angle}${c.overkill ? ' <span class="dim">(overkill)</span>' : ''}</td>
        </tr>`).join('') + `</tbody>`;
  }

  // --- pricing cards
  const pc = document.getElementById('pricing-cards');
  if (pc) pc.innerHTML = d.pricing.map(p => `
    <div class="card card-hover price-card ${p.popular ? 'pop' : ''} reveal">
      ${p.popular ? '<span class="pop-tag">Most popular</span>' : ''}
      <h3 class="h3">${p.name}</h3>
      <p class="muted" style="font-size:.9rem;min-height:2.4em;">${p.limit} · ${p.channel}</p>
      <div style="margin-top:.6rem;"><span class="amt">$${p.price}</span><span class="per">/mo</span></div>
      <ul>${p.features.map(f => `<li>${CK}<span>${f}</span></li>`).join('')}</ul>
      <a class="btn ${p.popular ? 'btn-primary' : 'btn-ghost'} btn-block" href="checkout.html?plan=${p.id}">Start free trial</a>
    </div>`).join('');

  // re-observe newly injected reveals; guarantee they show even if IO never fires
  if (window.__io) document.querySelectorAll('.reveal:not(.in)').forEach(el => window.__io.observe(el));
  setTimeout(() => { if (window.__revealAll) window.__revealAll(); else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')); }, 1300);
});

function feedRow(a) {
  const color = a.status_color === 'green' ? 'var(--green)' : a.status_color === 'amber' ? 'var(--amber)' : 'var(--red)';
  return `<div style="display:flex;align-items:center;gap:.9rem;background:var(--bg-elev);border:1px solid var(--line);border-radius:10px;padding:12px 14px;">
    <span style="flex:none;width:8px;height:8px;border-radius:50%;background:${color};box-shadow:0 0 8px ${color};"></span>
    <div style="flex:1;min-width:0;">
      <div style="font-size:.92rem;font-weight:540;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a.headline}</div>
      <div class="mono" style="font-size:.72rem;color:var(--text-dim);">${a.brand} · ${a.format} · ${a.platform}</div>
    </div>
    <span class="mono" style="flex:none;font-size:.7rem;color:${color};">${EVENT_LABEL[a.event]}</span>
    <span class="mono" style="flex:none;font-size:.7rem;color:var(--text-dim);">${a.seen}</span>
  </div>`;
}

// FAQ (static content, real answers incl. honesty about Ad Library API)
const FAQ = [
  ["Do I need a Meta or Facebook account?", "No. AdRadar reads the public Meta Ad Library for you. You just tell us which competitors to watch."],
  ["How fast is the first alert?", "Most users get their first detected ad within 24 hours of adding a competitor. Pro plans crawl hourly."],
  ["Is this against Meta's rules?", "No. The Ad Library is a public transparency tool Meta built on purpose. We monitor what's already public — we don't touch your ad account or theirs."],
  ["What does the demo show?", "The live demo shows the real product interface with an example feed. Connecting the live Ad Library data source requires a one-time Meta identity verification — that's on our roadmap, not faked in the demo."],
  ["Can I cancel anytime?", "Yes, one click, no email-us-to-cancel nonsense. The 14-day trial needs no card at all."],
  ["What if I track Google Ads too?", "Add the Google Ads monitoring bump for $9/mo at checkout. Same alerts, same inbox."]
];
document.addEventListener('DOMContentLoaded', () => {
  const fl = document.getElementById('faq-list');
  if (!fl) return;
  fl.innerHTML = FAQ.map(([q,a]) => `
    <div class="faq-item">
      <button class="faq-q">${q}<span class="pm">+</span></button>
      <div class="faq-a"><p>${a}</p></div>
    </div>`).join('');
  fl.querySelectorAll('.faq-q').forEach(b => b.addEventListener('click', () => {
    const item = b.parentElement, a = item.querySelector('.faq-a');
    const open = item.classList.toggle('open');
    a.style.maxHeight = open ? a.scrollHeight + 'px' : 0;
  }));
});
