const W = WEDDING, $ = s => document.querySelector(s);
const src = (id, small) => `images/${id}${small ? "-s" : ""}.jpg`;
const text = { mono: `${W.groom.first[0]}&${W.bride.first[0]}`, names: `${W.groom.first} & ${W.bride.first}`, date: W.date, groom: W.groom.first, bride: W.bride.first, compliments: W.compliments };
document.querySelectorAll("[data-t]").forEach(e => e.textContent = text[e.dataset.t]);
$("#home").style.setProperty("--photo", `url("${src(W.heroPhoto, true)}")`);
$("#people").innerHTML = [W.groom, W.bride].map(p =>
  `<div><h3 class="script">${p.name}</h3><p>${p.lines.join("<br>")}</p></div>`).join(`<span class="script">&amp;</span>`);
$("#events").innerHTML = W.events.map(e =>
  `<article><h3>${e.title}</h3>${e.time ? `<p class="time">${e.time}</p>` : ""}<p class="venue">${e.venue}</p><p>${e.place}</p><a class="btn" href="${e.map}" target="_blank" rel="noopener" aria-label="Location of ${e.venue} on Google Maps">Location</a></article>`).join("");

// Live countdown, hidden once the ceremony starts
const units = [["days", 86400], ["hours", 3600], ["minutes", 60], ["seconds", 1]];
$("#count").innerHTML = units.map(([label]) => `<span><b></b>${label}</span>`).join("");
const digits = document.querySelectorAll("#count b");
const tick = () => {
  let s = Math.floor((new Date(W.startsAt) - Date.now()) / 1000);
  if (s <= 0) { $("#count").hidden = true; return; }
  units.forEach(([, size], i) => { digits[i].textContent = Math.floor(s / size); s %= size; });
};
tick(); setInterval(tick, 1000);
$("#grid").innerHTML = W.gallery.map((id, i) =>
  `<button data-i="${i}" aria-label="View photo ${i + 1}"><img src="${src(id, true)}" alt="Couple photo ${i + 1}" loading="lazy" decoding="async" width="720" height="1080"></button>`).join("");

// Enlarge a few tiles so the 2- and 4-column grids always end in a full row
const n = W.gallery.length;
const large = [[0, 1, 2, 3], [0], [0, n - 3], [0, 1, 2]][n % 4];
large.forEach(i => $("#grid").children[i]?.classList.add("big"));

// Lightbox: buttons, arrow keys and swipe
const box = $("#box"), big = box.querySelector("img");
let at = 0, x = null;
const show = i => { at = (i + W.gallery.length) % W.gallery.length; big.src = src(W.gallery[at]); big.alt = `Couple photo ${at + 1}`; };
$("#grid").onclick = e => { const b = e.target.closest("button"); if (b) { show(+b.dataset.i); box.showModal(); } };
box.onclick = e => {
  if (e.target.matches(".prev")) show(at - 1);
  else if (e.target.matches(".next")) show(at + 1);
  else if (e.target !== big) box.close();
};
box.onkeydown = e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); };
big.ontouchstart = e => x = e.touches[0].clientX;
big.ontouchend = e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); };

// Mobile menu: close on link tap, outside tap or Escape
const menu = $("#menu");
const setMenu = on => menu.setAttribute("aria-expanded", on);
document.addEventListener("click", e => setMenu(!!e.target.closest("#menu") && menu.getAttribute("aria-expanded") === "false"));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

// Background music: starts only on a tap, loops, and is muted rather than restarted
const song = $("#song"), music = $("#music");
let wanted = false; // true once the visitor has started it
const paint = () => {
  const on = !song.paused && !song.muted;
  music.classList.toggle("playing", on);
  music.setAttribute("aria-pressed", on);
  music.setAttribute("aria-label", on ? "Mute music" : "Play music");
};
const play = () => {
  wanted = true; song.muted = false;
  if (!song.getAttribute("src")) song.src = W.music;
  song.play().catch(paint); // blocked or failed: the button stays in its muted state
};
music.onclick = () => { if (song.paused) play(); else { song.muted = !song.muted; paint(); } };
["playing", "pause", "volumechange", "error"].forEach(t => song.addEventListener(t, paint));
// Stop when the visitor leaves the tab or locks the phone, carry on when they return
document.addEventListener("visibilitychange", () => {
  if (document.hidden) song.pause(); else if (wanted) song.play().catch(paint);
});

// Highlight the section being read
const links = [...document.querySelectorAll("#links a")];
const spy = () => {
  const line = innerHeight * .4, end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const now = end ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= line).pop();
  links.forEach(a => a === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
};
addEventListener("scroll", spy, { passive: true }); spy();

// Intro, then gentle reveals
const open = () => { $("#intro").classList.add("gone"); document.body.classList.add("ready"); };
$("#intro").onclick = open;
setTimeout(open, 4200);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(n => { if (n.isIntersecting) { n.target.classList.add("in"); io.unobserve(n.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("#people, h2, .day, #events article, #grid button, footer .script").forEach(el => { el.classList.add("reveal"); io.observe(el); });
}
