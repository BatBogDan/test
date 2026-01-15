# Vatican 2007 – Pagină HTML statică (responsive)

Acest pachet conține o pagină statică care afișează timbrele din **Vatican 2007**. Fiecare timbru are două stări (alb‑negru sau color) în funcție de valori din `collection.json`. Dacă e în colecție, la hover/focus apare un badge cu **MNH / CTO / Used** (sau combinații).

## Structură
```
vatican-2007/
├─ index.html
├─ styles.css
├─ app.js
├─ collection.json
└─ images/
   ├─ vatican-2007-01.jpg ... vatican-2007-12.jpg (placeholder)
```

## Cum rulezi local

Pentru a încărca `collection.json` via `fetch`, **nu** deschide direct `index.html` din sistemul de fișiere. Rulează un server local în folderul `vatican-2007`:

### Variante rapide
- **Python 3**:
  ```bash
  python -m http.server 5500
  ```
  Accesează: http://localhost:5500

- **Node (serve)**:
  ```bash
  npx serve .
  ```

- **VS Code**: extensia *Live Server*.

- **GitHub Pages**: publică acest folder ca site static.

## Cum înlocuiești imaginile cu cele reale
1. Pune imaginile reale în folderul `images/` și actualizează numele în `app.js`.
2. Asigură-te că ID-urile din `STAMPS_2007` corespund cheilor din `collection.json`.
3. Editează `collection.json` pentru a marca `inCollection` și `types` (ex.: `MNH`, `CTO`, `Used`).

## Reguli pentru `collection.json`
- `inCollection: true` → imagine color + badge cu `types` (ex: `MNH + CTO`).
- `inCollection: false` → imagine alb‑negru + badge „Lipsă”.
- `types` poate conține oricare dintre: `MNH`, `CTO`, `Used` (și combinații).

---

**Notă:** Imaginile incluse sunt *placeholder* generate automat — te ajută să vezi layout-ul până le înlocuiești cu fotografiile reale.
