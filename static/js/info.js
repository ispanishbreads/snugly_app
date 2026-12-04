/* =========================================================
   info.js: ONLY for info.html
   Shows the page picked by ?c= (aboutus, delivery, sayhello,
   measure, safetycare, giftoption, personalizing)
   ========================================================= */
(() => {
  const NAMES = {
    aboutus: "About us", delivery: "Delivery & returns", sayhello: "Say hello",
    measure: "How we measure", safetycare: "Safety & care",
    giftoption: "Gifting options", personalizing: "How personalizing works",
  };

  /* ---------- 1. SHOW THE RIGHT PAGE ---------- */
  const wanted = new URLSearchParams(location.search).get("c") || "aboutus";
  const sections = [...document.querySelectorAll(".page-section")];
  sections.forEach(el => el.classList.remove("active"));
  const active = document.getElementById("page-" + wanted) || document.getElementById("page-aboutus");
  active.classList.add("active");
  document.title = "snugly | " + (NAMES[active.id.replace("page-", "")] || "info");

  // links like /info?c=delivery#returns-info: jump once the page is visible
  if (location.hash) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(() => t.scrollIntoView(), 60);
  }

  /* ---------- 2. COPY BUTTONS (email, address) ---------- */
  function copy(btn, text) {
    const old = btn.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(() => { btn.textContent = "Copied!"; })
      .catch(() => { btn.textContent = "Press Ctrl+C"; })
      .finally(() => setTimeout(() => { btn.textContent = old; }, 1600));
  }
  document.querySelectorAll("[data-copy-btn]").forEach(btn =>
    btn.addEventListener("click", e => copy(e.currentTarget, e.currentTarget.dataset.copy)));

  /* ---------- 3. PERSONALIZING: name preview ---------- */
  const nameIn = document.getElementById("nameIn");
  const nameOut = document.getElementById("nameOut");
  const nameCount = document.getElementById("nameCount");
  if (nameIn && nameOut && nameCount) {
    nameIn.addEventListener("input", () => {
      nameOut.textContent = nameIn.value.trim() || "Your name";
      nameCount.textContent = nameIn.value.length + "/11";
      nameOut.classList.add("pop");
      setTimeout(() => nameOut.classList.remove("pop"), 160);
    });
  }

  /* ---------- 4. "START PERSONALIZING": go back to where you came from ---------- */
  const startBtn = document.getElementById("startBtn");
  if (startBtn) {
    startBtn.addEventListener("click", e => {
      const cameFromHere = document.referrer && new URL(document.referrer).host === location.host;
      if (cameFromHere && history.length > 1) { e.preventDefault(); history.back(); }
    });
  }
})();