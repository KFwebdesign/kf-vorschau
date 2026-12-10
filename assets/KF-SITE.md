# Website-Vorschau: Gerüst kf-site

Jede Vorschau `<slug>/index.html` besteht nur aus dem `window.SITE`-Objekt. Darstellung, Formular, Galerie, Karte und Sörens Karte kommen aus `assets/kf-site.css` + `assets/kf-site.js`. Diese beiden Dateien nicht pro Lead ändern. Referenz: `schaefer-dach/index.html` (ohne eigene Fotos, mit Stockbildern).

Kopf der Seite (Version `?v=` beibehalten):
```html
<link href="https://fonts.googleapis.com/css2?family=…&display=swap" rel="stylesheet">   <!-- Schriften des Betriebs -->
<link rel="stylesheet" href="../assets/kf-site.css?v=…">
<script src="../assets/kf-stock.js?v=…"></script>
<script src="../assets/kf-map.js?v=…"></script>
<script>window.SITE={…}</script>
<script src="../assets/kf-site.js?v=…"></script>
```

## Bilder
- Eigene Fotos der Website: absolute URL (immer bevorzugen).
- Fehlen eigene Fotos (oder sind es nur Stockbilder): `"stock:<id>"` aus `assets/kf-stock.js` (Unsplash, frei). Dann `stockNote:true` setzen. Kontaktbogen: `/_stock-test/`.
- Galerie (`gallery`) NUR mit echten Projektfotos des Betriebs. Ohne echte Fotos `gallery` weglassen.
- Nie ein Stockfoto als Porträt des Inhabers oder als Referenz des Betriebs ausgeben.

## SITE-Felder
| Feld | Inhalt |
|---|---|
| `firma` | Firmenname |
| `theme` | `{brand, accent, onBrand, onAccent, dark, dark2, light, headFont, bodyFont, cut}`: Farben aus Logo/Website. `accent` = Hervorhebung (Hero-Zeile 2, Laufband, Haupt-Button), `brand` = Buttons/Akzente. `cut:false` schaltet die abgeschrägten Ecken ab. |
| `logo` | `{src, alt, style}` (Bild) und/oder `{text, sub}` |
| `contact` | `{tel, telHref, mobil, email, adresse, inhaber}` |
| `kf` | `{bar, float}`: Text der Agentur-Leiste ("Platz 13 bei Google · 0 von 3 KI-Empfehlungen") und Sörens Karte ("Hallo Herr …") |
| `nav` | optional `[[Label, Anker]]`, Anker: leistungen, ueber, referenzen, stimmen, gebiet, fragen |
| `hero` | `{img, kicker, h1:[Zeile1, Zeile2], text, cta}` |
| `stats` | 4–5 × `[HTML-Zahl, Text]`, Zahlen mit `<em>` hervorheben, z. B. `"seit <em>1994</em>"` |
| `ticker` | 6–10 Leistungs-Stichworte fürs Laufband |
| `leistungen` | `{kick, title:[a, hervorgehoben, Satzzeichen], text, items:[{t, d, img, tags?, form?}]}`, 5–6 Kacheln, die erste wird groß. `form` = Titel der passenden Formular-Kachel |
| `about` | `{kick, title, img, alt, caption?, badge:[Zahl, Text], text, text2?, points:[[Titel, Text, Icon]]}` Icons: shield clock star pin tool home leaf crane users award sun drop check |
| `steps` + `stepsTitle` | 3 × `{t, d, img}` |
| `gallery` | `{kick, title, text, items:[{img, cap, cat?, k?}]}`; `k`: "w" breit, "t" hoch; `cat` erzeugt Filter-Chips |
| `band` | `{t, d, tel:true}` oder `{t, d, btn}`: farbiges Hinweis-Band (z. B. Notdienst) |
| `reviews` | `{score, count, title?, items:[{n, w, t, s?, src?}]}`: nur echte Bewertungen, wörtlich, Kürzungen mit (…). Ab 4 als Laufband. |
| `map` | `{title, text, focus:"DE-SN", hq:{name, label, addr, lon, lat, img?}, pins:[{name, sub, lon, lat}], context?, placeholder}`: Pins nur für Orte, die auf der Website stehen (Referenzen, Standorte, Einsatzgebiet). |
| `faq` | 4–8 × `[Frage, Antwort]` nur mit Fakten |
| `form` | `{heroTitle, title:[a, b], text, checks, plz, items:[{t, img, match?}], building}`: 6 Formular-Kacheln mit Bild, die ersten 4 erscheinen auch im Hero |
| `stockNote` | `true`, wenn Stockbilder verwendet werden (Hinweis im Fuß) |

Texte kurz halten. Nichts erfinden: jeder Satz über den Betrieb stammt von seiner Website, seinem Google-Profil oder einem Tool-Ergebnis.
