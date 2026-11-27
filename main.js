// ===== KONSTANTE – PROVJERITI PRIJE OBJAVE =====
const PHONE = "+385994578077";
const HOURS = { hr: "Svaki dan 12:00–23:00", en: "Daily 12:00–23:00" }; // PROVJERITI sezonu i zimsko radno vrijeme
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Restoran%20Stara%20Riva&query_place_id=ChIJX0hRVzzRNBMRKSLOIGL-kLo";
const INSTAGRAM_URL = ""; // POPUNITI – ako je prazno, ikonica i gumb se ne prikazuju
const FACEBOOK_URL = ""; // POPUNITI
const INSTAGRAM_POSTS = []; // 6 slika s Instagrama kad ih pošalju, npr. { src: "img/ig_1.jpg", url: "https://www.instagram.com/p/..." }; dok je prazno, blok pokazuje 6 fotki iz galerije
const WEB3FORMS_KEY = "OVDE_KLJUC"; // Web3Forms access key

// DOPUNITI JELOVNIK I CIJENE KAD VLASNIK POŠALJE (svježa riba obično po kg).
// price: broj u eurima ili null (prikazuje "xx €" dok vlasnik ne pošalje cijene); tags: "kg" (riba po kg), "veg" (vegetarijansko), "pre" (preporuka); fish: sadrži ribu/plodove mora
const MENU = [
  { id: "prsut", cat: "hladna", hr: "Pršut i sir", en: "Prosciutto and cheese", dhr: "Dalmatinski pršut i sir.", den: "Dalmatian prosciutto and cheese.", price: null, tags: [], fish: false, img: "58" },
  { id: "carpaccio", cat: "hladna", hr: "Riblji carpaccio s maslinama", en: "Fish carpaccio with olives", dhr: "Tanko narezana sirova riba, maslinovo ulje, masline.", den: "Thinly sliced raw fish, olive oil, olives.", price: null, tags: [], fish: true, img: "38" },
  { id: "salata-hobotnica", cat: "hladna", hr: "Salata od hobotnice", en: "Octopus salad", dhr: "", den: "", price: null, tags: [], fish: true },
  { id: "bruschette", cat: "hladna", hr: "Bruschette", en: "Bruschetta", dhr: "", den: "", price: null, tags: [], fish: false, img: "37" },
  { id: "kapice", cat: "topla", hr: "Jakovske kapice", en: "Scallops", dhr: "", den: "", price: null, tags: [], fish: true, img: "03" },
  { id: "riblja-juha", cat: "juhe", hr: "Riblja juha", en: "Fish soup", dhr: "", den: "", price: null, tags: [], fish: true },
  { id: "dagnje", cat: "skoljke", hr: "Dagnje na buzaru", en: "Mussels buzara", dhr: "Kuhane u vinu, češnjaku i peršinu.", den: "Cooked in wine, garlic and parsley.", price: null, tags: [], fish: true, img: "18" },
  { id: "skampi", cat: "skoljke", hr: "Škampi na buzaru", en: "Scampi buzara", dhr: "", den: "", price: null, tags: [], fish: true, img: "25" },
  { id: "orada", cat: "riba", hr: "Orada sa žara s blitvom", en: "Grilled gilt-head bream with chard", dhr: "", den: "", price: null, tags: [], fish: true, img: "11" },
  { id: "plata", cat: "riba", hr: "Riblja plata za dvoje", en: "Fish platter for two", dhr: "", den: "", price: null, tags: [], fish: true, img: "19" },
  { id: "brudet", cat: "riba", hr: "Brudet", en: "Brodetto (fish stew)", dhr: "Dalmatinski riblji paprikaš.", den: "Dalmatian fish stew.", price: null, tags: [], fish: true, img: "35" },
  { id: "przene-lignje", cat: "lignje", hr: "Pržene lignje s pomfritom", en: "Fried squid with chips", dhr: "", den: "", price: null, tags: [], fish: true, img: "09" },
  { id: "lignje-zar", cat: "lignje", hr: "Lignje na žaru", en: "Grilled squid", dhr: "", den: "", price: null, tags: [], fish: true, img: "22" },
  { id: "hobotnica-zar", cat: "lignje", hr: "Hobotnica na žaru", en: "Grilled octopus", dhr: "", den: "", price: null, tags: [], fish: true, img: "28" },
  { id: "hobotnica-peka", cat: "peka", hr: "Hobotnica ispod peke", en: "Octopus under the bell", dhr: "Peče se polako pod željeznim poklopcem, s krumpirom. Naručuje se unaprijed.", den: "Slow-baked under an iron lid, with potatoes. Order in advance.", price: null, tags: ["pre"], fish: true, img: "42" },
  { id: "mix-grill", cat: "meso", hr: "Mix grill", en: "Mixed grill", dhr: "", den: "", price: null, tags: [], fish: false },
  { id: "cevapi", cat: "meso", hr: "Ćevapi", en: "Ćevapi", dhr: "", den: "", price: null, tags: [], fish: false, img: "47" },
  { id: "burger", cat: "meso", hr: "Burger", en: "Burger", dhr: "", den: "", price: null, tags: [], fish: false, img: "40" },
  { id: "pomfrit", cat: "prilozi", hr: "Pomfrit", en: "Chips", dhr: "", den: "", price: null, tags: ["veg"], fish: false },
  { id: "blitva", cat: "prilozi", hr: "Blitva s krumpirom", en: "Swiss chard with potatoes", dhr: "", den: "", price: null, tags: ["veg"], fish: false },
  { id: "caprese", cat: "salate", hr: "Caprese", en: "Caprese", dhr: "Rajčica, mozzarella, bosiljak.", den: "Tomato, mozzarella, basil.", price: null, tags: ["veg"], fish: false, img: "57" }
];
const CATS = [
  ["hladna", "Hladna predjela", "Cold starters"], ["topla", "Topla predjela", "Warm starters"], ["juhe", "Juhe", "Soups"],
  ["skoljke", "Školjke i rakovi", "Shellfish"], ["riba", "Riba", "Fish"], ["lignje", "Lignje i hobotnica", "Squid and octopus"],
  ["peka", "Peka", "Peka"], ["meso", "Meso", "Meat"], ["prilozi", "Prilozi", "Sides"], ["salate", "Salate", "Salads"],
  ["deserti", "Deserti", "Desserts"], ["pica", "Pića", "Drinks"]
];

const L = document.documentElement.lang === "en" ? "en" : "hr";
const R = L === "en" ? "../" : "";
const T = {
  hr: { ask: "cijena na upit", kg: "riba po kg", veg: "vegetarijansko", pre: "Preporuka", soon: "Pitajte konobara za današnju ponudu.", none: "Nema jela za odabrane uvjete.",
    req: "Ovo polje je obavezno.", phone: "Upišite ispravan broj telefona.", email: "Upišite ispravnu e-mail adresu.", date: "Odaberite današnji ili neki kasniji datum.", time: "Odaberite vrijeme.",
    sending: "Šaljem…", ok: "Hvala! Javit ćemo vam se da potvrdimo rezervaciju.", bad: "Slanje nije uspjelo. Nazovite nas na +385 99 457 8077.",
    demo: "Demo način: forma još nije povezana, pa rezervacija NIJE poslana. Za stol nas nazovite na +385 99 457 8077.", ig: "Instagram", igBtn: "Pratite nas na Instagramu", subj: "Rezervacija" },
  en: { ask: "price on request", kg: "fish by the kg", veg: "vegetarian", pre: "Recommended", soon: "Ask your waiter for today's selection.", none: "No dishes match these filters.",
    req: "This field is required.", phone: "Please enter a valid phone number.", email: "Please enter a valid email address.", date: "Choose today or a later date.", time: "Choose a time.",
    sending: "Sending…", ok: "Thank you! We will get back to you to confirm your booking.", bad: "Sending failed. Please call us on +385 99 457 8077.",
    demo: "Demo mode: the form is not connected yet, so your booking was NOT sent. To book a table, call us on +385 99 457 8077.", ig: "Instagram", igBtn: "Follow us on Instagram", subj: "Rezervacija" }
}[L];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v) => Math.min(1, Math.max(0, v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (id, alt) =>
  `<img src="${R}img/gm_${id}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" width="64" height="64">`;

// radno vrijeme i društvene mreže
$$("[data-hours]").forEach((el) => (el.textContent = HOURS[L]));
$$("[data-maps]").forEach((el) => (el.href = MAPS_URL));
[["instagram", INSTAGRAM_URL], ["facebook", FACEBOOK_URL]].forEach(([k, url]) =>
  $$(`[data-social="${k}"]`).forEach((el) => { if (url) { el.hidden = false; const a = el.matches("a") ? el : $("a", el); a.href = url; } }));
$$("[data-social-col]").forEach((el) => (el.hidden = !INSTAGRAM_URL && !FACEBOOK_URL));

// header preko fotke
const hdr = $(".hdr--over");
if (hdr) { const f = () => hdr.classList.toggle("is-solid", scrollY > 40); addEventListener("scroll", f, { passive: true }); f(); }

// mobilni meni
const mnav = $("#mnav");
$$("[data-menu-open]").forEach((b) => b.addEventListener("click", () => { mnav.showModal(); b.setAttribute("aria-expanded", "true"); }));
$$("[data-menu-close]").forEach((b) => b.addEventListener("click", () => mnav.close()));
mnav?.addEventListener("close", () => $$("[data-menu-open]").forEach((b) => b.setAttribute("aria-expanded", "false")));
matchMedia("(min-width:961px)").addEventListener("change", (e) => e.matches && mnav?.open && mnav.close());

// glavni moment: podizanje peke
const peka = $(".peka");
if (peka) {
  const still = matchMedia("(max-width:960px), (prefers-reduced-motion: reduce)");
  let raf = 0;
  const upd = () => {
    raf = 0;
    if (still.matches) { peka.classList.remove("peka--live"); peka.removeAttribute("style"); return; }
    peka.classList.add("peka--live");
    const r = peka.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - innerHeight));
    const lift = clamp(p / 0.55), e = 1 - Math.pow(1 - lift, 3);
    peka.style.setProperty("--e", e.toFixed(4));
    peka.style.setProperty("--s", (0.6 * Math.sin(Math.PI * lift)).toFixed(3));
    peka.style.setProperty("--t", clamp((p - 0.58) / 0.2).toFixed(3));
  };
  const req = () => raf || (raf = requestAnimationFrame(upd));
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  still.addEventListener("change", upd);
  upd();
}

// instagram blok
const ig = $("[data-ig]");
if (ig) {
  if (INSTAGRAM_POSTS.length) $(".ig", ig).innerHTML = INSTAGRAM_POSTS.slice(0, 6).map((p) =>
    `<a class="card" href="${esc(p.url || INSTAGRAM_URL)}" target="_blank" rel="noopener"><div class="ph">${`<img src="${esc(R + p.src)}" alt="" loading="lazy">`}</div><span class="sr">Instagram</span></a>`).join("");
  if (INSTAGRAM_URL) {
    $("h2", ig).textContent = T.ig;
    const a = $("[data-ig-link]", ig);
    a.className = "btn"; a.textContent = T.igBtn; a.href = INSTAGRAM_URL; a.target = "_blank"; a.rel = "noopener";
    if (!INSTAGRAM_POSTS.length) $$(".ig a", ig).forEach((x) => { x.href = INSTAGRAM_URL; x.target = "_blank"; x.rel = "noopener"; });
  }
}

// jelovnik
const menuEl = $("#menu");
if (menuEl) {
  const noFish = $("#nofish"), veg = $("#veg");
  const render = () => {
    const filtered = noFish.checked || veg.checked;
    const ok = (m) => (!noFish.checked || !m.fish) && (!veg.checked || m.tags.includes("veg"));
    let html = "", n = 0;
    CATS.forEach(([id, hr, en], i) => {
      const items = MENU.filter((m) => m.cat === id && ok(m));
      if (filtered && !items.length) return;
      n += items.length;
      html += `<section class="mcat grid" id="${id}" aria-labelledby="h-${id}"><div class="mcat__h"><span class="mcat__n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h2 id="h-${id}">${L === "en" ? en : hr}</h2></div><ul>`;
      html += items.length ? items.map((m) => {
        const name = m[L], d = L === "en" ? m.den : m.dhr;
        const tags = m.tags.map((t) => `<span class="tag${t === "pre" ? " tag--pre" : ""}">${T[t]}</span>`).join("");
        return `<li class="item">${m.img ? `<div class="ph">${pic(m.img, name)}</div>` : ""}<h3>${name}</h3>${m.price == null ? `<span class="pr">${L === "en" ? "xx EUR" : "xx eura"}</span>` : `<span class="pr">${m.price.toFixed(2).replace(".", L === "hr" ? "," : ".")} €</span>`}${d ? `<p class="d">${d}</p>` : ""}${tags ? `<div class="tags">${tags}</div>` : ""}</li>`;
      }).join("") : `<li class="empty">${T.soon}</li>`;
      html += "</ul></section>";
    });
    menuEl.innerHTML = filtered && !n ? `<p class="mnone">${T.none}</p>` : html;
    $$(".cats a").forEach((a) => (a.hidden = filtered && !$(a.hash)));
    spy();
  };
  const links = $$(".cats a");
  const spy = () => {
    let cur = null;
    links.forEach((a) => { const s = !a.hidden && $(a.hash); if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = a; });
    links.forEach((a) => a.classList.toggle("is-on", a === cur));
    if (cur) { const bar = cur.parentElement; const x = cur.offsetLeft - bar.clientWidth / 2 + cur.clientWidth / 2; bar.scrollTo({ left: x }); }
  };
  addEventListener("scroll", () => requestAnimationFrame(spy), { passive: true });
  [noFish, veg].forEach((el) => el.addEventListener("input", render));
  render();
}

// galerija + lightbox
const gal = $(".gal");
if (gal) {
  const items = $$("button", gal), lb = $("#lb"), lbImg = $("img", lb);
  let list = items, i = 0;
  $$(".flt button").forEach((b) => b.addEventListener("click", () => {
    $$(".flt button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    items.forEach((it) => (it.hidden = b.dataset.f !== "all" && it.dataset.cat !== b.dataset.f));
    list = items.filter((it) => !it.hidden);
  }));
  const show = (n) => {
    i = (n + list.length) % list.length;
    const it = list[i], id = it.dataset.id;
    lbImg.src = `${R}img/gm_${id}.webp`; lbImg.alt = $("img", it).alt;
  };
  items.forEach((it) => it.addEventListener("click", () => { show(list.indexOf(it)); lb.showModal(); }));
  $(".lb__p", lb).addEventListener("click", () => show(i - 1));
  $(".lb__n", lb).addEventListener("click", () => show(i + 1));
  $(".lb__x", lb).addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => e.target === lb && lb.close());
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
  let x0 = null;
  lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
}

// rezervacija
const form = $("#rez");
if (form) {
  const demo = WEB3FORMS_KEY === "OVDE_KLJUC";
  const pad = (n) => String(n).padStart(2, "0");
  const d = new Date(), today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  form.date.min = today;
  const pk = form.peka, pkBox = $("#peka-box");
  const syncPeka = () => (pkBox.hidden = !pk.checked);
  if (new URLSearchParams(location.search).get("peka") === "1") pk.checked = true;
  pk.addEventListener("change", syncPeka); syncPeka();
  $("#demo").hidden = !demo;
  const status = $("#status");
  const setErr = (name, msg) => {
    const err = $(`#err-${name}`), el = form.elements[name];
    err.textContent = msg || "";
    (el instanceof RadioNodeList ? [...el] : [el]).forEach((x) => (msg ? x.setAttribute("aria-invalid", "true") : x.removeAttribute("aria-invalid")));
    return !msg;
  };
  const check = () => {
    const v = (n) => form.elements[n].value.trim();
    const r = [
      setErr("name", v("name").length < 2 ? T.req : ""),
      setErr("phone", !v("phone") ? T.req : /^\+?[\d\s/().-]{6,20}$/.test(v("phone")) ? "" : T.phone),
      setErr("email", v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? T.email : ""),
      setErr("date", !v("date") ? T.req : v("date") < today ? T.date : ""),
      setErr("time", !v("time") ? T.time : ""),
      setErr("persons", !v("persons") ? T.req : "")
    ];
    return r.every(Boolean);
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "status"; status.textContent = "";
    if (!check()) { $("[aria-invalid='true']", form)?.focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const [y, m, dd] = data.date.split("-");
    const dateStr = `${dd}.${m}.${y}.`;
    if (demo) { status.className = "status bad"; status.textContent = T.demo; return; }
    const btn = $("button[type=submit]", form), label = btn.textContent;
    btn.disabled = true; btn.textContent = T.sending;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: `${T.subj} – Stara Riva – ${dateStr} ${data.time} – ${data.persons}`, from_name: "Stara Riva web", ...data, date: dateStr, peka: pk.checked ? "DA / YES" : "ne", jezik: L })
      });
      const json = await res.json();
      if (json.success === true) { status.className = "status ok"; status.textContent = T.ok; form.reset(); syncPeka(); }
      else throw new Error(json.message);
    } catch { status.className = "status bad"; status.textContent = T.bad; }
    btn.disabled = false; btn.textContent = label;
    status.focus();
  });
}
