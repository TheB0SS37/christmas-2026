const { test: base, expect } = require("@playwright/test");
const { pathToFileURL } = require("url");
const path = require("path");

const SITE = pathToFileURL(path.join(__dirname, "..", "index.html")).href;
const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8];

// Every test also fails on script errors, missing files, or sideways scrolling.
const test = base.extend({
  page: async ({ page }, use) => {
    const problems = [];
    page.on("pageerror", e => problems.push(e.message));
    page.on("requestfailed", r => {
      // Refreshing the page interrupts downloads, which isn't a problem.
      if (!/abort|cancel/i.test(r.failure().errorText)) problems.push(`missing: ${r.url()}`);
    });
    await page.goto(SITE);
    await use(page);
    expect(problems).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

// Skip the opening and go straight to the choices, or on to the pass.
const toChoices = page => page.evaluate(() => { $("note").hidden = $("choose").hidden = false; });
async function toPass(page, choices = ALL) {
  await toChoices(page);
  await page.evaluate(picks => {
    const inputs = document.querySelectorAll(".tag input");
    inputs.forEach((input, i) => { input.checked = picks.includes(i); });
  }, choices);
  await page.click("#make");
  await expect(page.locator("#pass")).toBeVisible();
}
const center = async locator => {
  const box = await locator.boundingBox();
  return [box.x + box.width / 2, box.y + box.height / 2];
};
const toMiddle = locator => locator.evaluate(e => e.scrollIntoView({ block: "center", behavior: "instant" }));

test.describe("opening", () => {
  test("untying the ribbon shows the note, and Sunshine lands and says hello", async ({ page }) => {
    await expect(page.locator("#note")).toBeHidden();
    await page.click("#box");
    await expect(page.locator("#bird")).toBeDisabled();
    await expect(page.locator("#bird")).toBeEnabled();
    await page.locator("#bird").click();
    await expect(page.locator("#bird .say")).toHaveText("Привет!");
    await expect(page.locator("#note")).toBeVisible();
    await expect(page.locator("#choose")).toBeVisible();
    await expect(page.locator("#boxText")).toHaveCSS("opacity", "0");
    await expect(page.locator(".sign")).toHaveText("Love, Ian");
  });

  test("reduced motion skips the flight", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.reload();
    await page.click("#box");
    await expect(page.locator("#note")).toBeVisible({ timeout: 1000 });
    expect(await page.locator("#bird").evaluate(e => e.getAnimations().length)).toBe(0);
  });
});

test.describe("pass", () => {
  test("lists her picks and gets stamped without covering any words", async ({ page }) => {
    await toPass(page, [1, 3]);
    await expect(page.locator("#list li")).toHaveText([/^Something that sparkles/, /^A very good book/]);
    await expect(page.locator(".pass")).toHaveClass(/stamped/);
    await expect(page.locator("#stamp")).toHaveCSS("opacity", "1");
    await page.waitForTimeout(1000);
    expect(await page.evaluate(() => {
      const s = $("stamp").getBoundingClientRect(), covered = [];
      for (const e of document.querySelectorAll(".main h3, .main p, .main li")) {
        const words = document.createRange();
        words.selectNodeContents(e);
        for (const r of words.getClientRects()) {
          if (r.right > s.left + 4 && r.left < s.right - 4 && r.bottom > s.top + 4 && r.top < s.bottom - 4) covered.push(e.textContent);
        }
      }
      return covered;
    })).toEqual([]);
  });

  test("the stamp doesn't widen the page as it lands", async ({ page }) => {
    await toChoices(page);
    await page.evaluate(() => {
      window.widest = 0;
      (function watch() {
        widest = Math.max(widest, document.documentElement.scrollWidth - document.documentElement.clientWidth);
        requestAnimationFrame(watch);
      })();
    });
    await page.locator(".tag input").first().evaluate(e => { e.checked = true; });
    await page.click("#make");
    await expect(page.locator(".stamped")).toHaveCount(1);
    await page.waitForTimeout(1200);
    expect(await page.evaluate(() => widest)).toBe(0);
  });

  test("nothing is stored, and a refresh starts over", async ({ page }) => {
    await toPass(page);
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, ""]);
    await page.reload();
    await expect(page.locator("#pass")).toBeHidden();
    expect(await page.locator(".tag input:checked").count()).toBe(0);
  });
});

test.describe("map", () => {
  const stop = page => page.locator("#stopName").textContent();

  for (const [name, choices] of [["everything", ALL], ["only Newbury Street", [1, 4, 7]], ["only Charles Street", [2, 3]]]) {
    test(`${name}: starts at MIT, visits the Garden, and Back retraces Next`, async ({ page }) => {
      await toPass(page, choices);
      const count = await page.locator(".pin").count(), there = [await stop(page)], back = [];
      for (let i = 1; i < count; i++) {
        await page.locator("#stopNext").evaluate(e => e.click());
        there.push(await stop(page));
      }
      await expect(page.locator("#stopNext")).toHaveText("Start over");
      back.push(await stop(page));
      for (let i = 1; i < count; i++) {
        await page.locator("#stopBack").evaluate(e => e.click());
        back.push(await stop(page));
      }
      expect(there[0]).toBe("MIT");
      expect(there).toContain("The Public Garden");
      expect(back.reverse()).toEqual(there);
      await expect(page.locator("#stopBack")).toBeHidden();
    });
  }

  test("pins stay apart and on the map", async ({ page }) => {
    await toPass(page);
    expect(await page.evaluate(() => {
      const map = document.querySelector(".map").getBoundingClientRect(), wrong = [];
      const pins = [...document.querySelectorAll(".pin")].map(p => p.getBoundingClientRect());
      pins.forEach((a, i) => {
        if (a.left < map.left || a.right > map.right || a.top < map.top || a.bottom > map.bottom) wrong.push(`${i + 1} is off the map`);
        pins.slice(i + 1).forEach((b, j) => { if (Math.hypot(a.x - b.x, a.y - b.y) < 29) wrong.push(`${i + 1} overlaps ${i + j + 2}`); });
      });
      return wrong;
    })).toEqual([]);
  });

  test("on phones the card stays off the map, and Next stays put", async ({ page }, info) => {
    test.skip(info.project.name !== "phone");
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [width, height] of [[375, 740], [390, 664], [360, 640], [320, 568]]) {
      await page.setViewportSize({ width, height });
      await page.reload();
      await toPass(page);
      const seen = await page.evaluate(() => {
        const box = q => document.querySelector(q).getBoundingClientRect(), out = [];
        for (let i = 0; i < document.querySelectorAll(".pin").length; i++) {
          document.querySelectorAll(".pin")[i].click();
          // Try other shops here too, since names and addresses vary in length.
          for (let n = 0; n < ($("stopSwap").hidden ? 1 : 9); n++) {
            if (n) $("stopSwap").click();
            document.querySelector(".pin[aria-current]").click();
            const map = box(".map"), card = box(".stop"), pin = box(".pin[aria-current]");
            out.push({ gap: card.top - map.bottom, next: box("#stopNext").top - map.top, top: map.top, bottom: card.bottom, pin: pin.top });
          }
        }
        return out;
      });
      const all = key => seen.map(o => o[key]);
      expect(Math.min(...all("gap"))).toBeGreaterThanOrEqual(0);
      expect(Math.min(...all("pin"))).toBeGreaterThanOrEqual(0);
      // The smallest phones can't quite fit the longest names.
      if (width < 360) continue;
      expect(Math.min(...all("top"))).toBeGreaterThanOrEqual(-15);
      expect(Math.max(...all("bottom"))).toBeLessThanOrEqual(height + 1);
      // Less than half a button, so tapping again in the same place still works.
      expect(Math.max(...all("next")) - Math.min(...all("next"))).toBeLessThan(22);
    }
  });

  test("the dachsund crosses the river on the bridge", async ({ page }) => {
    await toPass(page);
    const wet = await page.evaluate(() => {
      $("stopNext").click();
      const svg = $("streets"), river = svg.querySelector("path"), walk = svg.querySelector(".walk");
      const { width: w, height: h } = svg.viewBox.baseVal, trip = $("walker").getAnimations()[0];
      const steps = Array.from({ length: 1500 }, (_, i) => walk.getPointAtLength(walk.getTotalLength() * i / 1499));
      const over = [];
      trip.pause();
      for (let i = 0; i < 100; i++) {
        trip.currentTime = trip.effect.getComputedTiming().duration * i / 100;
        const at = getComputedStyle($("walker")), map = $("walker").offsetParent, p = svg.createSVGPoint();
        p.x = parseFloat(at.left) / map.clientWidth * w;
        p.y = parseFloat(at.top) / map.clientHeight * h;
        if (river.isPointInFill(p)) over.push(Math.min(...steps.map(q => Math.hypot(q.x - p.x, q.y - p.y))));
      }
      return over;
    });
    expect(wet.length).toBeGreaterThan(5);
    expect(Math.max(...wet)).toBeLessThan(6);
  });

  test("the line fills in alongside the dachsund, forwards and back", async ({ page }) => {
    await toPass(page);
    const apart = await page.evaluate(async () => {
      const svg = $("streets"), { width: w, height: h } = svg.viewBox.baseVal, out = [];
      const frame = () => new Promise(done => requestAnimationFrame(done));
      for (const button of ["stopNext", "stopBack"]) {
        $(button).click();
        const trip = $("walker").getAnimations()[0];
        trip.pause();
        for (const part of [.4, .5, .6]) {
          trip.currentTime = trip.effect.getComputedTiming().duration * part;
          await frame();
          await frame();
          const line = $("walked"), end = line.getPointAtLength(line.getTotalLength());
          const at = getComputedStyle($("walker")), map = $("walker").offsetParent;
          out.push(Math.hypot(parseFloat(at.left) / map.clientWidth * w - end.x, parseFloat(at.top) / map.clientHeight * h - end.y));
        }
        trip.finish();
        await frame();
        await frame();
      }
      return out;
    });
    expect(Math.max(...apart)).toBeLessThan(6);
  });

  test("swapping never repeats a shop, and skipping leaves at least one", async ({ page }) => {
    await toPass(page, [0]);
    const shops = () => page.locator("#list li small").allTextContents();
    const count = await page.evaluate(() => HOW_MANY["Something to wear"]);
    await page.locator(".pin").nth(1).evaluate(e => e.click());
    for (let i = 0; i < 8; i++) {
      await page.locator("#stopSwap").evaluate(e => e.click());
      const now = await shops();
      expect(now).toHaveLength(count);
      expect(new Set(now).size).toBe(count);
    }
    for (let left = count - 1; left > 0; left--) {
      while (await page.locator("#stopSkip").isHidden()) await page.locator("#stopNext").evaluate(e => e.click());
      await page.locator("#stopSkip").evaluate(e => e.click());
      expect(await shops()).toHaveLength(left);
    }
  });
});

test("a choice with only one place has no swap button", async ({ page }) => {
  await toPass(page, [1]);
  await page.locator(".pin").nth(1).evaluate(e => e.click());
  await expect(page.locator("#stopName")).toHaveText("Anthropologie");
  await expect(page.locator("#stopSwap")).toBeHidden();
});

test.describe("pets", () => {
  for (const [pet, words] of [["daisy", ["Treat?", "Treat!", "TREAT!!"]], ["sunshine", ["Привет!", "♪ ♫"]], ["figaro", ["Hmph.", "No.", "Still no."]]]) {
    test(`${pet} answers when tapped, then settles`, async ({ page }) => {
      await toPass(page);
      const button = page.locator(`.photos .pet[data-pet=${pet}]`), say = button.locator(".say");
      await toMiddle(button);
      for (const word of words) {
        await button.click();
        await expect(say).toHaveText(word);
      }
      await expect(say).toHaveText("");
    });
  }

  test("the dachsund can be petted, by dragging or by keyboard", async ({ page }) => {
    await toChoices(page);
    const dog = page.locator("#doxie");
    await toMiddle(dog);
    const [x, y] = await center(dog);
    await page.mouse.move(x - 40, y);
    await page.mouse.down();
    for (const to of [60, -40, 60]) await page.mouse.move(x + to, y, { steps: 8 });
    await expect(dog).toHaveClass(/happy/);
    expect(await dog.locator(".heart").count()).toBeGreaterThan(1);
    await page.mouse.up();
    await expect(dog).not.toHaveClass(/happy/);
    await dog.press("Enter");
    await expect(dog).toHaveClass(/happy/);
  });

  test("a finger can stroke the dachsund without scrolling the page", async ({ page }, info) => {
    test.skip(info.project.name !== "phone", "needs a touch screen");
    await toChoices(page);
    const dog = page.locator("#doxie");
    await toMiddle(dog);
    const [x, y] = await center(dog), before = await page.evaluate(() => scrollY);
    const cdp = await page.context().newCDPSession(page);
    const touch = (type, dx) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: x + dx, y }] });
    await touch("touchStart", -40);
    for (let i = 1; i <= 12; i++) await touch("touchMove", -40 + i * 8);
    await expect(dog).toHaveClass(/happy/);
    await touch("touchEnd");
    expect(await page.evaluate(() => scrollY)).toBe(before);
  });
});

test.describe("treats", () => {
  for (const [id, pet, ask, eat, missed] of [
    ["biscuit", "daisy", "Treat?", "Nom nom nom!", "Aww."],
    ["cucumber", "sunshine", "Огурец?", "Crunch crunch!", "Эй!"],
    ["tube", "figaro", "...Oh?", "Mlem mlem!", "Rude."]
  ]) {
    test(`${pet} eats the ${id} when it's dragged over, but not when it's dropped early`, async ({ page }) => {
      await toPass(page);
      const treat = page.locator(`#${id}`), button = page.locator(`.photos .pet[data-pet=${pet}]`), say = button.locator(".say");
      await toMiddle(treat.locator("xpath=.."));
      await page.waitForTimeout(300);
      const [x, y] = await center(treat);

      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x - 30, y - 60, { steps: 5 });
      await expect(say).toHaveText(ask);
      await page.mouse.up();
      await expect(say).toHaveText(missed);
      await page.waitForTimeout(600);

      const box = await button.boundingBox();
      const hold = await page.evaluate(id => TREATS[id].hold, id);
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * hold[0], box.y + box.height * hold[1], { steps: 10 });
      await page.mouse.up();
      await expect(say).toHaveText(eat);
      // The words have to fit on the screen.
      expect((await say.boundingBox()).x).toBeGreaterThanOrEqual(0);
      // A fresh one comes back.
      await expect(treat).not.toHaveClass(/fed/);

      await treat.press("Enter");
      await expect(say).toHaveText(eat);
    });
  }
});
