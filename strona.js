"use strict";
const one = (s) => document.querySelector(s);
const menu = one("#menu"),
  nav = one("nav");
menu.hidden = false;
function expand(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => expand(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) expand(false);
});
document.addEventListener("focusin", (e) => {
  if (!menu.contains(e.target) && !nav.contains(e.target)) expand(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    expand(false);
    menu.focus();
  }
});
const links = Array.from(document.querySelectorAll("nav a,.contact"));
const sections = links.map((a) => one(a.hash));
function markSection() {
  const current =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      ? links.length - 1
      : sections.reduce(
          (result, s, i) =>
            s.getBoundingClientRect().top <= Math.max(95, innerHeight * 0.28)
              ? i
              : result,
          0,
        );
  links.forEach((a, i) => {
    if (current === i) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", markSection, { passive: true });
addEventListener("resize", markSection);
markSection();
const motion = matchMedia("(prefers-reduced-motion: reduce)");

function flagIntro() {
  const layer = one("#intro"),
    canvas = one("canvas"),
    ctx = canvas.getContext("2d");
  if (!ctx) return;
  const skip = layer.querySelector("button");
  const parts = document.querySelectorAll("header,main,footer,.skip");
  let frame,
    timer,
    last = -100,
    done = false;
  function finish(event) {
    if (done) return;
    done = true;
    const focused = document.activeElement === skip;
    layer.hidden = true;
    parts.forEach((p) => (p.inert = false));
    if (focused && event?.type === "click")
      one(".brand").focus({ preventScroll: true });
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    removeEventListener("keydown", key);
    removeEventListener("wheel", finish);
    removeEventListener("touchmove", finish);
    motion.removeEventListener("change", finish);
  }
  function key(e) {
    if (e.key === "Escape") finish();
  }
  skip.onclick = finish;
  addEventListener("keydown", key);
  addEventListener("wheel", finish, { passive: true });
  addEventListener("touchmove", finish, { passive: true });
  motion.addEventListener("change", finish);
  timer = setTimeout(finish, 3400);
  layer.hidden = false;
  parts.forEach((p) => (p.inert = true));
  skip.focus({ preventScroll: true });
  const start = performance.now();
  const stars = Array.from({ length: innerWidth < 700 ? 230 : 460 }, () => {
    const a = Math.random() * Math.PI * 2;
    return [Math.cos(a), Math.sin(a), Math.random(), Math.random()];
  });
  const clamp = (x) => Math.max(0, Math.min(x, 1));
  const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  function draw(now) {
    if (done) return;
    frame = requestAnimationFrame(draw);
    if (now - last < (innerWidth < 700 ? 26 : 15)) return;
    last = now;
    const t = (now - start) / 1000,
      w = innerWidth,
      h = innerHeight,
      r = Math.min(devicePixelRatio, 1.4, 1640 / w);
    if (
      canvas.width !== Math.round(w * r) ||
      canvas.height !== Math.round(h * r)
    ) {
      canvas.width = Math.round(w * r);
      canvas.height = Math.round(h * r);
      ctx.setTransform(r, 0, 0, r, 0, 0);
    }
    ctx.clearRect(0, 0, w, h);
    const kick = smooth(t / 1.26),
      close = smooth((t - 2.16) / 0.68);
    if (t > 2.88 && !hero.classList.contains("arrive"))
      hero.classList.add("arrive");
    ctx.save();
    ctx.translate(w * 0.5, h * 0.46);
    const d = Math.hypot(w, h);
    for (const [dx, dy, b, c] of stars) {
      let z = (b + kick * 1.6 + t * 0.068 + close) % 1;
      let radius = (0.06 + 0.6 * z * z) * d,
        tail =
          radius * (0.002 + 0.27 * Math.sin(kick * Math.PI) + 0.32 * close);
      ctx.strokeStyle = c > 0.77 ? "#ff4669" : "#e2f3ff";
      ctx.globalAlpha = z * c * 0.91;
      ctx.lineWidth = 0.6 + 1.6 * z * c;
      ctx.beginPath();
      ctx.moveTo(dx * radius, dy * radius);
      ctx.lineTo(dx * (radius + tail), dy * (radius + tail));
      ctx.stroke();
    }
    ctx.restore();
    // Animate the edges and folds of a continuous silk ribbon.
    const wind = t * 2.7;
    const y = (u, v) =>
      h *
      (0.735 +
        0.043 * Math.sin(6 * u - wind) +
        0.073 * Math.cos(4 * u + wind * 0.55) -
        0.1 * (u - 0.5) +
        (v - 0.5) * (0.155 + 0.072 * Math.sin(7 * u + wind + v * 0.54)) +
        0.021 * Math.cos(u * 11 + wind + v * 1.2) +
        0.65 * (1 - smooth(t / 0.77)) -
        close * 0.22 +
        (v - 0.5) * close * 1.54);
    const grad = (red) => {
      let g = ctx.createLinearGradient(0, 0, w, 0);
      for (let i = 0; i <= 80; i++) {
        let u = i / 80,
          L =
            0.79 +
            0.145 * Math.sin(9 * u + wind) +
            0.1 * Math.cos(16 * u + wind * 1.27) +
            0.05 * Math.cos(27 * u + wind * 1.68);
        g.addColorStop(
          u,
          "rgb(" +
            (red
              ? [250 * L, 12 + 23 * L ** 6, 49 * L + 19]
              : [255 * L, 256 * L, 238 * L + 26]
            ).join(",") +
            ")",
        );
      }
      return g;
    };
    function sheet(a, b, fill) {
      ctx.beginPath();
      for (let i = 0; i <= 110; i++) ctx.lineTo((w * i) / 110, y(i / 110, a));
      for (let i = 110; i >= 0; i--) ctx.lineTo((w * i) / 110, y(i / 110, b));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    sheet(0, 1, grad(true));
    sheet(0, 0.5, grad(false));
    sheet(0, 0.012, "#ffffffaa");
    sheet(0.975, 1, "#83002055");
    let x = (t - 0.45) / 1.93;
    if (x > 0 && x < 1) {
      ctx.save();
      ctx.translate(w * x, y(x, 0));
      ctx.scale(1, 0.26);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.22);
      glow.addColorStop(0, "#fff");
      glow.addColorStop(0.12, "#abe3ff90");
      glow.addColorStop(1, "#529dff00");
      ctx.fillStyle = glow;
      ctx.fillRect(-w, -h * 2, 2 * w, h * 4);
      ctx.restore();
    }
  }
  frame = requestAnimationFrame(draw);
}
function reading() {
  const height = document.documentElement.scrollHeight - innerHeight;
  one(".progress").style.setProperty(
    "--read",
    height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0,
  );
}
addEventListener("scroll", reading, { passive: true });
addEventListener("resize", reading);
document.addEventListener("toggle", reading, true);
reading();
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          reveal.unobserve(entry.target);
          if (!motion.matches && entry.target.animate)
            entry.target.animate(
              [
                { transform: "translateY(17px)", opacity: 0.64 },
                { transform: "none", opacity: 1 },
              ],
              { duration: 540, easing: "ease-out" },
            );
        }
    },
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(
      ".bio figure,.bio dl,#miasto .split,#media .row,#kontakt .split",
    )
    .forEach((el) => reveal.observe(el));
}
const hero = one(".hero");
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  hero.addEventListener("pointermove", (ev) => {
    if (!motion.matches)
      hero.style.setProperty(
        "--drift",
        (ev.clientX / innerWidth - 0.5) * 24 + "px",
      );
  });
  hero.addEventListener("pointerleave", () =>
    hero.style.removeProperty("--drift"),
  );
}
const share = one("#share"),
  info = one("#status");
if (
  /^https?:$/.test(location.protocol) &&
  (navigator.share || navigator.clipboard)
) {
  share.hidden = false;
  share.onclick = async () => {
    const url = location.origin + location.pathname;
    info.textContent = "";
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      info.textContent = "Skopiowano link do strony.";
    } catch (err) {
      if (err.name !== "AbortError") window.prompt("Skopiuj adres strony", url);
    }
  };
}
if (!motion.matches && !location.hash && scrollY < 2) flagIntro();

const cards = [...document.querySelectorAll(".list details")];
const ids = ["mlodzi", "stadion", "obietnice", "transport", "festiwal-choinek"];
const controls = one(".controls");
let current = 0;
function activate(i, focus = false, update = true) {
  current = (i + cards.length) % cards.length;
  const card = cards[current];
  cards.forEach((c, j) => (c.open = j === current));
  controls.querySelector("span").textContent =
    "Temat " + (current + 1) + " z " + cards.length;
  if (update && location.hash !== "#" + card.id)
    history.replaceState(null, "", "#" + card.id);
  if (focus) card.querySelector("summary").focus({ preventScroll: true });
  if (!motion.matches && card.animate)
    card.animate(
      [
        {
          transform: "perspective(850px) rotateX(-7deg) translateY(9px)",
          opacity: 0.75,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 380, easing: "ease-out" },
    );
}
cards.forEach((card, i) => {
  card.id = ids[i];
  const label = card.querySelector("summary");
  label.addEventListener("click", (e) => {
    if (!card.open) {
      e.preventDefault();
      activate(i);
    } else {
      controls.querySelector("span").textContent = "Wybierz temat";
      history.replaceState(null, "", "#miasto");
    }
  });
});
controls.hidden = false;
controls.querySelector("button").onclick = () => activate(current - 1);
controls.querySelector("button:last-child").onclick = () =>
  activate(current + 1);
one(".topics").addEventListener("keydown", (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    activate(current + (e.key === "ArrowRight" ? 1 : -1), true);
  }
});
let touch;
one(".topics").addEventListener(
  "touchstart",
  (e) => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  },
  { passive: true },
);
one(".topics").addEventListener(
  "touchend",
  (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX,
      dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy))
      activate(current + (dx < 0 ? 1 : -1));
    touch = null;
  },
  { passive: true },
);
function showLinked() {
  const i = ids.indexOf(location.hash.slice(1));
  if (i >= 0) {
    activate(i, false, false);
    requestAnimationFrame(() =>
      one(".topics").scrollIntoView({ block: "start", behavior: "instant" }),
    );
  }
}
controls.querySelector("span").textContent = "Temat 1 z " + cards.length;
showLinked();
addEventListener("hashchange", showLinked);

// Uwzględnij zawijanie nazwy przy powiększeniu czcionki.
if ("ResizeObserver" in window) {
  const bar = one("header");
  new ResizeObserver(() => {
    const height = Math.ceil(bar.getBoundingClientRect().height) + "px";
    document.documentElement.style.scrollPaddingTop = height;
    nav.style.maxHeight = "calc(100dvh - " + height + " - 2px)";
  }).observe(bar);
}

// Bez obsługi okien dialogowych pozostaje natywne rozwijanie informacji w stopce.
const credits=one('#credits'), materials=one('#materials');
if(typeof materials.showModal==='function'){
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='materials-link';
  trigger.textContent=credits.querySelector('summary').textContent;
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls', materials.id);
  materials.append(one('#credit-copy'));
  credits.replaceWith(trigger);
  trigger.onclick=()=>materials.showModal();
  materials.querySelector('button').onclick=()=>materials.close();
  materials.addEventListener('click',event=>{
    if(event.target!==materials)return;
    const rect=materials.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)materials.close();
  });
}

const chapters = Array.from(document.querySelectorAll(".story details"));
const expandAll = one("#expand-all");
function updateChapters(){
  expandAll.textContent = chapters.every(part => part.open) ? "Zwiń wszystkie" : "Rozwiń wszystkie";
}
expandAll.hidden = false;
expandAll.onclick = () => {
  const open = !chapters.every(part => part.open);
  chapters.forEach(part => part.open = open);
  updateChapters();
};
chapters.forEach(part => part.addEventListener("toggle", updateChapters));
updateChapters();
