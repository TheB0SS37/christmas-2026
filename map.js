// Places for each choice, using the same titles as in script.js.
// The first place in each list is the one shown to start with, unless HOW_MANY says to show more.
const HOW_MANY = { "Something to wear": 6 };
const PLACES = {
  "Something to wear": [
    { name: "Zara", address: "212 Newbury St", at: [42.3498945, -71.0806834], about: "On-trend clothes, shoes and accessories." },
    { name: "Brandy Melville", address: "284 Newbury St", at: [42.3489561, -71.0842369], about: "Tees, knits and basics." },
    { name: "Abercrombie & Fitch", address: "321 Newbury St", at: [42.3487637, -71.0859385], about: "Casual clothes and good jeans." },
    { name: "Miss Mia Boutique", address: "264 Newbury St", at: [42.3492038, -71.0831344], about: "Women's clothing on Newbury." },
    { name: "Madewell", address: "329 Newbury St", at: [42.3487679, -71.086402], about: "Denim, shoes and bags." },
    { name: "Reformation", address: "353 Newbury St", at: [42.34848, -71.0874], about: "Pretty dresses, made sustainably." },
    { name: "Princess Polly", address: "201 Newbury St", at: [42.350454, -71.0801], about: "Fun dresses and going-out tops." },
    { name: "No Rest For Bridget", address: "220 Newbury St", at: [42.349758, -71.081003], about: "A boutique with trendy finds." },
    { name: "Bobbles & Lace", address: "227 Newbury St", at: [42.35002, -71.0817], about: "Boutique dresses and accessories." },
    { name: "Revolve", address: "262 Newbury St", at: [42.34922, -71.08306], about: "Secondhand designer treasures." },
    { name: "Uniqlo", address: "341 Newbury St", at: [42.34862, -71.0869], about: "Cozy layers and simple basics." }
  ],
  "Something that sparkles": [
    { name: "Anthropologie", address: "82 Newbury St", at: [42.3515462, -71.07451], about: "Fun jewelry and pretty things." }
  ],
  "Something for home": [
    { name: "Fabled Antiques", address: "93 Charles St", at: [42.3587027, -71.0705886], about: "Old things with stories." },
    { name: "Upstairs Downstairs Home", address: "69 Charles St", at: [42.3581083, -71.0702745], about: "Antiques to rummage through." }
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
    { name: "Venchi", address: "123 Newbury St", at: [42.35142, -71.076542], about: "Italian chocolate and gelato." },
    { name: "Thinking Cup", address: "85 Newbury St", at: [42.35175, -71.0746], about: "Rich French hot chocolate." },
    { name: "Beacon Hill Chocolates", address: "91 Charles St", at: [42.3586753, -71.0705847], about: "A little chocolate shop on Charles Street." }
  ],
  "A long lunch": [
    { name: "The Paramount", address: "44 Charles St", at: [42.357255, -71.070274], about: "Casual comfort food." },
    { name: "Tatte Bakery & Cafe", address: "70 Charles St", at: [42.35812, -71.07045], about: "Good sandwiches, better pastries." },
    { name: "Trident Booksellers & Cafe", address: "338 Newbury St", at: [42.348244, -71.086623], about: "Breakfast all day, and books after." },
    { name: "Stephanie's on Newbury", address: "190 Newbury St", at: [42.3502336, -71.0795768], about: "Good for a long sit-down." },
    { name: "Greco", address: "225 Newbury St", at: [42.35004, -71.0816], about: "Quick, casual Greek food." },
    { name: "The Hummus Shop", address: "37 Charles St", at: [42.35725, -71.06981], about: "Hummus and falafel." }
  ],
  "Dessert": [
    { name: "Lady M", address: "304 Newbury St", at: [42.3486949, -71.0851044], about: "A whole boutique just for cake." },
    { name: "Beacon Hill Bakery", address: "11 Charles St", at: [42.3565551, -71.0694389], about: "Right by the Public Garden." },
    { name: "Little Miss Cupcape", address: "250 Newbury St", at: [42.3493483, -71.0826097], about: "Cupcakes, downstairs." },
    { name: "Levain Bakery", address: "180 Newbury St", at: [42.35033, -71.0793], about: "Giant, gooey cookies." },
    { name: "The Bittersweet Shoppe", address: "257 Newbury St", at: [42.34963, -71.08314], about: "Pastries and coffee." },
    { name: "J.P. Licks", address: "150 Charles St", at: [42.36, -71.07095], about: "Ice cream, even in winter." }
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

  // Which places are on the route for each choice, as positions in PLACES.
  const chosen = {};
  const slots = title => chosen[title] ??= (PLACES[title] || []).slice(0, HOW_MANY[title] || 1).map((_, i) => i);
  const placesFor = title => slots(title).map(i => PLACES[title][i]);

  const START = {
    key: "start", title: "Where we start", w: 0, dot: C.bridgeMIT, spot: C.bridgeMIT,
    place: { name: "MIT", address: "The Cambridge end of the Mass Ave bridge", about: "I'll meet you here.", map: "Harvard Bridge, Cambridge, MA" },
    get dog() { return tall.matches ? [-1829, -918] : [-1330, -900]; }
  };
  // Always on the walk, whichever shops she picks.
  const GARDEN = {
    key: "garden", title: "A little wander", dot: garden[1],
    // Higher on the tall map, clear of the first pin on Charles Street.
    get spot() { return tall.matches ? [garden[1][0] + 45, garden[1][1] - 80] : [garden[1][0], garden[1][1] - 95]; },
    place: { name: "The Public Garden", address: "Between Arlington and Charles", about: "We'll cross the footbridge and visit the bronze ducklings.", map: "Boston Public Garden, Boston, MA" },
    get dog() { return tall.matches ? [garden[1][0] + 60, 590] : [-150, 375]; }
  };
  let stops = [], current = null, walk = [], dogAt = null, filling = null;

  // The simplest walk from the bridge that passes every stop, and the Garden, without doubling back.
  function findWalk() {
    const last = line => Math.max(...stops.filter(o => o.line === line).map(o => o.s));
    const onNewbury = stops.some(o => !o.onCharles), onCharles = stops.some(o => o.onCharles);
    const bridge = [C.bridgeMIT, C.beaconMass];
    const [charlesGate, footbridge, arlingtonGate] = garden;
    const upCharles = onCharles ? upTo(charles, last(charles)) : [charles[0]];
    if (onCharles && !onNewbury) return { line: [...bridge, C.beaconArlington, arlingtonGate, footbridge, charlesGate, ...upCharles], via: "Beacon Street, the Public Garden and Charles Street" };
    if (onNewbury && !onCharles) return { line: [...bridge, C.newburyMass, C.newburyArlington, arlingtonGate, footbridge], via: "Newbury Street and the Public Garden" };
    return {
      line: [...bridge, C.newburyMass, C.newburyArlington, arlingtonGate, footbridge, charlesGate, ...upCharles],
      via: "Newbury Street, the Public Garden, Charles Street, then home along Beacon Street", loop: true
    };
  }

  // Put the stops in walking order, then nudge pins apart so none overlap.
  function plan(titles) {
    const all = titles.flatMap(title => placesFor(title).map((place, slot) => ({ title, place, slot }))).map(({ title, place, slot }) => {
      const p = flat(place.at);
      const onCharles = place.at[0] > 42.355;
      const line = onCharles ? charles : newbury;
      return { key: title + slot, title, slot, place, onCharles, line, s: along(line, p) };
    });
    const min = (tall.matches ? 34 : 42) / view().k;
    const result = [];
    for (const side of [false, true]) {
      const group = all.filter(o => o.onCharles === side).sort((a, b) => a.s - b.s);
      const line = side ? charles : newbury, out = 32 / view().k;
      const zigzag = (group.length - 1) * min > (side ? 445 : 1440);
      for (const lane of zigzag ? [0, 1] : [0]) {
        const row = group.filter((_, i) => !zigzag || i % 2 === lane);
        row.forEach((o, i) => { o.pin = i ? Math.max(o.s, row[i - 1].pin + min) : o.s; });
        const shift = row.reduce((sum, o) => sum + o.pin - o.s, 0) / (row.length || 1);
        const slide = Math.min(-shift, (side ? 700 : 1530) - row.at(-1)?.pin);
        const lowest = row.length ? Math.max(slide, 20 - row[0].pin) : 0;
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
    const riverAt = put(tall.matches ? [-900, -440] : [-140, -930]);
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
      ${stops.filter(o => o !== START).map(o => `<path d="${path([o.dot, o.spot])}" stroke="#8c2332" stroke-width="1.5"/><circle cx="${put(o.dot)[0]}" cy="${put(o.dot)[1]}" r="4" fill="#8c2332"/>`).join("")}
      <circle cx="${start[0]}" cy="${start[1]}" r="6" fill="#1f3d33" stroke="#fffaf0" stroke-width="2"/>
      ${label(walk.loop ? "Beacon Street, our way home" : "Beacon Street", C.beaconMass, C.beaconArlington, .5, tall.matches ? 17 : -10, street)}
      ${label("Newbury Street", C.newburyMass, C.newburyArlington, .5, tall.matches ? -11 : 22, street)}
      ${label("Charles Street", C.boylstonCharles, C.beaconCharles, .5, tall.matches ? -8 : -12, street)}
      ${label("Mass Ave Bridge", C.beaconMass, C.bridgeMIT, tall.matches ? .5 : .56, tall.matches ? 18 : -10, 13)}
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
      ${tall.matches ? "" : `<text x="${start[0] - 25}" y="${start[1] + 5}" text-anchor="end" font-size="14">Start</text>`}`;
  }

  const at = p => {
    // Keep all of him on the map. He's wider next to the small map.
    const { w, h } = view(), [x, y] = put(p), edge = tall.matches ? 9 : 5;
    return { left: Math.max(edge, Math.min(100 - edge, x / w * 100)) + "%", top: y / h * 100 + "%" };
  };
  // Colour in the route as far as this distance along it.
  const fillTo = w => $("walked").setAttribute("d", w === undefined ? "" : path(upTo(walk.line, w)));
  // Keep the end of the coloured line level with him, using his own animation as the clock.
  function fillWith(trip, from, to, far, lead) {
    filling = trip;
    (function step() {
      if (filling !== trip) return;
      const { progress } = trip.effect.getComputedTiming();
      if (progress === null) return fillTo(to);
      // The first bit of his trip is just stepping onto the route.
      const gone = Math.max(0, Math.min(Math.abs(to - from), progress * far - lead));
      fillTo(from + Math.sign(to - from) * gone);
      requestAnimationFrame(step);
    })();
  }
  // The dachsund follows the streets to the next stop, and the line fills in as he goes.
  function moveDog(spot, w) {
    const dog = $("walker"), to = at(spot);
    filling = null;
    fillTo(w);
    if (dogAt && !calm && dog.offsetParent) {
      const pts = [];
      if (dogAt.walk === walk && w !== undefined && dogAt.w !== undefined) {
        const [a, b] = [Math.min(dogAt.w, w), Math.max(dogAt.w, w)];
        let s = 0;
        const turns = walk.line.map((p, i) => ({ p, s: i ? s += gap(walk.line[i - 1], p) : 0 })).filter(o => o.s > a && o.s < b).map(o => o.p);
        // He waits beside the route, so he steps onto it first and off it at the end.
        pts.push(pointAt(walk.line, dogAt.w), ...(w < dogAt.w ? turns.reverse() : turns), pointAt(walk.line, w));
      }
      const trip = [dogAt.spot, ...pts, spot];
      const legs = trip.slice(1).map((p, i) => gap(trip[i], p)), far = legs.reduce((x, y) => x + y, 0);
      let done = 0;
      const frames = trip.map((p, i) => ({ ...at(p), offset: far ? Math.min(1, (i ? done += legs[i - 1] : 0) / far) : i / (trip.length - 1) }));
      dog.getAnimations().forEach(a => a.cancel());
      const walking = dog.animate(frames, { duration: Math.min(2600, 500 + far * 1.4), easing: "ease-in-out" });
      if (pts.length) fillWith(walking, dogAt.w, w, far, legs[0]);
    }
    Object.assign(dog.style, to);
    dogAt = { spot, w, walk };
  }

  function show(key) {
    current = stops.find(o => o.key === key) || stops[0] || null;
    const i = stops.indexOf(current);
    document.querySelectorAll(".pin").forEach((pin, n) => {
      if (n === i) pin.setAttribute("aria-current", "true"); else pin.removeAttribute("aria-current");
    });
    $("stopTools").hidden = !current;
    moveDog((current || START).dog, current?.w);
    if (!current) {
      $("stopKind").textContent = "Our walk";
      $("stopName").textContent = "No plans, just wandering";
      $("stopWalk").textContent = "";
      $("stopText").textContent = "Pick a few things above and they'll show up here.";
      return;
    }
    const { name, address, about, map } = current.place, fixed = !PLACES[current.title];
    $("stopKind").textContent = `Stop ${i + 1} of ${stops.length}: ${current.title}`;
    $("stopName").textContent = name;
    $("stopText").textContent = `${address}. ${about}`;
    const before = stops[i - 1], minutes = before && Math.round((current.w - before.w) / 75);
    $("stopWalk").textContent = !before ? "" : minutes < 2 ? `Just steps from ${before.place.name}.`
      : `~${minutes} mins from ${before.place.name}.`;
    $("stopBack").hidden = current === START;
    // Nothing to swap to if every place of this kind is already on the route.
    $("stopSwap").hidden = fixed || slots(current.title).length >= PLACES[current.title].length;
    $("stopSkip").hidden = fixed || slots(current.title).length < 2;
    $("stopNext").textContent = i === stops.length - 1 ? "Start over" : "Next stop";
    $("stopLink").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(map || `${name}, ${address}, Boston, MA`);
  }

  function draw(titles) {
    Object.keys(chosen).forEach(title => { if (!titles.includes(title)) delete chosen[title]; });
    stops = plan(titles);
    walk = findWalk();
    if (stops.length) stops.push(GARDEN);
    stops.forEach(o => { o.w = along(walk.line, o.dot); });
    stops.sort((a, b) => a.w - b.w);
    $("via").textContent = walk.via;
    if (stops.length) stops.unshift(START);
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
      pin.addEventListener("click", () => { show(o.key); reveal(pin); });
      return pin;
    }));
    show(current?.key);
  }

  // Change just this stop, skipping places already on the route.
  function swap() {
    const mine = slots(current.title), all = PLACES[current.title].length;
    let i = mine[current.slot];
    do i = (i + 1) % all; while (mine.includes(i) && i !== mine[current.slot]);
    mine[current.slot] = i;
  }
  function skip() {
    const after = stops[stops.indexOf(current) + 1] || stops[stops.indexOf(current) - 1];
    const { title, slot } = current;
    slots(title).splice(slot, 1);
    // Later stops of the same kind move down one place in the list.
    current = after.title === title && after.slot > slot ? { key: title + (after.slot - 1) } : after;
  }
  // Scroll only if needed. On phones, keep the whole map and the card under it on screen together.
  function reveal(pin) {
    const p = pin.getBoundingClientRect();
    let { top, bottom } = p, gap = 12;
    if (matchMedia("(max-width: 42rem)").matches) {
      ({ top, bottom } = document.querySelector(".tripBody").getBoundingClientRect());
      gap = Math.max(0, Math.min(12, (innerHeight - (bottom - top)) / 2));
      // If they can't both fit, show the card and as much of the map as possible, but always the pin.
      if (bottom - top > innerHeight) {
        top = Math.max(top, Math.min(p.top - 12, bottom - innerHeight));
        bottom = top + innerHeight;
      }
    }
    const by = bottom + gap > innerHeight ? bottom + gap - innerHeight : top < gap ? top - gap : 0;
    if (by) scrollBy({ top: by, behavior: calm ? "auto" : "smooth" });
  }
  function go(steps) {
    const i = (stops.indexOf(current) + steps + stops.length) % stops.length;
    show(stops[i].key);
    reveal($("pins").children[i]);
  }
  const next = () => go(1), back = () => go(-1);
  const first = () => show(stops[0]?.key);
  return { draw, swap, skip, next, back, first, placesFor, onTurn: fn => tall.addEventListener("change", fn) };
})();
