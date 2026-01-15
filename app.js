/**
 * Config de bază: lista de timbre (ID, titlu, cale imagine).
 * Înlocuiește titlurile și imaginile cu cele reale din colecția ta.
 * IMPORTANT: ID-urile trebuie să fie unice și să corespundă cheilor din collection.json.
 */
const STAMPS_2007 = [
  { id: "vat2007-01", title: "Vatican 2007 #01", img: "images/vatican-2007-01.jpg" },
  { id: "vat2007-02", title: "Vatican 2007 #02", img: "images/vatican-2007-02.jpg" },
  { id: "vat2007-03", title: "Vatican 2007 #03", img: "images/vatican-2007-03.jpg" },
  { id: "vat2007-04", title: "Vatican 2007 #04", img: "images/vatican-2007-04.jpg" },
  { id: "vat2007-05", title: "Vatican 2007 #05", img: "images/vatican-2007-05.jpg" },
  { id: "vat2007-06", title: "Vatican 2007 #06", img: "images/vatican-2007-06.jpg" },
  { id: "vat2007-07", title: "Vatican 2007 #07", img: "images/vatican-2007-07.jpg" },
  { id: "vat2007-08", title: "Vatican 2007 #08", img: "images/vatican-2007-08.jpg" },
  { id: "vat2007-09", title: "Vatican 2007 #09", img: "images/vatican-2007-09.jpg" },
  { id: "vat2007-10", title: "Vatican 2007 #10", img: "images/vatican-2007-10.jpg" },
  { id: "vat2007-11", title: "Vatican 2007 #11", img: "images/vatican-2007-11.jpg" },
  { id: "vat2007-12", title: "Vatican 2007 #12", img: "images/vatican-2007-12.jpg" }
];

/**
 * Creează cardul pentru un timbru.
 * - Implicit este „missing” (alb-negru).
 * - După ce încărcăm collection.json, actualizăm starea la „owned” dacă e cazul.
 */
function createStampCard(stamp, state) {
  const { id, title, img } = stamp;
  const card = document.createElement("article");
  card.className = "stamp-card missing";           // default: lipsă
  card.setAttribute("data-id", id);

  // media
  const media = document.createElement("div");
  media.className = "stamp-media";

  const image = document.createElement("img");
  image.src = img;
  image.alt = title;
  image.loading = "lazy";                           // lazy-load

  // badge status (hover)
  const badge = document.createElement("div");
  badge.className = "status-badge";
  badge.textContent = "Lipsă";

  media.appendChild(image);
  media.appendChild(badge);

  // caption
  const info = document.createElement("div");
  info.className = "stamp-info";

  const caption = document.createElement("div");
  caption.className = "stamp-caption";

  const dot = document.createElement("span");
  dot.className = "status-dot";

  const h3 = document.createElement("h3");
  h3.className = "stamp-title";
  h3.textContent = title;

  caption.appendChild(dot);
  caption.appendChild(h3);
  info.appendChild(caption);

  // link invizibil pentru accesibilitate (focus/tap)
  const focusLink = document.createElement("a");
  focusLink.href = "#";
  focusLink.setAttribute("aria-label", `${title} – detalii stare`);
  focusLink.addEventListener("click", (e) => e.preventDefault());

  card.appendChild(media);
  card.appendChild(info);
  card.appendChild(focusLink);

  // dacă avem deja state (dacă am încărcat collection.json înainte de a desena),
  // aplicăm instant
  if (state) {
    applyStateToCard(card, state);
  }

  return card;
}

/**
 * Aplică starea din collection.json pe card:
 * - inCollection: true => card.owned, imagine color
 * - types: array (ex: ["MNH","CTO","Used"]) => badge cu combinația
 */
function applyStateToCard(card, state) {
  const badge = card.querySelector(".status-badge");
  // Reset clase
  card.classList.remove("owned", "missing");

  if (state?.inCollection) {
    card.classList.add("owned");
    const types = Array.isArray(state.types) ? state.types : [];
    if (types.length > 0) {
      badge.textContent = types.join(" + ");
    } else {
      badge.textContent = "În colecție";
    }
  } else {
    card.classList.add("missing");
    badge.textContent = "Lipsă";
  }
}

/**
 * Încarcă collection.json și actualizează toate cardurile.
 */
async function loadCollectionAndApply() {
  try {
    const res = await fetch("collection.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const collection = await res.json();

    // iterăm cardurile randate și aplicăm starea după ID
    document.querySelectorAll(".stamp-card").forEach(card => {
      const id = card.getAttribute("data-id");
      const state = collection[id];
      applyStateToCard(card, state);
    });
  } catch (err) {
    console.error("Eroare la încărcarea collection.json:", err);
    // opțional, poți afișa un mesaj în UI
    const grid = document.getElementById('stampsGrid');
    const warn = document.createElement('p');
    warn.style.color = '#ffbca4';
    warn.textContent = 'Nu am putut încărca collection.json. Verifică faptul că servești pagina printr-un server local (nu deschide doar fișierul .html).';
    grid.parentNode.insertBefore(warn, grid);
  }
}

/**
 * Init – randăm grila apoi aducem starea colecției.
 */
function init() {
  const grid = document.getElementById("stampsGrid");
  // desenează întâi toate cardurile (stare default: missing)
  STAMPS_2007.forEach(stamp => {
    const card = createStampCard(stamp, null);
    grid.appendChild(card);
  });
  // apoi aplică state din JSON
  loadCollectionAndApply();
}

document.addEventListener("DOMContentLoaded", init);
