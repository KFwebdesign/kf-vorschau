/* Klass & Fischer · Website-Vorschau: rendert window.SITE. Bilder: absolute URL, relativer Pfad oder "stock:<Unsplash-ID>" (assets/kf-stock.js). */
(()=>{
const S=window.SITE,T=S.theme||{};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stock=id=>(window.KF_STOCK||[]).find(x=>x.id===id);
const im=(x,w)=>{if(!x)return'';if(x.startsWith('stock:')){const s=stock(x.slice(6));return s?window.KF_IMG(s.src,w||1200):''}return x};
const bg=(x,w)=>x?`background-image:url('${im(x,w)}')`:'';
const I={
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 tool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3z"/><path d="M14.7 6.3 17 4l3 3-2.3 2.3"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 16-10 16"/><path d="M4 21c4-4 7-7 11-10"/></svg>',
 crane:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4h12M6 4l12 4M14 4v4M18 8v4M16 12h4v3h-4zM3 21h10"/></svg>',
 users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-5-6"/></svg>',
 award:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
};
/* Theme */
const r=document.documentElement.style;
const V={brand:'--b',accent:'--b2',dark:'--dk',dark2:'--dk2',ink:'--ink',soft:'--soft',light:'--bg2',onBrand:'--on-b',onAccent:'--on-b2',radius:'--r'};
for(const k in V)if(T[k])r.setProperty(V[k],T[k]);
if(T.headFont)r.setProperty('--hf',`"${T.headFont}",system-ui,sans-serif`);
if(T.bodyFont)r.setProperty('--bf',`"${T.bodyFont}",system-ui,sans-serif`);
if(T.cut!==false){r.setProperty('--clip','polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)');r.setProperty('--clipL','polygon(0 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%)')}
const h2=a=>Array.isArray(a)?`${esc(a[0])} <span class="hl">${esc(a[1])}</span>${a[2]&&/^[\wÄÖÜäöüß]/.test(a[2])?' ':''}${esc(a[2]||'')}`:esc(a);
const C=S.contact||{};
const telBtn=(cls='btn ghost')=>C.tel?`<a class="${cls}" href="tel:${esc(C.telHref||C.tel.replace(/[^+\d]/g,''))}">${I.phone}${esc(C.tel)}</a>`:'';
const formItems=(S.form&&S.form.items)||[];
const out=[];

/* Agentur-Leiste */
out.push(`<div class="agency"><p><b>Entwurf für ${esc(S.firma)}</b> · von Klass &amp; Fischer · nicht öffentlich</p><a class="kfcta" href="check/"><span>Ihr Sichtbarkeits-Check &amp; Angebot</span> <b>${esc(S.kf.bar)}</b> →</a></div>`);

/* Kopf */
const L=S.logo||{};
out.push(`<header class="top"><div class="wrap"><a class="logo" href="#start">${L.src?`<img src="${esc(im(L.src,400))}" alt="${esc(L.alt||S.firma)}"${L.style?` style="${esc(L.style)}"`:''}>`:''}${L.text?`<span><b>${esc(L.text)}</b>${L.sub?`<small>${esc(L.sub)}</small>`:''}</span>`:''}</a>
<nav>${(S.nav||[['Leistungen','leistungen'],['Über uns','ueber'],['Referenzen','referenzen'],['Einsatzgebiet','gebiet'],['Fragen','fragen']]).filter(n=>!n[1]||S[{leistungen:'leistungen',ueber:'about',referenzen:'gallery',gebiet:'map',fragen:'faq',stimmen:'reviews'}[n[1]]||'firma']).map(n=>`<a href="#${n[1]}">${esc(n[0])}</a>`).join('')}</nav>
${C.tel?`<a class="tel" href="tel:${esc(C.telHref||C.tel.replace(/[^+\d]/g,''))}">${I.phone}<span>${esc(C.tel)}</span></a>`:''}<a class="btn brand" href="#anfrage">Angebot anfragen</a></div></header>`);

/* Hero */
const H=S.hero;
const rate=S.reviews&&S.reviews.score?`<a class="rate" href="#stimmen"><img src="../assets/img/google.webp" alt="Google"><b>${esc(S.reviews.score)}</b><span class="st">${'★'.repeat(Math.round(parseFloat(String(S.reviews.score).replace(',','.'))))}</span><span>${esc(S.reviews.count)} Google-Bewertungen</span></a>`:'';
out.push(`<main id="start"><section class="hero" style="${bg(H.img,2000)}"><div class="wrap"><div>
${H.kicker?`<div class="pill"><i></i>${esc(H.kicker)}</div>`:''}
<h1>${esc(H.h1[0])}<em>${esc(H.h1[1])}</em></h1>
<p class="lead">${esc(H.text)}</p>
<div class="ctas"><a class="btn pri" href="#anfrage">${esc(H.cta||'Angebot anfragen')} ${I.arrow}</a>${telBtn()}</div>${rate}</div>
${formItems.length?`<div class="qcard"><h2>${esc((S.form&&S.form.heroTitle)||'Was steht an?')}</h2><p>Tippen Sie an, in einer Minute zur unverbindlichen Anfrage.</p><div class="qtiles">${formItems.slice(0,4).map((f,i)=>`<button class="qt" type="button" data-pick="${i}" style="${bg(f.img,500)}"><span>${esc(f.t)}</span></button>`).join('')}</div><p class="qnote"><i></i>${esc((S.form&&S.form.note)||'Unverbindlich anfragen. Wir melden uns schnell zurück.')}</p></div>`:''}
</div></section>`);

/* Kennzahlen + Laufband */
if(S.stats)out.push(`<section class="stats"><ul>${S.stats.map(s=>`<li><b>${s[0]}</b><span>${esc(s[1])}</span></li>`).join('')}</ul></section>`);
if(S.ticker){const t=S.ticker.map(x=>`<span>${esc(x)}</span>`).join('');out.push(`<div class="tick" aria-hidden="true"><div>${t}${t}${t}${t}</div></div>`)}

/* Leistungen */
const LS=S.leistungen;
if(LS){const n=LS.items.length;const span=i=>{if(n>=3&&i===0)return'grid-column:span 7;grid-row:span 2';if(n>=3&&i<3)return'grid-column:span 5';const rest=n-3,k=rest>0?Math.max(3,Math.floor(12/rest)):12;return`grid-column:span ${n<3?12/n:k}`};
out.push(`<section class="sec" id="leistungen"><div class="wrap"><div class="head"><div><div class="kick">${esc(LS.kick||'Leistungen')}</div><h2>${h2(LS.title)}</h2></div><p class="lead">${esc(LS.text)}</p></div>
<div class="bento">${LS.items.map((t,i)=>`<button type="button" class="tile" data-form="${esc(t.form||t.t)}" style="${span(i)};${bg(t.img,i===0?1400:900)}"><div><h3>${esc(t.t)}</h3>${t.d?`<p>${esc(t.d)}</p>`:''}${t.tags?`<div class="tags">${t.tags.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}</div></button>`).join('')}</div></div></section>`)}

/* Über uns */
const A=S.about;
if(A)out.push(`<section class="sec dark" id="ueber"><div class="wrap about"><figure class="ph" style="margin:0"><img src="${esc(im(A.img,1100))}" alt="${esc(A.alt||'')}" loading="lazy">${A.caption?`<figcaption>${esc(A.caption)}</figcaption>`:''}${A.badge?`<div class="badge"><b>${esc(A.badge[0])}</b><span>${esc(A.badge[1])}</span></div>`:''}</figure>
<div><div class="kick">${esc(A.kick||'Über uns')}</div><h2>${h2(A.title)}</h2><p class="lead" style="margin-top:18px">${esc(A.text)}</p>${A.text2?`<p class="lead">${esc(A.text2)}</p>`:''}
<div class="feats">${(A.points||[]).map(p=>`<div class="feat"><span class="ic">${I[p[2]]||I.check}</span><div><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div></div>`).join('')}</div></div></div></section>`);

/* Ablauf */
if(S.steps)out.push(`<section class="sec alt" id="ablauf"><div class="wrap"><div class="head"><div><div class="kick">Ablauf</div><h2>${h2(S.stepsTitle||['In drei Schritten','zum dichten Dach','.'])}</h2></div><p class="lead">${esc(S.stepsText||'Sie sagen uns, was ansteht. Um den Rest kümmern wir uns.')}</p></div>
<div class="steps">${S.steps.map(s=>`<article class="step"><img src="${esc(im(s.img,800))}" alt="" loading="lazy"><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></article>`).join('')}</div></div></section>`);

/* Referenzen */
const G=S.gallery;
if(G&&G.items&&G.items.length){const cats=[...new Set(G.items.map(g=>g.cat).filter(Boolean))];
out.push(`<section class="sec" id="referenzen"><div class="wrap"><div class="head"><div><div class="kick">${esc(G.kick||'Referenzen')}</div><h2>${h2(G.title)}</h2></div><p class="lead">${esc(G.text)}</p></div>
${cats.length>1?`<div class="chips"><button type="button" aria-pressed="true" data-cat="">Alle</button>${cats.map(c=>`<button type="button" aria-pressed="false" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}
<div class="gal">${G.items.map((g,i)=>`<figure class="${g.k||''}" data-i="${i}" data-cat="${esc(g.cat||'')}"><img src="${esc(im(g.img,900))}" alt="${esc(g.cap||'')}" loading="lazy">${g.cap?`<figcaption>${esc(g.cap)}</figcaption>`:''}</figure>`).join('')}</div></div></section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Bild groß"><button class="c" type="button" aria-label="Schließen">×</button><button class="p" type="button" aria-label="Vorheriges">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="n" type="button" aria-label="Nächstes">›</button></div>`)}

/* Band */
if(S.band)out.push(`<section class="sec" style="padding-top:0;padding-bottom:0"><div class="wrap"><div class="band"><div class="wrap"><div><h3>${esc(S.band.t)}</h3><p>${esc(S.band.d)}</p></div>${S.band.tel?telBtn('btn'):`<a class="btn" href="#anfrage">${esc(S.band.btn||'Anfrage stellen')} ${I.arrow}</a>`}</div></div></div></section>`);

/* Bewertungen */
const R=S.reviews;
if(R&&R.items&&R.items.length){const cols=['var(--b)','var(--dk)','#6b7280','color-mix(in srgb,var(--b) 70%,#000)'];
const card=(v,i)=>`<article class="rv"><div class="st" aria-label="${v.s||5} von 5 Sternen">${'★'.repeat(v.s||5)}</div><p>„${esc(v.t)}“</p><div class="who"><span class="av" style="background:${cols[i%4]}">${esc((v.n||'?')[0].toUpperCase())}</span><span><b>${esc(v.n)}</b><small>${esc(v.w||'')}${v.w?' · ':''}${esc(v.src||'Google')}</small></span></div></article>`;
const many=R.items.length>=4;const once=R.items.map(card).join('');
out.push(`<section class="sec alt" id="stimmen"><div class="wrap"><div class="revtop"><div><div class="kick">Bewertungen</div><h2>${h2(R.title||['Das sagen','unsere Kunden','.'])}</h2></div>${R.score?`<div class="gbox"><img src="../assets/img/google.webp" alt="Google"><b>${esc(R.score)}</b><span><span class="st">${'★'.repeat(Math.round(parseFloat(String(R.score).replace(',','.'))))}</span><small>${esc(R.count)} Bewertungen auf Google</small></span></div>`:''}</div>
${many?'':`<div class="rvgrid">${once}</div>`}</div>${many?`<div class="marq"><div class="track">${once}${once.replace(/<article class="rv"/g,'<article class="rv" aria-hidden="true"')}</div></div>`:''}</section>`)}

/* Einsatzgebiet */
const M=S.map;
if(M&&window.KF_MAP){out.push(`<section class="sec" id="gebiet"><div class="wrap"><div class="head"><div><div class="kick">Einsatzgebiet</div><h2>${h2(M.title||['Ihr Dachdecker','in der Nähe','.'])}</h2></div><p class="lead">${esc(M.text)}</p></div>
<div class="mapgrid"><div class="map" id="map"></div><div><div class="finder"><h3>${esc(M.finderTitle||'Sind wir bei Ihnen unterwegs?')}</h3><p>${esc(M.finderText||'Ort eingeben, wir zeigen Ihnen, wo wir schon gearbeitet haben.')}</p><form id="finder"><input id="fq" placeholder="${esc(M.placeholder||'z. B. Radebeul')}" aria-label="Ort"><button class="btn pri" type="submit">Prüfen</button></form><p class="res" id="fres" aria-live="polite"></p></div>
<div class="places"><div class="place hq">${M.hq.img?`<img src="${esc(im(M.hq.img,300))}" alt="">`:''}<div><small>${esc(M.hq.kick||'FIRMENSITZ')}</small><b>${esc(M.hq.name)}</b><span>${esc(M.hq.addr||'')}</span></div></div>${(M.pins||[]).slice(0,8).map((p,i)=>`<button type="button" class="place" data-pin="${i}"><b>${esc(p.name)}</b><span>${esc(p.sub||'')}</span></button>`).join('')}</div></div></div></div></section>`)}

/* Fragen */
if(S.faq)out.push(`<section class="sec alt" id="fragen"><div class="wrap"><div class="head"><div><div class="kick">Fragen</div><h2>${h2(S.faqTitle||['Gut zu','wissen','.'])}</h2></div><p class="lead">${esc(S.faqText||'Ihre Frage ist nicht dabei? Rufen Sie einfach an.')}</p></div><div class="faq">${S.faq.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></div></section>`);

/* Anfrage */
const F=S.form||{};
out.push(`<section class="sec req" id="anfrage" style="${bg(F.bg||H.img,1800)}"><div class="wrap"><div><div class="kick">Anfrage</div><h2>${esc((F.title||['Ihr Angebot.','Unverbindlich anfragen.'])[0])}<em>${esc((F.title||['','Unverbindlich anfragen.'])[1])}</em></h2><p class="lead" style="margin-top:18px">${esc(F.text||'Ein paar Angaben reichen. Wir melden uns, schauen uns das Dach an und schicken Ihnen ein Angebot.')}</p>
<ul class="checks">${(F.checks||['Unverbindliche Anfrage','Schnelle Rückmeldung','Ein Ansprechpartner von Anfang bis Ende']).map(c=>`<li>${esc(c)}</li>`).join('')}</ul>
<div class="ctas">${telBtn()}${C.email?`<a class="btn ghost" href="mailto:${esc(C.email)}">${I.mail}${esc(C.email)}</a>`:''}</div></div>
<form class="fcard" id="form" novalidate><div class="prog"><i class="on"></i><i></i><i></i><i></i></div>
<fieldset class="on" data-s="1"><legend>1. Was steht an?</legend><p class="hint">Mehrfachauswahl möglich.</p><div class="ftiles">${formItems.map((f,i)=>`<button type="button" class="ft" data-i="${i}" aria-pressed="false"><span style="${bg(f.img,400)}"></span><b>${esc(f.t)}</b></button>`).join('')}</div></fieldset>
<fieldset data-s="2"><legend>2. Um welches Gebäude geht es?</legend><p class="hint">Damit wir das passende Material mitbringen.</p><div class="opts">${(F.building||['Einfamilienhaus','Mehrfamilienhaus','Garage oder Anbau','Gewerbe oder öffentlich']).map(o=>`<button type="button" class="opt" aria-pressed="false">${esc(o)}</button>`).join('')}</div><label>Ungefähre Dachfläche<input inputmode="numeric" placeholder="z. B. 120 m²"></label></fieldset>
<fieldset data-s="3"><legend>3. Wo und wann?</legend><p class="hint">Postleitzahl reicht.</p><label>Postleitzahl oder Ort<input placeholder="${esc(F.plz||'z. B. 01067 Dresden')}"></label><div class="opts" style="margin-top:14px"><button type="button" class="opt" aria-pressed="false">So schnell wie möglich</button><button type="button" class="opt" aria-pressed="false">In 1 bis 3 Monaten</button><button type="button" class="opt" aria-pressed="false">Später, erst mal ein Angebot</button><button type="button" class="opt" aria-pressed="false">Notfall, es regnet rein</button></div></fieldset>
<fieldset data-s="4"><legend>4. Wie erreichen wir Sie?</legend><p class="hint">Wir melden uns schnellstmöglich.</p><label>Name<input autocomplete="name"></label><label>Telefon<input type="tel" autocomplete="tel"></label><label>E-Mail<input type="email" autocomplete="email"></label><label>Foto vom Dach (optional)<input type="file" accept="image/*"></label></fieldset>
<div class="fnav"><button type="button" class="btn back" id="back" hidden>Zurück</button><button type="button" class="btn brand" id="fwd" style="margin-left:auto">Weiter ${I.arrow}</button></div><p class="sent" id="sent" hidden>Demo-Entwurf: In dieser Vorschau wird keine Anfrage verschickt. In der fertigen Website landet sie direkt bei Ihnen im Postfach.</p></form></div></section></main>`);

/* Fuß */
out.push(`<footer class="foot"><div class="wrap"><div class="cols"><div><div class="brand">${esc(S.firma)}</div><p>${esc(C.adresse||'')}</p>${C.inhaber?`<p>${esc(C.inhaber)}</p>`:''}</div>
<div><h4>Kontakt</h4>${C.tel?`<a href="tel:${esc(C.telHref||C.tel.replace(/[^+\d]/g,''))}">${esc(C.tel)}</a>`:''}${C.mobil?`<a href="tel:${esc(C.mobil.replace(/[^+\d]/g,''))}">${esc(C.mobil)}</a>`:''}${C.email?`<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`:''}<a href="#anfrage">Angebot anfragen</a></div>
<div><h4>Leistungen</h4>${(LS?LS.items:[]).slice(0,6).map(t=>`<a href="#leistungen">${esc(t.t)}</a>`).join('')}</div>
<div><h4>${esc(S.footExtra?S.footExtra[0]:'Rechtliches')}</h4>${S.footExtra?`<p>${esc(S.footExtra[1])}</p>`:''}<a href="#">Impressum</a><a href="#">Datenschutz</a></div></div>
<div class="legal"><span>© ${esc(S.firma)}</span><span>Demo-Entwurf von Klass &amp; Fischer · ${S.stockNote?'Teilweise Beispielfotos (Unsplash), in der fertigen Website Ihre eigenen.':'Fotos von Ihrer Website.'}</span></div></div></footer>`);

/* Karte von Sören */
out.push(`<aside class="float" id="float" aria-label="Hinweis"><button type="button" class="x" id="fx" aria-label="Schließen">×</button><div class="fhd"><img src="../assets/img/soeren-portrait.webp" alt=""><span><b>Sören Fischer</b><small>Klass &amp; Fischer</small></span></div><p>${esc(S.kf.float)}</p><a href="check/">Check und Angebot ansehen →</a></aside>`);

document.body.innerHTML=out.join('');
document.title=S.firma+' · Entwurf';

/* Formular */
let step=1;const N=4,form=document.getElementById('form');
const upd=()=>{form.querySelectorAll('fieldset').forEach(f=>f.classList.toggle('on',+f.dataset.s===step));form.querySelectorAll('.prog i').forEach((p,i)=>p.classList.toggle('on',i<step));document.getElementById('back').hidden=step===1;document.getElementById('fwd').innerHTML=step===N?'Anfrage senden':'Weiter '+I.arrow};
form.addEventListener('click',e=>{const t=e.target.closest('.ft');if(t){t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true')}const o=e.target.closest('.opt');if(o){o.parentNode.querySelectorAll('.opt').forEach(x=>x.setAttribute('aria-pressed',x===o));if(step<3)setTimeout(()=>{step++;upd()},220)}});
document.getElementById('fwd').addEventListener('click',()=>{if(step<N){step++;upd()}else{document.getElementById('sent').hidden=false;document.getElementById('fwd').disabled=true}});
document.getElementById('back').addEventListener('click',()=>{if(step>1){step--;upd()}});
form.addEventListener('submit',e=>e.preventDefault());
const pick=i=>{form.querySelectorAll('.ft').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.i===i)));step=2;upd();document.getElementById('anfrage').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>pick(+b.dataset.pick)));
document.querySelectorAll('.tile').forEach(b=>b.addEventListener('click',()=>{const i=formItems.findIndex(f=>f.t===b.dataset.form||(f.match||[]).includes(b.dataset.form));pick(i)}));
upd();

/* Galerie, Filter, Lightbox */
const figs=[...document.querySelectorAll('.gal figure')];
document.querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));figs.forEach(f=>f.hidden=!!b.dataset.cat&&f.dataset.cat!==b.dataset.cat)}));
const lb=document.getElementById('lb');
if(lb){let cur=0;const vis=()=>figs.filter(f=>!f.hidden);const show=i=>{const v=vis();cur=(i+v.length)%v.length;const f=v[cur];lb.querySelector('img').src=f.querySelector('img').src.replace(/w=\d+/,'w=1800');lb.querySelector('figcaption').textContent=f.querySelector('figcaption')?.textContent||'';lb.classList.add('on')};
figs.forEach(f=>f.addEventListener('click',()=>show(vis().indexOf(f))));
lb.querySelector('.c').onclick=()=>lb.classList.remove('on');lb.querySelector('.p').onclick=()=>show(cur-1);lb.querySelector('.n').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.classList.remove('on')});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}

/* Karte */
if(M&&window.KF_MAP){const K=window.KF_MAP,xy=K.xy,focus=M.focus||'DE-SN';
const pts=[M.hq,...(M.pins||[])].map(p=>xy(p.lon,p.lat));
let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;if(M.zoom==='pins'){pts.forEach(([x,y])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)});const cx=(x0+x1)/2,cy=(y0+y1)/2,w=Math.max(x1-x0,M.minSpan||28)*1.5,h=Math.max(y1-y0,(M.minSpan||28)*.7)*1.5;x0=cx-w/2;x1=cx+w/2;y0=cy-h/2;y1=cy+h/2}else for(const m of K.states.find(s=>s.id===focus).d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)){const x=+m[1],y=+m[2];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
pts.forEach(([x,y])=>{x0=Math.min(x0,x-8);x1=Math.max(x1,x+34);y0=Math.min(y0,y-8);y1=Math.max(y1,y+8)});
x1+=(x1-x0)*.12;
let ks=Math.min(1,(x1-x0)/185);const pad=6*ks;x0-=pad;y0-=pad;x1+=pad;y1+=pad;
const [hx,hy]=xy(M.hq.lon,M.hq.lat);
const ctx=()=>(M.context||[['Leipzig',12.374,51.34],['Chemnitz',12.92,50.83],['Zwickau',12.49,50.72],['Bautzen',14.42,51.18],['Görlitz',14.99,51.15]]).map(([n,lo,la])=>{const[x,y]=xy(lo,la);return`<g class="cx" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${ks.toFixed(3)})"><circle r="1.3"/><text x="3" y="1.8">${esc(n)}</text></g>`}).join('');
const pinSvg=(p,i)=>{const[x,y]=xy(p.lon,p.lat);return`<g class="pin" data-pin="${i}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${ks.toFixed(3)})"><rect x="-2.2" y="-2.2" width="4.4" height="4.4" transform="rotate(45)"/><text x="4.5" y="2.2">${esc(p.name)}</text></g>`};
const arcs=(M.pins||[]).map(p=>{const[x,y]=xy(p.lon,p.lat);const mx=(x+hx)/2,my=(y+hy)/2-Math.hypot(x-hx,y-hy)*.22;return`<path class="arc" d="M${hx.toFixed(1)},${hy.toFixed(1)}Q${mx.toFixed(1)},${my.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}"/>`}).join('');
document.getElementById('map').innerHTML=`<svg viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${(x1-x0).toFixed(1)} ${(y1-y0).toFixed(1)}" role="img" aria-label="Karte des Einsatzgebiets">${K.states.map(s=>`<path class="st${s.id===focus?' on':''}" d="${s.d}"/>`).join('')}${ctx()}${arcs}${(M.pins||[]).map(pinSvg).join('')}<g class="pin hq" transform="translate(${hx.toFixed(1)},${hy.toFixed(1)}) scale(${ks.toFixed(3)})"><circle class="ring" r="9"/><rect x="-3.4" y="-3.4" width="6.8" height="6.8" transform="rotate(45)"/><text x="6" y="-4">${esc(M.hq.label||M.hq.name)}</text></g></svg>
<svg class="inset" viewBox="0 0 580 784" aria-hidden="true">${K.states.map(s=>`<path class="st${s.id===focus?' on':''}" d="${s.d}"/>`).join('')}</svg>`;
const hit=i=>{document.querySelectorAll('.map .pin[data-pin],.place[data-pin]').forEach(e=>e.classList.toggle('hit',+e.dataset.pin===i))};
document.querySelectorAll('.place[data-pin]').forEach(b=>b.addEventListener('click',()=>hit(+b.dataset.pin)));
document.querySelectorAll('.map .pin[data-pin]').forEach(b=>b.addEventListener('mouseenter',()=>hit(+b.dataset.pin)));
document.getElementById('finder').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('fq').value.trim().toLowerCase();const res=document.getElementById('fres');if(!q){res.textContent='';return}
const all=[M.hq,...(M.pins||[])];const i=all.findIndex(p=>(p.name+' '+(p.plz||'')).toLowerCase().includes(q));
if(i===0){hit(-1);res.textContent=`Da sitzen wir. ${M.hq.name} ist unser Firmensitz.`}else if(i>0){hit(i-1);res.textContent=`Ja, dort waren wir schon im Einsatz: ${all[i].name}.`}else{hit(-1);res.textContent=M.noHit||'Rufen Sie kurz an, wir sagen Ihnen sofort, ob wir zu Ihnen kommen.'}})}

/* Karte von Sören ein-/ausblenden */
const fl=document.getElementById('float');let ok=false,inReq=false;const set=()=>fl.classList.toggle('show',ok&&!inReq);setTimeout(()=>{ok=true;set()},4000);
new IntersectionObserver(es=>{inReq=es[0].isIntersecting;set()},{threshold:.2}).observe(document.getElementById('anfrage'));
document.getElementById('fx').onclick=()=>fl.remove();
})();
