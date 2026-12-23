// Places for each choice, using the same titles as in script.js.
// The first place in each list is the one shown to start with.
const PLACES = {
  "Something to wear": [
    { name: "Crush Boutique", address: "138 Charles St", at: [42.3597588, -71.0709695], about: "Contemporary designer clothes." },
    { name: "Miss Mia Boutique", address: "264 Newbury St", at: [42.3492038, -71.0831344], about: "Women's clothing on Newbury." },
    { name: "December Thieves", address: "122 Charles St", at: [42.3593224, -71.0709001], about: "Clothes, jewelry and gifts." }
  ],
  "Something that sparkles": [
    { name: "Small Pleasures", address: "142 Newbury St", at: [42.3508578, -71.077211], about: "Antique jewelry." },
    { name: "Persona Fine Jewelry", address: "51 Charles St", at: [42.3575875, -71.0700038], about: "Artisan-made jewelry." },
    { name: "Catbird", address: "156 Newbury St", at: [42.3505332, -71.0782576], about: "Small, delicate things that shine." }
  ],
  "Something for home": [
    { name: "Fabled Antiques", address: "93 Charles St", at: [42.3587027, -71.0705886], about: "Old things with stories." },
    { name: "Upstairs Downstairs Home", address: "69 Charles St", at: [42.3581083, -71.0702745], about: "Antiques to rummage through." },
    { name: "Brodney Antiques & Jewelry", address: "176 Newbury St", at: [42.3504669, -71.079144], about: "Fine collectibles since 1939." }
  ],
  "A very good book": [
    { name: "Beacon Hill Books & Cafe", address: "71 Charles St", at: [42.3582002, -71.0702936], about: "Books, with a cafe attached." },
    { name: "Trident Booksellers & Cafe", address: "338 Newbury St", at: [42.348244, -71.086623], about: "Books and all-day breakfast." }
  ],
  "Treats for Sunshine and Daisy": [
    { name: "Polkadog Bakery", address: "217 Newbury St", at: [42.3501125, -71.0813562], about: "Daisy would like one of everything." },
    { name: "Paws On Charles", address: "123 Charles St", at: [42.359789, -71.0705531], about: "A pet shop on Charles Street." }
  ],
  "Something hyrax-shaped": [
    { name: "The Fairy Shop", address: "272 Newbury St", at: [42.3491116, -71.0834165], about: "Fairies, gnomes, unicorns. Hyraxes?" },
    { name: "The Happy Journey Toy Shoppe", address: "73 Charles St", at: [42.3582155, -71.0703464], about: "If a toy hyrax exists, we'll find it." },
    { name: "Anime Zakka", address: "349 Newbury St", at: [42.3485225, -71.087242], about: "Toys and novelties. Worth a look." }
  ],
  "Hot chocolate": [
    { name: "L.A. Burdick", address: "220 Clarendon St", at: [42.3511072, -71.0756076], about: "Handmade chocolates, just off Newbury." },
    { name: "Venchi", address: "123 Newbury St", at: [42.35142, -71.076542], about: "Italian chocolate and gelato." }
  ],
  "A long lunch": [
    { name: "La Voile", address: "261 Newbury St", at: [42.3495661, -71.0832445], about: "A charming French brasserie." },
    { name: "The Paramount", address: "44 Charles St", at: [42.357255, -71.070274], about: "Casual comfort food." },
    { name: "Stephanie's on Newbury", address: "190 Newbury St", at: [42.3502336, -71.0795768], about: "Good for a long sit-down." }
  ],
  "Cake": [
    { name: "Lady M", address: "304 Newbury St", at: [42.3486949, -71.0851044], about: "A whole boutique just for cake." },
    { name: "Beacon Hill Bakery", address: "11 Charles St", at: [42.3565551, -71.0694389], about: "Right by where we start." },
    { name: "Little Miss Cupcape", address: "250 Newbury St", at: [42.3493483, -71.0826097], about: "Cupcakes, downstairs." }
  ]
};

// Street corners, as [latitude, longitude]
const CORNER = {
  beaconMass: [42.3508487, -71.0894776], beaconArlington: [42.3553934, -71.0726752],
  beaconCharles: [42.3562203, -71.0694252], beaconPark: [42.3577, -71.0635],
  newburyArlington: [42.3526813, -71.0711106], newburyMass: [42.3481514, -71.08816],
  boylstonArlington: [42.3518, -71.0706], boylstonMass: [42.3470, -71.0877],
  boylstonCharles: [42.352754, -71.0675633], boylstonTremont: [42.3525, -71.0646],
  tremontPark: [42.35635, -71.06235], charlesCambridge: [42.3608005, -71.0709317],
  bridgeMIT: [42.35753, -71.09279], longfellowCambridge: [42.36185, -71.0797]
};

const Route = (() => {
  // Metres from Beacon and Charles, turned so Newbury Street runs straight across.
  const [LAT, LNG] = CORNER.beaconCharles;
  const TURN = Math.atan2(503, 1402);
  const flat = ([lat, lng]) => {
    const x = (lng - LNG) * 82270, y = (LAT - lat) * 111200;
    return [x * Math.cos(TURN) - y * Math.sin(TURN), x * Math.sin(TURN) + y * Math.cos(TURN)];
  };
  const C = Object.fromEntries(Object.entries(CORNER).map(([k, v]) => [k, flat(v)]));
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  const charles = [C.beaconCharles, flat([42.358, -71.0702]), C.charlesCambridge];
  const newbury = [C.newburyArlington, C.newburyMass];
  const garden = [[42.3549, -71.0688], [42.3541117, -71.0699669], [42.3538471, -71.0716837]].map(flat);

  // Wide map: west on the left. Tall map (small screens): west at the bottom.
  const tall = matchMedia("(max-width: 60rem)");
  const VIEW = {
    wide: { w: 1000, h: 710, k: 1000 / 2310, to: ([x, y], k) => [(x + 1930) * k, (y + 1080) * k] },
    tall: { w: 340, h: 441, k: 340 / 1780, to: ([x, y], k) => [(y + 1080) * k, (380 - x) * k] }
  };
  const view = () => tall.matches ? VIEW.tall : VIEW.wide;
  const put = p => view().to(p, view().k);
  const path = pts => "M" + pts.map(p => put(p).map(n => n.toFixed(1)).join(" ")).join("L");

  // Distance along a street, and the point at a distance.
  const gap = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  function along(line, p) {
    let best = { far: Infinity }, done = 0;
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1], b = line[i], len = gap(a, b);
      const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / len ** 2));
      const far = gap(mix(a, b, t), p);
      if (far < best.far) best = { far, s: done + t * len };
      done += len;
    }
    return best.s;
  }
  function pointAt(line, s) {
    for (let i = 1; ; i++) {
      const len = gap(line[i - 1], line[i]);
      if (s <= len || i === line.length - 1) return mix(line[i - 1], line[i], s / len);
      s -= len;
    }
  }
  function upTo(line, s) {
    const out = [line[0]];
    let done = 0;
    for (let i = 1; i < line.length; i++) {
      done += gap(line[i - 1], line[i]);
      if (done >= s) break;
      out.push(line[i]);
    }
    return [...out, pointAt(line, s)];
  }

  const swaps = {};
  const placeFor = title => PLACES[title]?.[swaps[title] || 0];
  let stops = [], current = null, walk = [], dogAt = null;

  // The simplest walk from the bridge that passes every stop without doubling back.
  function findWalk() {
    const last = line => Math.max(...stops.filter(o => o.line === line).map(o => o.s));
    const onNewbury = stops.some(o => !o.onCharles), onCharles = stops.some(o => o.onCharles);
    const bridge = [C.bridgeMIT, C.beaconMass];
    const upCharles = onCharles ? upTo(charles, last(charles)) : [charles[0]];
    if (onCharles && !onNewbury) return { line: [...bridge, C.beaconArlington, ...upCharles], via: "Beacon Street and Charles Street" };
    if (onNewbury && !onCharles) {
      const first = Math.min(...stops.map(o => o.s));
      return { line: [...bridge, C.newburyMass, pointAt(newbury, first)], via: "Newbury Street" };
    }
    return {
      line: [...bridge, C.newburyMass, C.newburyArlington, ...[...garden].reverse(), ...upCharles],
      via: "Newbury Street, the Public Garden, Charles Street, then home along Beacon Street", loop: true
    };
  }

  // Put the stops in walking order, then nudge pins apart so none overlap.
  function plan(titles) {
    const all = titles.filter(placeFor).map(title => {
      const place = placeFor(title), p = flat(place.at);
      const onCharles = place.at[0] > 42.355;
      const line = onCharles ? charles : newbury;
      return { title, place, onCharles, line, s: along(line, p) };
    });
    const min = 42 / view().k;
    const result = [];
    for (const side of [false, true]) {
      const group = all.filter(o => o.onCharles === side).sort((a, b) => a.s - b.s);
      const line = side ? charles : newbury, out = 32 / view().k;
      const zigzag = (group.length - 1) * min > (side ? 445 : 1150);
      for (const lane of zigzag ? [0, 1] : [0]) {
        const row = group.filter((_, i) => !zigzag || i % 2 === lane);
        row.forEach((o, i) => { o.pin = i ? Math.max(o.s, row[i - 1].pin + min) : o.s; });
        const shift = row.reduce((sum, o) => sum + o.pin - o.s, 0) / (row.length || 1);
        const lowest = row.length ? Math.max(-shift, 20 - row[0].pin) : 0;
        row.forEach(o => {
          o.pin += lowest;
          const base = pointAt(line, o.pin), dir = lane ? 1 : -1;
          o.dot = pointAt(line, o.s);
          o.spot = side ? [base[0] + dir * out, base[1]] : [base[0], base[1] + dir * out];
          o.dog = side ? [o.dot[0] + out * 1.5, o.dot[1]] : [o.dot[0], o.dot[1] + out * 1.5];
        });
      }
      result.push(...(side ? group : group.reverse()));
    }
    return result;
  }

  function label(text, a, b, t, off, size, cls = "") {
    const p = put(a), q = put(b);
    let deg = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
    if (deg > 90 || deg <= -90) deg += 180;
    const [x, y] = mix(p, q, t);
    return `<text class="${cls}" font-size="${size}" text-anchor="middle" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})" y="${off}">${text}</text>`;
  }

  function drawStreets() {
    const { w, h } = view();
    const cross = [-71.0733, -71.0755933, -71.0777324, -71.0798929, -71.082, -71.0841363, -71.0862]
      .map(lng => (lng - CORNER.newburyArlington[1]) / (CORNER.newburyMass[1] - CORNER.newburyArlington[1]));
    const row = t => [mix(C.beaconArlington, C.newburyArlington, t), mix(C.beaconMass, C.newburyMass, t)];
    const south = [[42.3490, -71.0990], [42.3522, -71.0893], [42.3544, -71.0812], [42.3565, -71.0745], [42.3583, -71.0727], [42.3613, -71.0722], [42.3645, -71.0705], [42.3668, -71.0690]];
    const north = [[42.3668, -71.0765], [42.36185, -71.0797], [42.36006, -71.08374], [42.3585, -71.0878], [42.35753, -71.09279], [42.3553, -71.0968], [42.3535, -71.1010]];
    const river = [...south, ...north].map(flat);
    const bridge = [C.beaconMass, C.bridgeMIT];
    const minor = [row(.28), [C.charlesCambridge, C.longfellowCambridge], north.slice(1).map(p => { const [x, y] = flat(p); return [x, y - 32]; }), [C.boylstonMass, C.boylstonArlington, C.boylstonCharles, C.boylstonTremont],
      [C.boylstonTremont, C.tremontPark], [C.beaconPark, C.tremontPark], [C.charlesCambridge, flat([42.3611, -71.0655])],
      [C.beaconArlington, C.boylstonArlington], [C.beaconMass, C.boylstonMass],
      ...cross.map(t => [mix(C.beaconArlington, C.beaconMass, t), mix(C.boylstonArlington, C.boylstonMass, t)])];
    const beacon = [C.beaconMass, C.beaconArlington, C.beaconCharles, C.beaconPark];
    const main = [beacon, bridge, [C.boylstonCharles, ...charles], newbury];
    const pond = put(garden[1]), start = put(C.bridgeMIT), street = tall.matches ? 13 : 15;
    const [mx, my] = put(tall.matches ? [-1530, -930] : [-1560, -965]);
    const [kx, ky] = put(tall.matches ? [-1050, -960] : [-1130, -960]);
    const riverAt = put(tall.matches ? [-900, -440] : [-370, -480]);
    const mid = pts => put(pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]));
    const park = [C.beaconCharles, C.beaconArlington, C.boylstonArlington, C.boylstonCharles];
    const common = [C.beaconCharles, C.beaconPark, C.tremontPark, C.boylstonTremont, C.boylstonCharles];
    const [gx, gy] = mid(park), [cx, cy] = put([215, 190]);

    // Little arrows showing which way we're walking.
    const total = walk.line.slice(1).reduce((sum, p, i) => sum + gap(walk.line[i], p), 0);
    const step = tall.matches ? 420 : 300, arrows = [];
    for (let s = step * .8; s < total - 60; s += step) {
      const [x, y] = put(pointAt(walk.line, s)), [ax, ay] = put(pointAt(walk.line, s + 5));
      arrows.push(`<path d="M-5 -6L6 0L-5 6Z" transform="translate(${x} ${y}) rotate(${Math.atan2(ay - y, ax - x) * 180 / Math.PI})"/>`);
    }

    $("streets").setAttribute("viewBox", `0 0 ${w} ${h}`);
    $("streets").innerHTML = `
      <rect width="${w}" height="${h}" fill="#eee2cb"/>
      <path d="${path(river)}Z" fill="#b7d0d2"/>
      <path d="${path(park)}Z" fill="#b4c8a3"/><path d="${path(common)}Z" fill="#c0d0ae"/>
      <path d="${path(row(.57))}" stroke="#c0d0ae" stroke-width="13"/>
      <g fill="none" stroke="#fbf5e8" stroke-linejoin="round">
        <path d="${minor.map(path).join("")}" stroke-width="4"/>
        <path d="${main.map(path).join("")}" stroke-width="11"/>
      </g>
      <ellipse cx="${pond[0]}" cy="${pond[1]}" rx="${tall.matches ? 14 : 11}" ry="${tall.matches ? 6 : 22}" fill="#b7d0d2"/>
      ${walk.loop ? `<path class="wayHome" d="${path([C.beaconCharles, C.beaconArlington, C.beaconMass])}"/>` : ""}
      <path class="walk" d="${path(walk.line)}"/><path class="walked" id="walked"/>
      <g fill="#8c2332" stroke="#fbf5e8" stroke-width="1.2">${arrows.join("")}</g>
      ${stops.map(o => `<path d="${path([o.dot, o.spot])}" stroke="#8c2332" stroke-width="1.5"/><circle cx="${put(o.dot)[0]}" cy="${put(o.dot)[1]}" r="4" fill="#8c2332"/>`).join("")}
      <circle cx="${start[0]}" cy="${start[1]}" r="6" fill="#1f3d33" stroke="#fffaf0" stroke-width="2"/>
      ${label(walk.loop ? "Beacon Street, our way home" : "Beacon Street", C.beaconMass, C.beaconArlington, .5, tall.matches ? 17 : -10, street)}
      ${label("Newbury Street", C.newburyMass, C.newburyArlington, .5, tall.matches ? -11 : 22, street)}
      ${label("Charles Street", C.boylstonCharles, C.beaconCharles, .5, tall.matches ? -8 : -12, street)}
      ${label("Mass Ave Bridge", C.beaconMass, C.bridgeMIT, .56, -10, 13)}
      <g text-anchor="middle" font-size="13" font-style="italic">
        ${tall.matches
          ? `<text x="${gx + 22}" y="${gy + 8}" fill="#3f5a3b" font-size="11">Public</text><text x="${gx + 22}" y="${gy + 19}" fill="#3f5a3b" font-size="11">Garden</text>`
          : `<text x="${gx}" y="${gy + 45}" fill="#3f5a3b">Public Garden</text>`}
        <text x="${cx}" y="${cy}" fill="#3f5a3b">The Common</text>
        <text x="${riverAt[0]}" y="${riverAt[1]}" fill="#3f6468" font-size="15"${tall.matches ? ` transform="rotate(-90 ${riverAt})"` : ""}>Charles River</text>
        <text x="${kx}" y="${ky}"${tall.matches ? ` transform="rotate(-90 ${kx} ${ky})"` : ""} font-size="15">Cambridge</text>
      </g>
      <!-- MIT's Great Dome -->
      <g transform="translate(${mx} ${my})" fill="#fffaf0" stroke="#8d8372" stroke-width="1.2" stroke-linejoin="round">
        <path d="M-13 -9 A13 12 0 0 1 13 -9Z M-17 -9 H17 V-5 H-17Z M-15 -5 H15 V9 H-15Z M-20 9 H20 V13 H-20Z"/>
        <path d="M-10 -5 V9 M-5 -5 V9 M0 -5 V9 M5 -5 V9 M10 -5 V9"/>
      </g>
      <text x="${mx + (tall.matches ? 0 : 27)}" y="${my + (tall.matches ? 28 : 8)}" text-anchor="${tall.matches ? "middle" : "start"}" font-size="15">MIT</text>
      <text x="${start[0] + (tall.matches ? 0 : -12)}" y="${start[1] + (tall.matches ? 21 : 5)}" text-anchor="${tall.matches ? "middle" : "end"}" font-size="14">Start</text>`;
  }

  const at = p => {
    const { w, h } = view(), [x, y] = put(p);
    return { left: Math.max(9, Math.min(91, x / w * 100)) + "%", top: y / h * 100 + "%" };
  };
  // The dachsund follows the streets to the next stop.
  function moveDog(spot, w) {
    const dog = $("walker"), to = at(spot);
    if (dogAt && !calm && dog.offsetParent) {
      const pts = [];
      if (dogAt.walk === walk && w !== undefined && dogAt.w !== undefined) {
        const [a, b] = [Math.min(dogAt.w, w), Math.max(dogAt.w, w)];
        let s = 0;
        const turns = walk.line.map((p, i) => ({ p, s: i ? s += gap(walk.line[i - 1], p) : 0 })).filter(o => o.s > a && o.s < b).map(o => o.p);
        pts.push(...(w < dogAt.w ? turns.reverse() : turns));
      }
      const trip = [dogAt.spot, ...pts, spot];
      const legs = trip.slice(1).map((p, i) => gap(trip[i], p)), far = legs.reduce((x, y) => x + y, 0);
      let done = 0;
      const frames = trip.map((p, i) => ({ ...at(p), offset: far ? Math.min(1, (i ? done += legs[i - 1] : 0) / far) : i / (trip.length - 1) }));
      dog.getAnimations().forEach(a => a.cancel());
      dog.animate(frames, { duration: Math.min(2600, 500 + far * 1.4), easing: "ease-in-out" });
    }
    Object.assign(dog.style, to);
    dogAt = { spot, w, walk };
  }

  function show(title) {
    current = stops.find(o => o.title === title) || stops[0] || null;
    const i = stops.indexOf(current);
    document.querySelectorAll(".pin").forEach((pin, n) => {
      if (n === i) pin.setAttribute("aria-current", "true"); else pin.removeAttribute("aria-current");
    });
    $("stopTools").hidden = !current;
    moveDog(current ? current.dog : tall.matches ? [240, -330] : [-1330, -900], current?.w);
    $("walked").setAttribute("d", current ? path(upTo(walk.line, current.w)) : "");
    if (!current) {
      $("stopKind").textContent = "Our walk";
      $("stopName").textContent = "No plans, just wandering";
      $("stopWalk").textContent = "";
      $("stopText").textContent = "Pick a few things above and they'll show up here.";
      return;
    }
    const { name, address, about } = current.place;
    $("stopKind").textContent = `Stop ${i + 1} of ${stops.length}: ${current.title}`;
    $("stopName").textContent = name;
    $("stopText").textContent = `${address}. ${about}`;
    const before = stops[i - 1], minutes = Math.round((current.w - (before?.w || 0)) / 75);
    $("stopWalk").textContent = minutes < 2 ? `Just steps from ${before ? before.place.name : "the start"}.`
      : `About ${minutes} minutes' walk from ${before ? before.place.name : "MIT"}.`;
    $("stopNext").hidden = stops.length < 2;
    $("stopNext").textContent = i === stops.length - 1 ? "Back to the first" : "Next stop";
    $("stopLink").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${name}, ${address}, Boston, MA`);
  }

  function draw(titles) {
    stops = plan(titles);
    walk = findWalk();
    stops.forEach(o => { o.w = along(walk.line, o.dot); });
    $("via").textContent = walk.via;
    drawStreets();
    $("pins").replaceChildren(...stops.map((o, i) => {
      const pin = document.createElement("button");
      const { w, h } = view(), [x, y] = put(o.spot);
      pin.type = "button";
      pin.className = "pin";
      pin.textContent = i + 1;
      pin.setAttribute("aria-label", `Stop ${i + 1}: ${o.place.name}`);
      pin.style.left = x / w * 100 + "%";
      pin.style.top = y / h * 100 + "%";
      pin.addEventListener("click", () => show(o.title));
      return pin;
    }));
    show(current?.title);
  }

  function swap() {
    swaps[current.title] = ((swaps[current.title] || 0) + 1) % PLACES[current.title].length;
  }
  function next() {
    const i = (stops.indexOf(current) + 1) % stops.length;
    show(stops[i].title);
    $("pins").children[i].scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }
  const first = () => show(stops[0]?.title);
  return { draw, swap, next, first, placeFor, onTurn: fn => tall.addEventListener("change", fn) };
})();
