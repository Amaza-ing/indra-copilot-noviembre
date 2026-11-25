const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.dataset.theme !== "dark";
    document.body.dataset.theme = isDark ? "dark" : "light";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Activar tema ${isDark ? "claro" : "oscuro"}`);
    themeToggle.querySelector(".theme-toggle-icon").textContent = isDark ? "☀" : "☾";
    themeToggle.querySelector(".theme-toggle-label").textContent = isDark ? "Claro" : "Oscuro";
    if (themeColor) {
      themeColor.content = isDark ? "#171d19" : "#24352e";
    }
  });
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const clockTime = document.querySelector("#clock-time");
const clockHourHand = document.querySelector(".clock-hand-hour");
const clockMinuteHand = document.querySelector(".clock-hand-minute");
const clockSecondHand = document.querySelector(".clock-hand-second");

if (clockTime && clockHourHand && clockMinuteHand && clockSecondHand) {
  const updateClock = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const timeLabel = [hours, minutes, seconds]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");

    clockHourHand.style.transform = `translateX(-50%) rotate(${(hours % 12) * 30 + minutes * 0.5}deg)`;
    clockMinuteHand.style.transform = `translateX(-50%) rotate(${minutes * 6 + seconds * 0.1}deg)`;
    clockSecondHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
    clockTime.dateTime = timeLabel;
    clockTime.textContent = timeLabel;
  };

  updateClock();
  window.setInterval(updateClock, 1000);
}
