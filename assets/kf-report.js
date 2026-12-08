/* Klass & Fischer report template. Renders the Sichtbarkeits-Check and the Angebot from window.REPORT. */
{
const R=window.REPORT;
const IMG=R.assets||'../../assets/img/';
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
const lg=(n,c='')=>`<img class="lg ${c}" src="${IMG+n}" alt="" width="22" height="22">`;
const botIc=m=>m.logo?`<img class="bl" src="${IMG+m.logo}" alt="">`:`<i>${I.chat}</i>`;
const k=R.kpis,S=R.semrush,P=Object.assign({title:"M.Eng."},R.person);
const KFA='https://klass-fischer.site/assets/';
const TM=R.testimonials||[
 {firma:"Sachsen-Kälte GmbH",sub:"Sachsen-Kälte GmbH · Kundeninterview",title:"Ein Auftritt, der Kunden<br>und Fachkräfte anspricht.",text:"Komplexe Leistungen verständlich präsentiert, mit einer Website, die auch als Arbeitgeber überzeugt.",kpi:"5+",kpiText:"Bewerbungen<br>pro Monat",logo:KFA+"sachsen-kaelte-logo.png",preview:KFA+"sachsen-preview.mp4",loom:"94bff0074d6746b48c58c45182384491",poster:KFA+"sachsen-testimonial-poster.jpg"},
 {firma:"W. Vogt Vertriebs GmbH",sub:"PALFINGER Vertriebspartner",title:"Sechsmal mehr Klicks<br>und Anfragen.",text:"Christopher Vogt berichtet im Kundeninterview, wie die Zusammenarbeit für sechsmal mehr Klicks und Anfragen sorgt.",kpi:"6×",kpiText:"mehr Klicks<br>und Anfragen",logo:KFA+"37.png",preview:KFA+"vogt-preview.mp4",loom:"d4b54e27793c4e2c951d7ec762f60e4d",poster:KFA+"vogt-testimonial-poster.jpg"}];
const pill=(t,c)=>`<span class="pill ${c}">${esc(t)}</span>`;
const KF='https://static.wixstatic.com/media/3418e5_bd8de2f675d0457e9129f0dd20935f04~mv2.png';

document.title='Sichtbarkeits-Check · '+R.firma;
document.body.innerHTML=`
<header class="top"><div class="wrap">
  <a class="brand" href="#start"><img src="${KF}" alt=""><span><b>KLASS &amp; FISCHER</b><small>Agentur für Bau, Handwerk &amp; Industrie</small></span></a>
  <nav><a href="${esc(R.websiteUrl)}">Website-Entwurf</a><a class="on" href="#start">Sichtbarkeits-Check</a><a class="cta" href="#angebot">Angebot</a></nav>
</div></header>

<section class="hero" id="start"><div class="wrap grid">
  <div>
    <div class="kicker" style="color:var(--blue)">${I.trend} Persönlicher Sichtbarkeits-Check</div>
    <h1>${esc(R.headline[0])} <em>${esc(R.headline[1])}</em></h1>
    <p>${esc(R.intro)}</p>
    <div class="srcs"><span>Geprüft am ${esc(R.datum)} mit</span><span class="chips">${lg('google.webp')}<img class="lg wide" src="${IMG}semrush.webp" alt="Semrush">${lg('chatgpt.webp','r')}${lg('claude.webp','r')}</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px"><a class="btn blue" href="#angebot">Zum Angebot</a><a class="btn ghost" href="${esc(R.websiteUrl)}">Website-Entwurf ansehen</a></div>
  </div>
  <div class="cards">
    <div class="card"><div class="hd"><span>Google-Suche</span>${lg('google.webp','ic2')}</div><div class="big">Platz ${k.google.pos}</div><div class="sub">„${esc(k.google.keyword)}“</div>${pill(k.google.pos<=3?'gut':k.google.pos<=10?'ausbaufähig':'kritisch',k.google.pos<=3?'g':k.google.pos<=10?'a':'r')}</div>
    <div class="card"><div class="hd"><span>Google Maps</span>${lg('google.webp','ic2')}</div><div class="big">Platz ${k.maps.pos}</div><div class="sub">von ${k.maps.of} Betrieben</div>${pill(k.maps.pos<=3?'gut':'nicht in den Top 3','r')}</div>
    <div class="card"><div class="hd"><span>KI-Assistenten</span><span class="pair">${lg('chatgpt.webp','r')}${lg('claude.webp','r')}</span></div><div class="big">${k.ai.hits} von ${k.ai.of}</div><div class="sub">empfehlen Ihren Betrieb</div>${pill(k.ai.hits?'teilweise':'unsichtbar',k.ai.hits?'a':'r')}</div>
    <div class="card"><div class="hd"><span>Google-Keywords</span><img class="lg wide" src="${IMG}semrush.webp" alt="Semrush"></div><div class="big">${S.keywords}</div><div class="sub">Authority Score ${S.as} von 100</div>${pill('kritisch','r')}</div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="kicker">${I.trend} Domain-Übersicht</div>
  <h2>${esc(R.traffic.title)}</h2>
  <p class="muted" style="margin-top:12px;max-width:72ch">${esc(R.traffic.text)}</p>
  <div class="sem">
    <div class="sem-hd"><b>Domain-Übersicht: <span>${esc(R.domain)}</span></b><span class="sem-src">Daten von <img src="${IMG}semrush.webp" alt="Semrush"></span></div>
    <div class="sem-panels">
      <div class="sem-p"><span class="tagp ki">KI-Suche</span>
        <div class="sem-row"><div><small>KI-Sichtbarkeit</small><b>0</b></div><div><small>Erwähnungen</small><b>0</b></div></div>
        <ul class="sem-ai">${R.ai.models.map(m=>`<li>${m.logo?`<img src="${IMG+m.logo}" alt="">`:`<i>${I.chat}</i>`}<span>${esc(m.name)}</span><b>0</b></li>`).join('')}</ul>
      </div>
      <div class="sem-p"><span class="tagp seo">SEO</span>
        <div class="sem-grid">
          <div><small>Authority Score</small><b>${S.as}</b><em class="bad">schwach</em></div>
          <div><small>Organischer Traffic</small><b>${S.traffic}</b><em class="bad">${esc(R.traffic.badge)}</em></div>
          <div><small>Organische Keywords</small><b>${S.keywords}</b></div>
          <div><small>Verweisende Domains</small><b>${S.refdomains}</b></div>
          <div><small>Backlinks</small><b>${esc(S.backlinks)}</b></div>
          <div><small>${esc(S.compName)}</small><b>${S.compKw} Keywords</b><em class="ok">AS ${S.compAs}, ${S.compVisits} Besuche/Monat</em></div>
        </div>
      </div>
    </div>
    <div class="sem-chart">
      <div class="sem-leg"><b>Organische Keywords</b><span><i style="background:#8f91f5"></i>Gesamt</span><span><i style="background:#2b2fb5"></i>Platz 4–10</span><span><i style="background:#ffb300"></i>Top 3</span></div>
      <div class="fig" id="semfig" role="img" aria-label="${esc(R.traffic.aria)}"><svg id="semsvg"></svg></div>
    </div>
  </div>
</div></section>

<section class="sec alt"><div class="wrap two">
  <div>
    <div class="kicker">${lg('google.webp','sm')} Google-Suche</div>
    <h2>${esc(R.serp.title)}</h2>
    <p class="muted" style="margin-top:12px">${esc(R.serp.text)}</p>
    <div class="kicker" style="margin-top:26px">${I.pin} Google Maps</div>
    <h3>${esc(R.maps.title)}</h3>
    <p class="muted" style="margin-top:8px">${esc(R.maps.text)}</p>
  </div>
  <div class="serp" role="img" aria-label="Nachgestellte Google-Ergebnisliste">
    <div class="sbar">${lg('google.webp')}<span>${esc(k.google.keyword)}</span>${I.search}</div>
    <div class="lbl">Kartentreffer</div>
    ${R.maps.top.map(n=>`<div class="res map"><b>${I.pin.replace('<svg','<svg width="16" height="16"')}</b><span>${esc(n)}</span></div>`).join('')}
    <div class="lbl">Suchergebnisse</div>
    ${R.serp.results.map((d,i)=>`<div class="res ${i+1===k.google.pos?'me':''}"><b>${i+1}</b><span>${esc(d)}${i+1===k.google.pos?' · Ihr Betrieb':''}</span></div>`).join('')}
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="kicker">${I.spark} KI-Sichtbarkeit</div>
  <h2>${esc(R.ai.title)}</h2>
  <p class="muted" style="margin-top:12px;max-width:72ch">${esc(R.ai.text)}</p>
  <div class="q qbig"><small>Unsere Frage an alle drei Assistenten, mit Websuche:</small>„${esc(R.ai.prompt)}“</div>
  <div class="ai">${R.ai.models.map(m=>`<div class="bot"><div class="who">${botIc(m)}${esc(m.name)}</div><ul>${m.recommended.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><div class="miss">${esc(R.firma)}: nicht genannt</div></div>`).join('')}</div>
</div></section>

<section class="sec alt"><div class="wrap">
  <div class="kicker">${I.web} Ihre Website</div>
  <h2>Was wir auf Ihrer Website gefunden haben</h2>
  <div class="finds">${R.findings.map(f=>`<div class="find"><div class="ic">${I[f[2]]||I.warn}</div><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join('')}</div>
  <h2 style="margin-top:56px">So bringen wir Sie nach vorn</h2>
  <div class="plan3">${R.steps.map(s=>`<div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
</div></section>

<section class="sec offer" id="angebot"><div class="wrap">
  <div class="offer-top">
    <div>
      <div class="kicker" style="color:var(--blue)">${I.doc} Ihr Angebot</div>
      <h2>Neue Website und laufende Sichtbarkeit, aus einer Hand</h2>
      <p class="muted" style="margin-top:12px;max-width:60ch">Wir bauen den Entwurf zur fertigen Website aus und sorgen dafür, dass Google und KI Sie finden. Online 14 Tage nach Ihrem Go.</p>
      <div class="deal">${I.star.replace('<svg','<svg width="18" height="18"')} ${esc(R.dealText)}</div>
    </div>
    <figure class="mefig"><img src="${IMG+P.photoWide}" alt="${esc(P.name)} im Büro von Klass &amp; Fischer"><figcaption><b>${esc(P.name)}${P.title?', '+esc(P.title):''}</b><span>${esc(P.role)}</span>${P.quote?`<q>${esc(P.quote)}</q>`:''}</figcaption></figure>
  </div>
  <div class="plans">
    ${R.plans.map(p=>`<div class="plan ${p.rec?'rec':''}">${p.rec?'<span class="tag">Empfehlung</span>':''}<h3>${esc(p.name)}</h3><div class="price" style="margin-top:14px">${esc(p.now)}<small> ${esc(p.unit)}</small></div><div class="was">${esc(p.sub||'')}</div>${p.setup?`<div class="was">Einrichtung <s>${esc(p.setup.reg)}</s> <b style="color:var(--ink)">${esc(p.setup.now)}</b></div><span class="save">Sie sparen ${esc(p.setup.reg)}</span>`:''}<ul>${p.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
  </div>
  <div class="next"><img class="av" src="${IMG+P.photo}" alt=""><div><h3>Antworten Sie einfach mit einer Zahl</h3><p class="muted" style="margin:6px 0 0">1 = Passt, legen Sie los · 2 = Ja, aber erst in ein paar Monaten · 3 = Kein Bedarf. Oder wir gehen alles in 15 Minuten am Telefon durch.</p></div><a class="btn blue" href="${esc(R.websiteUrl)}">Website-Entwurf ansehen</a></div>
  <p class="small">Alle Preise zzgl. MwSt. ${esc(R.smallPrint||'')}</p>
</div></section>
<section class="sec" id="stimmen"><div class="wrap">
  <div class="cs-head"><div><span class="cs-eye">Aus der Praxis. Für die Praxis.</span><h2>Starke Unternehmen.<br><span>Sichtbare Fortschritte.</span></h2></div><p>Von Hebetechnik bis Kältetechnik: Hören Sie selbst, was unsere Kunden über die Zusammenarbeit sagen.</p></div>
  <div class="cs-grid">${TM.map((t,i)=>`<article class="cs-card"><div class="cs-video" data-loom="${t.loom}"><video class="cs-prev" muted loop playsinline preload="none" poster="${t.poster}" data-src="${t.preview}" aria-hidden="true" tabindex="-1"></video><button class="cs-start" aria-label="Kundeninterview mit ${esc(t.firma)} mit Ton abspielen"><span class="cs-play"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7Z" fill="currentColor"/></svg></span><span>Interview ansehen</span></button></div><div class="cs-body"><img class="cs-logo" src="${t.logo}" alt="${esc(t.firma)}" loading="lazy"><p class="cs-sub">${esc(t.sub)}</p><h3>${t.title}</h3><p class="cs-txt">${esc(t.text)}</p><div class="cs-res"><strong>${esc(t.kpi)}</strong><span>${t.kpiText}</span></div></div></article>`).join('')}</div>
</div></section>
<footer><div class="wrap"><span>© Klass &amp; Fischer · Agentur für Bau, Handwerk &amp; Industrie</span><span>Vertraulich erstellt für ${esc(R.firma)}</span></div></footer>`;

/* Semrush-style keyword chart */
const svg=document.getElementById('semsvg'),fig=document.getElementById('semfig');
const T=R.traffic,tot=T.series,t10=T.top10||[],t3=T.top3||[],lab=T.labels;
const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W)return;const ml=6,mr=34,mt=12,mb=28,iw=W-ml-mr,ih=H-mt-mb;
 const top=Math.max(4,Math.ceil(Math.max(...tot)/4)*4);const x=i=>ml+i*iw/(tot.length-1),y=v=>mt+ih-v/top*ih;
 let g='';for(let t=0;t<=4;t++){const v=top*t/4,yy=y(v);g+=`<line x1="${ml}" x2="${ml+iw}" y1="${yy}" y2="${yy}" stroke="#e8eaf2"/><text x="${W-2}" y="${yy+4}" text-anchor="end" font-size="12" fill="#6c7580">${v}</text>`}
 const line=a=>a.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
 const area=line(tot)+`L${x(tot.length-1)} ${y(0)}L${x(0)} ${y(0)}Z`;
 const step=Math.ceil(lab.length/(W<520?3:6));
 let xl='';lab.forEach((l,i)=>{if(i%step===0)xl+=`<text x="${x(i)}" y="${H-6}" text-anchor="${i===0?'start':'middle'}" font-size="12" fill="#6c7580">${esc(l)}</text>`});
 const z=tot.findIndex((v,i)=>v===0&&tot.slice(i).every(w=>w===0));
 const mk=z>0?`<line x1="${x(z)}" x2="${x(z)}" y1="${mt}" y2="${y(0)}" stroke="#e5484d" stroke-dasharray="4 4"/><text x="${x(z)+6}" y="${mt+14}" font-size="12" font-weight="700" fill="#b4232a" style="paint-order:stroke;stroke:#fff;stroke-width:4px">ab ${esc(lab[z])}: keine Treffer mehr</text>`:'';
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=g+`<path d="${area}" fill="rgba(143,145,245,.2)"/><path d="${line(tot)}" fill="none" stroke="#8f91f5" stroke-width="2.5" stroke-linejoin="round"/>`+(t10.length?`<path d="${line(t10)}" fill="none" stroke="#2b2fb5" stroke-width="2.5" stroke-linejoin="round"/>`:'')+(t3.length?`<path d="${line(t3)}" fill="none" stroke="#ffb300" stroke-width="2.5"/>`:'')+mk+xl;};
const semObs=new ResizeObserver(draw);semObs.observe(fig);draw();
}

/* Kundeninterviews: stumme Vorschau im Sichtbereich, Klick startet Interview mit Ton */
const prevs=[...document.querySelectorAll('.cs-prev')];
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{});}else v.pause();}),{threshold:.35});
prevs.forEach(v=>io.observe(v));
document.querySelectorAll('.cs-video').forEach(box=>box.querySelector('.cs-start').addEventListener('click',()=>{
  const pv=box.querySelector('.cs-prev'),bt=box.querySelector('.cs-start');
  io.unobserve(pv);pv.pause();pv.remove();bt.remove();
  const f=document.createElement('iframe');
  f.src='https://www.loom.com/embed/'+box.dataset.loom+'?autoplay=1&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true';
  f.allow='autoplay; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Kundeninterview';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
  box.appendChild(f);
}));
