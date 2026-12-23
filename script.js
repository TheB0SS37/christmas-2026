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
    // Tapping the open box goes back to the note. Its label is only for screen readers.
    $("box").setAttribute("aria-label", "Read your note");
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
const react = new Map();
for (const pet of document.querySelectorAll(".pet[data-pet]")) {
  const name = pet.dataset.pet, img = pet.querySelector("img"), say = pet.querySelector(".say");
  const usual = img.getAttribute("src");
  let taps = 0, rest;
  // Say something and strike a pose from the drawing for a while.
  react.set(pet, (words, pose = "happy", time = 1800) => {
    clearTimeout(rest);
    say.textContent = words;
    pet.classList.add("happy");
    pet.dataset.pose = pose;
    // The "?happy" keeps this copy's animation separate from the other drawings of the same pet.
    const posed = `${usual}?${pose}#${pose}`;
    if (img.getAttribute("src") !== posed) img.src = posed;
    rest = setTimeout(() => {
      pet.classList.remove("happy");
      delete pet.dataset.pose;
      say.textContent = "";
      img.src = usual;
    }, time);
  });
  pet.addEventListener("click", () => react.get(pet)(SAYS[name][taps++ % SAYS[name].length]));
}

// Treats are fed by dragging them to a pet's mouth. A click, tap or key press tosses them over.
// "mouth" is where crumbs come from and "hold" is where the treat goes, as shares of the pet's width and height.
const TREATS = {
  biscuit: { mouth: [.5, .61], hold: [.5, .61], fling: 48, crumb: "#c98d4a", ask: "Treat?", eat: "Nom nom nom!", more: "More?", missed: "Aww." },
  cucumber: { mouth: [.17, .42], hold: [.02, .47], fling: 26, crumb: "#a9c777", ask: "Огурец?", eat: "Crunch crunch!", more: "Ещё!", missed: "Эй!" },
  // Figaro turns away when he says something in his "happy" pose, so he stares at the tube instead.
  tube: { mouth: [.3, .5], hold: [.25, .84], fling: 9, crumbs: 4, crumb: "#e9b58e", ask: "...Oh?", asking: "want", eat: "Mlem mlem!", more: "Acceptable.", missed: "Rude.", sulking: "happy" }
};
for (const [id, treat] of Object.entries(TREATS)) {
  const food = $(id), card = food.closest("figure"), pet = card.querySelector(".pet");
  const tell = react.get(pet);
  let hand = null, dragged = false, eating = false, at = [0, 0];

  function move(x, y) {
    at = [x, y];
    // The card is slightly tilted, so undo that to move straight across the screen.
    const to = new DOMMatrix(getComputedStyle(card).transform).inverse().transformPoint({ x, y });
    food.style.translate = `${to.x}px ${to.y}px`;
  }
  // How far the treat is from the pet's mouth right now.
  function toMouth() {
    const b = food.getBoundingClientRect(), d = pet.getBoundingClientRect();
    return [d.left + d.width * treat.hold[0] - b.left - b.width / 2, d.top + d.height * treat.hold[1] - b.top - b.height / 2];
  }
  function crumbs() {
    if (calm) return;
    const about = (middle, spread) => middle + (Math.random() - .5) * 2 * spread;
    for (let i = 0; i < (treat.crumbs ?? 16); i++) {
      const crumb = document.createElement("span"), size = about(4.5, 2), side = about(0, treat.fling), up = about(-3, 5);
      crumb.className = "crumb";
      // Anywhere across the mouth, not all from one point.
      crumb.style.left = `${pet.offsetLeft + pet.offsetWidth * about(treat.mouth[0], .06)}px`;
      crumb.style.top = `${pet.offsetTop + pet.offsetHeight * about(treat.mouth[1], .035)}px`;
      crumb.style.background = treat.crumb;
      crumb.style.width = `${size}px`;
      crumb.style.height = `${size * about(.8, .2)}px`;
      card.append(crumb);
      crumb.animate([
        { transform: "translate(-50%, -50%)", opacity: 1, easing: "ease-out" },
        { transform: `translate(-50%, -50%) translate(${side * .5}px, ${up}px)`, opacity: 1, offset: about(.32, .08), easing: "ease-in" },
        { transform: `translate(-50%, -50%) translate(${side}px, ${about(42, 16)}px) rotate(${about(0, 200)}deg)`, opacity: 0 }
      ], { duration: about(620, 170), delay: Math.random() * 1250 }).onfinish = () => crumb.remove();
    }
  }
  function feed(wait) {
    eating = true;
    food.classList.add("fed");
    const [x, y] = toMouth();
    move(at[0] + x, at[1] + y);
    setTimeout(() => {
      food.classList.add("eaten");
      tell(treat.eat, "eat", 1900);
      crumbs();
    }, wait);
    setTimeout(() => tell(treat.more), wait + 1900);
    // A fresh one appears on the card.
    setTimeout(() => {
      move(0, 0);
      setTimeout(() => {
        food.classList.remove("eaten", "fed");
        eating = false;
      }, 450);
    }, wait + 1900);
  }

  food.addEventListener("pointerdown", e => {
    if (e.button !== 0 || eating || hand) return;
    hand = { id: e.pointerId, x: e.clientX, y: e.clientY };
    dragged = false;
    food.setPointerCapture(e.pointerId);
  });
  food.addEventListener("pointermove", e => {
    if (hand?.id !== e.pointerId) return;
    const x = e.clientX - hand.x, y = e.clientY - hand.y;
    if (!dragged && Math.hypot(x, y) < 5) return;
    if (!dragged) tell(treat.ask, treat.asking, 60000);
    dragged = true;
    food.classList.add("held");
    move(x, y);
  });
  const letGo = e => {
    if (hand?.id !== e.pointerId) return;
    hand = null;
    food.classList.remove("held");
    if (!dragged) return;
    if (e.type === "pointerup" && Math.hypot(...toMouth()) < 55) return feed(120);
    move(0, 0);
    tell(treat.missed, treat.sulking ?? "still", 1200);
  };
  food.addEventListener("pointerup", letGo);
  food.addEventListener("pointercancel", letGo);
  food.addEventListener("click", e => {
    // Letting go after a drag also counts as a click, so skip that one. Keyboard presses have detail 0.
    if (eating || (dragged && e.detail)) return;
    feed(420);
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
