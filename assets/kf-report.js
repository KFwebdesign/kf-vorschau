/* Klass & Fischer report template. Renders the Sichtbarkeits-Check and the Angebot from window.REPORT. */
{
const R=window.REPORT;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I={
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></svg>',
 trend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l6 6 4-4 8 8M21 11v6h-6"/></svg>',
 warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>',
 doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>'
};
const k=R.kpis;
const pill=(t,c)=>`<span class="pill ${c}">${esc(t)}</span>`;
const LOGO='https://static.wixstatic.com/media/3418e5_bd8de2f675d0457e9129f0dd20935f04~mv2.png';

document.title='Sichtbarkeits-Check · '+R.firma;
document.body.innerHTML=`
<header class="top"><div class="wrap">
  <a class="brand" href="#start"><img src="${LOGO}" alt=""><span><b>KLASS &amp; FISCHER</b><small>Agentur für Bau, Handwerk &amp; Industrie</small></span></a>
  <nav><a href="${esc(R.websiteUrl)}">Website-Entwurf</a><a class="on" href="#start">Sichtbarkeits-Check</a><a class="cta" href="#angebot">Angebot</a></nav>
</div></header>

<section class="hero" id="start"><div class="wrap grid">
  <div>
    <div class="kicker" style="color:var(--blue)">${I.trend} Persönlicher Sichtbarkeits-Check</div>
    <h1>${esc(R.headline[0])} <em>${esc(R.headline[1])}</em></h1>
    <p>${esc(R.intro)}</p>
    <div class="meta"><span>Für: ${esc(R.firma)}, ${esc(R.ort)}</span><span>Geprüft am ${esc(R.datum)}</span><span>Daten: Google, Google Maps, Semrush, KI-Assistenten</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px"><a class="btn blue" href="#angebot">Zum Angebot</a><a class="btn ghost" href="${esc(R.websiteUrl)}">Website-Entwurf ansehen</a></div>
  </div>
  <div class="cards">
    <div class="card"><div class="hd"><span>Google-Suche</span><span class="ic">${I.search}</span></div><div class="big">Platz ${k.google.pos}</div><div class="sub">„${esc(k.google.keyword)}“</div>${pill(k.google.pos<=3?'gut':k.google.pos<=10?'ausbaufähig':'kritisch',k.google.pos<=3?'g':k.google.pos<=10?'a':'r')}</div>
    <div class="card"><div class="hd"><span>Google Maps</span><span class="ic">${I.pin}</span></div><div class="big">Platz ${k.maps.pos}</div><div class="sub">von ${k.maps.of} Betrieben</div>${pill(k.maps.pos<=3?'gut':'nicht in den Top 3','r')}</div>
    <div class="card"><div class="hd"><span>KI-Assistenten</span><span class="ic">${I.spark}</span></div><div class="big">${k.ai.hits} von ${k.ai.of}</div><div class="sub">empfehlen Ihren Betrieb</div>${pill(k.ai.hits?'teilweise':'unsichtbar',k.ai.hits?'a':'r')}</div>
    <div class="card"><div class="hd"><span>Ihre Website</span><span class="ic">${I.web}</span></div><div class="big">${R.findings.length} Mängel</div><div class="sub">die Anfragen kosten</div>${pill('dringend','r')}</div>
  </div>
</div></section>

<section class="sec"><div class="wrap two">
  <div>
    <div class="kicker">${I.search} Google-Suche</div>
    <h2>${esc(R.serp.title)}</h2>
    <p class="muted" style="margin-top:12px">${esc(R.serp.text)}</p>
    <div class="kicker" style="margin-top:26px">${I.pin} Google Maps</div>
    <h3>${esc(R.maps.title)}</h3>
    <p class="muted" style="margin-top:8px">${esc(R.maps.text)}</p>
  </div>
  <div class="serp" role="img" aria-label="Nachgestellte Google-Ergebnisliste">
    <div class="sbar">${I.search}<span>${esc(k.google.keyword)}</span></div>
    <div class="lbl">Kartentreffer</div>
    ${R.maps.top.map((n,i)=>`<div class="res map"><b>${I.pin.replace('<svg','<svg width="16" height="16"')}</b><span>${esc(n)}</span></div>`).join('')}
    <div class="lbl">Suchergebnisse</div>
    ${R.serp.results.map((d,i)=>`<div class="res ${i+1===k.google.pos?'me':''}"><b>${i+1}</b><span>${esc(d)}${i+1===k.google.pos?' · Ihr Betrieb':''}</span></div>`).join('')}
  </div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="kicker">${I.spark} KI-Sichtbarkeit</div>
  <h2>${esc(R.ai.title)}</h2>
  <p class="muted" style="margin-top:12px;max-width:70ch">${esc(R.ai.text)}</p>
  <div class="ai">${R.ai.models.map(m=>`<div class="bot"><div class="who"><i>${I.chat}</i>${esc(m.name)}</div><div class="q">„${esc(R.ai.prompt)}“</div><ul>${m.recommended.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><div class="miss">${esc(R.firma)}: nicht genannt</div></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap two">
  <div>
    <div class="kicker">${I.trend} Besucher über Google</div>
    <h2>${esc(R.traffic.title)}</h2>
    <p class="muted" style="margin-top:12px">${esc(R.traffic.text)}</p>
  </div>
  <div class="chart">
    <div style="display:flex;justify-content:space-between;gap:10px;font-weight:700"><span>Suchbegriffe mit Google-Treffern</span>${pill(R.traffic.badge,'r')}</div>
    <div class="bars" role="img" aria-label="${esc(R.traffic.aria)}">${R.traffic.series.map(v=>`<i class="${v?'':'z'}" style="height:${v/Math.max(...R.traffic.series)*100}%"></i>`).join('')}</div>
    <div class="axis">${R.traffic.axis.map(a=>`<span>${esc(a)}</span>`).join('')}</div>
    <div class="vs">${R.traffic.compare.map((c,i)=>`<div class="${i?'me':''}"><span>${esc(c[0])}</span><em style="width:${Math.max(c[1]/R.traffic.compare[0][1]*100,2)}%"></em><b>${c[1]} Besuche/Monat</b></div>`).join('')}</div>
    <p class="muted" style="font-size:13px;margin-top:12px">Quelle: Semrush, Datenbank Deutschland, ${esc(R.traffic.stand)}</p>
  </div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="kicker">${I.web} Ihre Website</div>
  <h2>Was wir auf Ihrer Website gefunden haben</h2>
  <div class="finds">${R.findings.map(f=>`<div class="find"><div class="ic">${I[f[2]]||I.warn}</div><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join('')}</div>
  <h2 style="margin-top:56px">So bringen wir Sie nach vorn</h2>
  <div class="plan3">${R.steps.map(s=>`<div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
</div></section>

<section class="sec offer" id="angebot"><div class="wrap">
  <div class="kicker" style="color:var(--blue)">${I.doc} Ihr Angebot</div>
  <h2>Neue Website und laufende Sichtbarkeit, aus einer Hand</h2>
  <p class="muted" style="margin-top:12px;max-width:66ch">Der Entwurf ist der Startpunkt. Wir bauen ihn mit Ihren Fotos, Texten und Unterseiten zur fertigen Website aus und sorgen dafür, dass Google und KI-Assistenten Sie finden.</p>
  <div class="deal">${I.star.replace('<svg','<svg width="18" height="18"')} ${esc(R.dealText)}</div>
  <div class="plans">
    ${R.plans.map(p=>`<div class="plan ${p.rec?'rec':''}">${p.rec?'<span class="tag">Empfehlung</span>':''}<h3>${esc(p.name)}</h3><div class="price" style="margin-top:14px">${esc(p.now)}<small> ${esc(p.unit)}</small></div><div class="was">${esc(p.sub||'')}</div>${p.setup?`<div class="was">Einrichtung <s>${esc(p.setup.reg)}</s> <b style="color:var(--ink)">${esc(p.setup.now)}</b></div><span class="save">Sie sparen ${esc(p.setup.reg)}</span>`:''}<ul>${p.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
  </div>
  <div class="next"><div><h3>Nächster Schritt: 20 Minuten am Telefon</h3><p class="muted" style="margin:6px 0 0">Antworten Sie einfach auf unsere E-Mail mit einem Terminwunsch. Wir gehen Entwurf und Check gemeinsam durch, unverbindlich.</p></div><a class="btn blue" href="${esc(R.websiteUrl)}">Website-Entwurf ansehen</a></div>
  <p class="small">Alle Preise zzgl. MwSt. ${esc(R.smallPrint||'')}</p>
</div></section>
<footer><div class="wrap"><span>© Klass &amp; Fischer · Agentur für Bau, Handwerk &amp; Industrie</span><span>Vertraulich erstellt für ${esc(R.firma)}</span></div></footer>`;
}
