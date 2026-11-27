const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "..", "script.js"), "utf8");

class Element {
  constructor() {
    this.attributes = {};
    this.listeners = {};
    this.children = {};
    this.dataset = {};
    this.style = {};
    this.textContent = "";
    this.classList = {
      values: new Set(),
      add(name) {
        this.values.add(name);
      },
      remove(name) {
        this.values.delete(name);
      },
      toggle(name, force) {
        if (force) {
          this.values.add(name);
        } else {
          this.values.delete(name);
        }
      },
      contains(name) {
        return this.values.has(name);
      }
    };
  }

  addEventListener(type, listener) {
    this.listeners[type] = listener;
  }

  click() {
    this.listeners.click({ target: this });
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  querySelector(selector) {
    return this.children[selector] ?? null;
  }
}

class Anchor extends Element {}

function runScript(elements = {}) {
  const intervals = [];
  const document = {
    body: new Element(),
    querySelector(selector) {
      return elements[selector] ?? null;
    }
  };
  const context = {
    document,
    HTMLAnchorElement: Anchor,
    Date: class {
      getFullYear() {
        return 2026;
      }

      getHours() {
        return 13;
      }

      getMinutes() {
        return 6;
      }

      getSeconds() {
        return 7;
      }
    },
    window: {
      setInterval(callback, delay) {
        intervals.push({ callback, delay });
      }
    }
  };

  vm.runInNewContext(script, context);
  return { document, intervals };
}

test("el selector de tema actualiza el tema y sus atributos accesibles", () => {
  const themeToggle = new Element();
  themeToggle.children[".theme-toggle-icon"] = new Element();
  themeToggle.children[".theme-toggle-label"] = new Element();
  const themeColor = new Element();
  const { document } = runScript({
    ".theme-toggle": themeToggle,
    'meta[name="theme-color"]': themeColor
  });

  themeToggle.click();
  assert.equal(document.body.dataset.theme, "dark");
  assert.equal(themeToggle.getAttribute("aria-pressed"), "true");
  assert.equal(themeToggle.getAttribute("aria-label"), "Activar tema claro");
  assert.equal(themeColor.content, "#171d19");

  themeToggle.click();
  assert.equal(document.body.dataset.theme, "light");
  assert.equal(themeToggle.getAttribute("aria-pressed"), "false");
  assert.equal(themeToggle.getAttribute("aria-label"), "Activar tema oscuro");
  assert.equal(themeColor.content, "#24352e");
});

test("el menú móvil abre y se cierra al activar un enlace", () => {
  const menuToggle = new Element();
  menuToggle.setAttribute("aria-expanded", "false");
  const siteNav = new Element();
  const { document } = runScript({
    ".menu-toggle": menuToggle,
    "#site-nav": siteNav
  });

  menuToggle.click();
  assert.equal(menuToggle.getAttribute("aria-expanded"), "true");
  assert.equal(siteNav.classList.contains("is-open"), true);

  siteNav.listeners.click({ target: new Anchor() });
  assert.equal(menuToggle.getAttribute("aria-expanded"), "false");
  assert.equal(siteNav.classList.contains("is-open"), false);
  assert.ok(document.body);
});

test("actualiza el año, la hora local y las agujas del reloj", () => {
  const year = new Element();
  const clockTime = new Element();
  const hourHand = new Element();
  const minuteHand = new Element();
  const secondHand = new Element();
  const { intervals } = runScript({
    "#current-year": year,
    "#clock-time": clockTime,
    ".clock-hand-hour": hourHand,
    ".clock-hand-minute": minuteHand,
    ".clock-hand-second": secondHand
  });

  assert.equal(year.textContent, "2026");
  assert.equal(clockTime.textContent, "13:06:07");
  assert.equal(clockTime.dateTime, "13:06:07");
  assert.equal(hourHand.style.transform, "translateX(-50%) rotate(33.5deg)");
  assert.equal(minuteHand.style.transform, "translateX(-50%) rotate(36.7deg)");
  assert.equal(secondHand.style.transform, "translateX(-50%) rotate(42deg)");
  assert.equal(intervals.length, 1);
  assert.equal(intervals[0].delay, 1000);
});
