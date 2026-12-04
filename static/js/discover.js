/* =========================================================
   discover.js: ONLY for discover.html
   Needs shared.js loaded first (uses window.Snugly)
   ========================================================= */
(() => {
  const { pawIcon, isWished, bindProductGrid, tagHTML } = Snugly;

  const petIcons  = [...document.querySelectorAll(".pet-ico")];
  const petAll    = document.querySelector(".pet-all");
  const petSlider = document.getElementById("petSlider");
  const petTitle  = document.getElementById("petTitle");
  const petGrid   = document.getElementById("petGrid");

  /* ---------- 1. COMBINE PRODUCTS ---------- */
  const allProducts = [
    ...(window.SnuglyAnimals || []),
    ...(window.SnuglyLC || [])
  ];

  const MOODS = {
    "Birthday":      ["CAKE", "BASHFUL BUNNY", "FLOWERS", "CINNAMON BUN"],
    "Just Because":  ["WOOLLY LAMB", "RICKY RAIN FROG", "PEANUT", "PEANUT PENGUIN"],
    "Space":         ["SUN", "COMET", "SPACE DOG", "DRAGON"],
    "Get Well Soon": ["AMUSEABLE COFFEE", "BARTHOLOMEW BEAR", "WOOLLY LAMB", "JACK CAT", "CINNAMON BUN"],
    "Cozy":          ["CINNAMON BUN", "PERTA SNOW BOOT", "BARTHOLOMEW BEAR", "JACK CAT"],
    "Fantasy":       ["DRAGON", "COMET", "ROCKLETON", "SUN"],
    "Nature":        ["FLOWERS", "PLANT", "RICKY RAIN FROG", "KELI PELICAN"],
    "Sports":        ["BASKETBALL", "FOOTBALL", "TENNIS BALL"],
  };

  // Attach moods to each product (case-insensitive match)
  const products = allProducts.map(p => {
    const upperName = p.name.toUpperCase(); 
    return {
      ...p,
      moods: Object.keys(MOODS).filter(m => MOODS[m].includes(upperName))
    };
  }).filter(p => p.moods.length > 0);

  /* ---------- 2. CARD TEMPLATE ---------- */
  function cardHTML(p, i) {
    const on = isWished(p.name);
    
    // Kung walang href, gawan natin ng automatic link base sa pangalan
    // (e.g., "BASHFUL BUNNY" -> "/product?id=bashfulbunny")
    let targetLink = p.href;
    if (!targetLink) {
      const cleanName = p.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      // Kung galing sa littlecharacters (may cat), /lcproduct?c=. Kung animals, /product?id=.
      targetLink = p.cat ? `/lcproduct?c=${cleanName}` : `/product?id=${cleanName}`;
    }

    return `
    <article class="acard glass" tabindex="0" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}" style="--i:${i}" onclick="window.location.href='${targetLink}'">
      <span class="atag">${tagHTML(p.tag)}</span>

      <div class="afig">
        <img src="${p.img}" alt="${p.name}" loading="lazy" draggable="false">
      </div>

      <div class="abody">
        <div class="arow">
          <div>
            <b class="aname">${p.name}</b>
            <span class="aprice">${p.price}</span>
          </div>
          <button class="wish${on ? " is-on" : ""}" type="button" data-name="${p.name}" aria-pressed="${on}" aria-label="Add ${p.name} to wishlist" onclick="event.stopPropagation()">
            <span>${on ? "added to wishlist" : "add to wishlist"}</span>${pawIcon}
          </button>
        </div>

        <div class="adesc">
          <div class="adesc-in">
            <p>${p.desc || "A cute little friend."}</p>
            <ul class="afacts">${(p.facts || []).map(f => `<li>${f}</li>`).join("")}</ul>
            <button class="addbag" type="button" onclick="event.stopPropagation()"><span>ADD TO BAG</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }
  /* ---------- FILTER + SORT ---------- */
  const PER_PAGE = 12;
  const state = { tab: null, sizes: new Set(), personalize: false, wished: false, sort: "featured", page: 1 };
  const priceNum = p => typeof p.price === "number" ? p.price : +p.price.replace(/[^\d.]/g, "");
  const sizeOf   = p => (p.facts[0].match(/^\w+/) || [""])[0];
  const sorters  = {
    featured: null,
    az:   (a, b) => a.name.localeCompare(b.name),
    za:   (a, b) => b.name.localeCompare(a.name),
    low:  (a, b) => priceNum(a) - priceNum(b),
    high: (a, b) => priceNum(b) - priceNum(a),
  };

  const countEl = document.getElementById("petCount");
  const fCount  = document.getElementById("fCount");

  function filtersOn() { return state.sizes.size + (state.personalize ? 1 : 0) + (state.wished ? 1 : 0); }

  function visibleProducts() {
    let list = products.filter(p =>
      (!state.tab || p.moods.includes(state.tab)) &&
      (!state.sizes.size || state.sizes.has(sizeOf(p))) &&
      (!state.personalize || /personalize/i.test(p.tag)) &&
      (!state.wished || isWished(p.name)));
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  const pager = document.getElementById("petPager");

  function renderPager(pages) {
    pager.hidden = pages <= 1;
    if (pages <= 1) { pager.innerHTML = ""; return; }
    const p = state.page;
    pager.innerHTML =
      `<button class="pg pg-nav" type="button" data-page="${p - 1}" ${p === 1 ? "disabled" : ""}><span>Previous</span></button>` +
      Array.from({ length: pages }, (_, k) => k + 1).map(n =>
        `<button class="pg" type="button" data-page="${n}" aria-label="Page ${n}" ${n === p ? 'aria-current="page"' : ""}><span>${n}</span></button>`).join("") +
      `<button class="pg pg-nav" type="button" data-page="${p + 1}" ${p === pages ? "disabled" : ""}><span>Next</span></button>`;
  }

  function render(keepPage) {
    if (!keepPage) state.page = 1;
    const list  = visibleProducts();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page  = Math.min(state.page, pages);
    const shown = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    petGrid.innerHTML = list.length
      ? shown.map(cardHTML).join("")
      : `<p class="pet-empty">${!filtersOn() && state.tab ? `No ${state.tab.toLowerCase()} yet. Check back soon!` : "No friends match those filters. Try clearing one."}</p>`;
    countEl.textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
    fCount.textContent = filtersOn();
    fCount.hidden = !filtersOn();
    renderPager(pages);
  }

  pager.addEventListener("click", e => {
    const b = e.target.closest(".pg");
    if (!b || b.disabled) return;
    state.page = +b.dataset.page;
    render(true);
    document.querySelector(".pet-bar").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const filterBtn   = document.getElementById("filterBtn");
  const filterPanel = document.getElementById("filterPanel");
  filterBtn.addEventListener("click", () => {
    const open = filterPanel.classList.toggle("is-open");
    filterBtn.setAttribute("aria-expanded", open);
  });
  filterPanel.addEventListener("click", e => {
    const chip = e.target.closest(".fchip");
    if (chip) {
      const type = chip.dataset.filter;
      let on;
      if (type === "size") {
        on = !state.sizes.has(chip.dataset.value);
        on ? state.sizes.add(chip.dataset.value) : state.sizes.delete(chip.dataset.value);
      } else { state[type] = !state[type]; on = state[type]; }
      chip.setAttribute("aria-pressed", on);
      render();
    } else if (e.target.closest("#fClear")) {
      state.sizes.clear(); state.personalize = false; state.wished = false;
      filterPanel.querySelectorAll(".fchip").forEach(c => c.setAttribute("aria-pressed", "false"));
      render();
    }
  });

  const sortBtn  = document.getElementById("sortBtn");
  const sortMenu = document.getElementById("sortMenu");
  const setSortOpen = open => { sortMenu.classList.toggle("is-open", open); sortBtn.setAttribute("aria-expanded", open); };
  sortBtn.addEventListener("click", e => { e.stopPropagation(); setSortOpen(!sortMenu.classList.contains("is-open")); });
  sortMenu.addEventListener("click", e => {
    const o = e.target.closest("[data-sort]");
    if (!o) return;
    state.sort = o.dataset.sort;
    sortMenu.querySelectorAll("[data-sort]").forEach(b => b.setAttribute("aria-selected", b === o));
    setSortOpen(false);
    render();
  });
  document.addEventListener("click", e => { if (!e.target.closest(".pet-sort")) setSortOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setSortOpen(false); });

  bindProductGrid(petGrid);

  petGrid.addEventListener("click", e => {
    if (!matchMedia("(hover: none)").matches) return;
    if (e.target.closest("button")) return;
    const card = e.target.closest(".acard");
    if (!card) return;
    const isOpen = card.classList.contains("is-open");
    if (isOpen && card.querySelector(".alink")) return;
    e.preventDefault();
    petGrid.querySelectorAll(".acard.is-open").forEach(c => c.classList.remove("is-open"));
    card.classList.toggle("is-open", !isOpen);
  });

    petGrid.addEventListener("click", e => {
    if (e.target.closest("button, a")) return;
    if (matchMedia("(hover: none)").matches) return;
    const card = e.target.closest(".acard");
    const link = card && card.querySelector(".alink");
    if (link) location.href = link.href;
  });

  /* ---------- BANNERS ---------- */
  const BANNER_DEFAULT = "/static/discover/discover-banner.png";
  const bannerLayers = [document.getElementById("bannerA"), document.getElementById("bannerB")];
  let bannerFront = 0, bannerToken = 0, bannerNow = BANNER_DEFAULT;
  const bannerFor = tab => tab ? `/static/discover/banner-${tab.toLowerCase().replace(/[^a-z]/g, "")}.png` : BANNER_DEFAULT;

  function setBanner(tab) {
    const token = ++bannerToken;
    const show = src => {
      if (token !== bannerToken || src === bannerNow) return;
      const back = bannerLayers[1 - bannerFront], front = bannerLayers[bannerFront];
      back.src = src;
      back.classList.add("is-on");
      front.classList.remove("is-on");
      bannerFront = 1 - bannerFront;
      bannerNow = src;
    };
    const want = bannerFor(tab), probe = new Image();
    probe.onload  = () => show(want);
    probe.onerror = () => show(BANNER_DEFAULT);
    probe.src = want;
  }

  /* ---------- 3. MOOD TABS ---------- */
  function movePetSlider() {
    const on = document.querySelector(".pet-ico.is-on") || petAll;
    const x  = Math.max(0, on.offsetLeft - 10);
    petSlider.style.setProperty("--x", x + "px");
    petSlider.style.setProperty("--w", (on.offsetLeft + on.offsetWidth + 10 - x) + "px");
    petSlider.classList.toggle("is-left", x === 0);
  }

  function selectPet(btn) {
    petIcons.forEach(b => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
    });
    petAll.classList.toggle("is-on", !btn);
    petTitle.textContent = btn ? btn.dataset.title : "Discover";
    movePetSlider();
    state.tab = btn ? btn.dataset.title : null;
    setBanner(state.tab);
    render();
  }

  petIcons.forEach(b => b.addEventListener("click", () => selectPet(b.classList.contains("is-on") ? null : b)));
  petAll.addEventListener("click", () => selectPet(null));

  render();
  movePetSlider();

  const slug = s => s.toLowerCase().replace(/[^a-z]/g, "");
  const fromHash = petIcons.find(b => slug(b.dataset.title) === slug(location.hash.slice(1)));
  if (fromHash) selectPet(fromHash);
  addEventListener("resize", movePetSlider);
  if (document.fonts) document.fonts.ready.then(movePetSlider);
})();