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
  $("bird").disabled = false;
  setTimeout(() => {
    $("note").hidden = $("choose").hidden = false;
    $("box").setAttribute("aria-expanded", "true");
    $("boxText").textContent = "Read your note";
    goTo("note");
  }, calm ? 0 : 2800);
});

document.querySelector("form").addEventListener("change", drawPass);
// Start fresh if the browser brings back a kept copy of the page (Back button).
addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  drawPass();
  Route.first();
  $("pass").hidden = false;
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
for (const pet of document.querySelectorAll(".pet")) {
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
