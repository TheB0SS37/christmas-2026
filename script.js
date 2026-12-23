// Edit the choices here: [title, description]
const FINDS = [
  ["Something to wear", "Try on everything. I'll hold the coats."],
  ["Something that sparkles", "Small box, big smile."],
  ["Something for home", "A lovely old thing with a story."],
  ["A very good book", "Or three. I said I'd carry them."],
  ["Treats for Sunshine and Daisy", "All bags will be inspected when we get home."],
  ["Something hyrax-shaped", "Does it exist? We'll check every shop."]
];
const BREAKS = [
  ["Hot chocolate", "The thick kind, by a window."],
  ["A long lunch", "Bags get their own chair."],
  ["Cake", "One slice each. No sharing required."]
];

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function addTags(items, parent) {
  for (const [title, text] of items) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const body = document.createElement("span");
    const name = document.createElement("b");
    const desc = document.createElement("small");
    label.className = "tag";
    input.type = "checkbox";
    input.value = title;
    name.textContent = title;
    desc.textContent = text;
    body.append(name, desc);
    label.append(input, body);
    parent.append(label);
  }
}
addTags(FINDS, $("finds"));
addTags(BREAKS, $("breaks"));

const picks = () => [...document.querySelectorAll(".tag input:checked")].map(i => i.value);
function goTo(id) {
  $(id).scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  $(id).querySelector("h2").focus({ preventScroll: true });
}
function drawPass() {
  const chosen = picks();
  $("list").replaceChildren(...(chosen.length ? chosen : ["Whatever catches her eye"]).map(text => {
    const li = document.createElement("li");
    li.textContent = text;
    for (const place of Route.placesFor(text)) {
      const where = document.createElement("small");
      where.textContent = `${place.name}, ${place.address}`;
      li.append(where);
    }
    return li;
  }));
  Route.draw(chosen);
}

$("box").addEventListener("click", () => {
  if (!$("note").hidden) return goTo("note");
  if ($("gift").classList.contains("open")) return;
  $("gift").classList.add("open");
  flyBird();
  setTimeout(() => {
    $("note").hidden = $("choose").hidden = false;
    $("box").setAttribute("aria-expanded", "true");
    $("boxText").textContent = "Read your note";
    goTo("note");
  }, calm ? 0 : 3100);
});

// Untying the ribbon startles Sunshine: he flutters up and out in a loose oval, then settles on the card.
// Distances are in box widths. He ends where .open #bird puts him.
function flightFrames() {
  const count = 48, land = [-.186, -.194], ease = t => t * t * (3 - 2 * t);
  const between = (t, a, b) => ease(Math.max(0, Math.min(1, (t - a) / (b - a))));
  // A little chance, so no two flights are quite the same.
  const size = .93 + Math.random() * .14, sway = Math.random() * 6, flutter = Math.random() * 6;
  return Array.from({ length: count + 1 }, (_, n) => {
    const t = n / count, gone = (t + ease(t)) / 2, turn = gone * 2 * Math.PI;
    const reach = (1 - Math.cos(turn)) * size, side = Math.sin(turn) * (1 - gone), loose = Math.sin(t * Math.PI);
    const x = land[0] * gone + .13 * reach + .08 * side + .014 * loose * Math.sin(t * 9 + sway);
    const y = land[1] * gone - .21 * reach + .03 * side + .012 * loose * Math.sin(t * 30 + flutter);
    // 1 faces left, as he's drawn. He turns away as he leaves and back around at the top.
    const face = 1 - 2 * between(t, 0, .12) + 2 * between(t, .42, .56);
    return { transform: `translate(calc(var(--w) * ${x.toFixed(4)}), calc(var(--w) * ${y.toFixed(4)})) rotate(${(7 * Math.sin(turn)).toFixed(1)}deg) scaleX(${face.toFixed(2)})` };
  });
}
const wings = "assets/drawings/sunshine.svg?fly#fly";
if (!calm) new Image().src = wings;
function flyBird() {
  const bird = $("bird"), img = bird.querySelector("img"), usual = img.getAttribute("src");
  if (calm) return void (bird.disabled = false);
  const wait = 550;
  const flight = bird.animate(flightFrames(), { duration: 1600, delay: wait, fill: "backwards" });
  setTimeout(() => { img.src = wings; }, wait);
  // He can be tapped once he has landed.
  flight.onfinish = () => {
    img.src = usual;
    bird.disabled = false;
  };
}

document.querySelector("form").addEventListener("change", drawPass);
// Start fresh if the browser brings back a kept copy of the page (Back button).
addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
// Stamp the pass when she can see it, each time she makes one.
const inView = new IntersectionObserver(([seen]) => {
  if (!seen.isIntersecting) return;
  inView.disconnect();
  document.querySelector(".pass").classList.add("stamped");
}, { threshold: .9 });
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  drawPass();
  Route.first();
  $("pass").hidden = false;
  document.querySelector(".pass").classList.remove("stamped");
  inView.observe($("stamp"));
  goTo("pass");
});

$("send").addEventListener("click", async () => {
  const chosen = picks();
  const text = "I'm claiming my Beacon Street shopping spree! On my list: " +
    (chosen.length ? chosen.map(text => `${text} (${Route.placesFor(text).map(place => place.name).join(", ")})`).join(", ") : "whatever catches my eye") + ". How about this day: ";
  if (navigator.share) {
    try { await navigator.share({ text }); return; }
    catch (err) { if (err.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(text);
    $("status").textContent = "Copied. Paste it into a message to me.";
  } catch {
    $("status").textContent = text;
  }
});
$("stopNext").addEventListener("click", Route.next);
$("stopBack").addEventListener("click", () => {
  Route.back();
  // The button hides at the start, so hand keyboard focus on.
  if ($("stopBack").hidden) $("stopNext").focus({ preventScroll: true });
});
$("stopSwap").addEventListener("click", () => { Route.swap(); drawPass(); });
$("stopSkip").addEventListener("click", () => { Route.skip(); drawPass(); $("stopNext").focus({ preventScroll: true }); });
Route.onTurn(drawPass);

// What each pet says when tapped, in turn.
const SAYS = {
  daisy: ["Treat?", "Treat!", "TREAT!!"],
  sunshine: ["Привет!", "♪ ♫", "Fweet!", "Pretty bird!"],
  figaro: ["Hmph.", "No.", "Still no."]
};
for (const pet of document.querySelectorAll(".pet[data-pet]")) {
  const name = pet.dataset.pet, img = pet.querySelector("img"), say = pet.querySelector(".say");
  const usual = img.getAttribute("src");
  let taps = 0, rest;
  pet.addEventListener("click", () => {
    clearTimeout(rest);
    say.textContent = SAYS[name][taps++ % SAYS[name].length];
    pet.classList.add("happy");
    // The "?happy" keeps this copy's animation separate from the other drawings of the same pet.
    img.src = `${usual}?happy#happy`;
    rest = setTimeout(() => {
      pet.classList.remove("happy");
      say.textContent = "";
      img.src = usual;
    }, 1800);
  });
}

// The dachsund is petted by dragging across him. A plain click or tap is a quick pat.
{
  const dog = $("doxie"), img = dog.querySelector("img");
  const usual = img.getAttribute("src");
  let hand = null, stroked = 0, hearted = -40, dragged = false, rest;

  function heart(x, y) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.style.left = `${x}px`;
    h.style.top = `${y}px`;
    dog.append(h);
    setTimeout(() => h.remove(), 1000);
  }
  function pet(amount, x, y, lean = 0) {
    stroked += amount;
    if (!dog.classList.contains("happy")) {
      dog.classList.add("happy");
      img.src = `${usual}?happy#happy`;
    }
    for (; stroked - hearted >= 70; hearted += 70) heart(x, y);
    dog.style.setProperty("--lean", `${Math.max(-4, Math.min(4, lean))}deg`);
    settle();
  }
  // He calms down shortly after the last stroke, but not while a hand is still on him.
  function settle() {
    clearTimeout(rest);
    rest = setTimeout(() => {
      if (hand) return;
      dog.classList.remove("happy");
      img.src = usual;
      stroked = 0;
      hearted = -40;
    }, 1400);
  }
  const spot = e => {
    const box = dog.getBoundingClientRect();
    // Keyboard presses have no pointer position, so pat the middle of his back.
    return e.clientX || e.clientY ? [e.clientX - box.left, e.clientY - box.top] : [box.width * .55, box.height * .5];
  };

  dog.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    hand = { id: e.pointerId, x: e.clientX, y: e.clientY };
    dragged = false;
    dog.setPointerCapture(e.pointerId);
    dog.classList.add("petting");
  });
  dog.addEventListener("pointermove", e => {
    if (hand?.id !== e.pointerId) return;
    const dx = e.clientX - hand.x, moved = Math.hypot(dx, e.clientY - hand.y);
    if (moved < 4) return;
    hand.x = e.clientX;
    hand.y = e.clientY;
    dragged = true;
    pet(moved, ...spot(e), dx / 3);
  });
  const letGo = e => {
    if (hand?.id !== e.pointerId) return;
    hand = null;
    dog.classList.remove("petting");
    dog.style.setProperty("--lean", "0deg");
    settle();
  };
  dog.addEventListener("pointerup", letGo);
  dog.addEventListener("pointercancel", letGo);
  dog.addEventListener("click", e => {
    // Letting go after a stroke also counts as a click, so skip that one. Keyboard presses have detail 0.
    if (dragged && e.detail) return;
    pet(70, ...spot(e));
  });
}

let hush;
$("hyrax").addEventListener("click", () => {
  clearTimeout(hush);
  $("yell").textContent = "AWAWA!";
  $("hyrax").classList.add("loud");
  hush = setTimeout(() => {
    $("hyrax").classList.remove("loud");
    $("yell").textContent = "";
  }, 1500);
});
$("print").addEventListener("click", () => print());
