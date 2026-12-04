/* =========================================================
   header.js: the snugly header, same on every page
   ========================================================= */
/* =========================================================
   header.js: the snugly header, same on every page
   ========================================================= */
(() => {
  const html = `
  <header class="header glass" id="header">
    <div class="header-left">
      <button class="link" id="shopBtn" aria-expanded="false" aria-controls="shopPanel">
        SHOP
        <svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 1l4 4 4-4"/></svg>
      </button>
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
        <input id="siteSearch" type="search" placeholder="SEARCH" aria-label="Search products" autocomplete="off">
      </label>
    </div>

    <a class="logo" href="/" aria-label="Home"><img src="/static/snugly.png" alt="snugly"></a>

    <div class="header-right">
      <a class="icon" href="/account" aria-label="Account">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5c1.5-2.5 3.2-3.5 5.5-3.5s4 1 5.5 3.5"/></svg>
      </a>
      <a class="icon" id="wishBtn" href="/account#wishlist" aria-label="Wishlist">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></svg>
        <span class="badge" id="wishBadge">0</span>
      </a>

      <button class="icon" id="bagBtn" aria-label="Bag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8a3 3 0 016 0"/></svg>
        <span class="badge" id="badge">0</span>
      </button>
      <button class="icon" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="menuPanel">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>

    <nav class="panel panel-shop glass" id="shopPanel" aria-label="Shop">
      <a href="/shopall">Shop all</a>
      <a href="/discover">Discover</a>
      <a href="/animals">Animals</a>
      <a href="/littlecharacters">Little characters</a>
    </nav>

    <nav class="panel panel-menu glass" id="menuPanel" aria-label="Menu">
      <a href="/info?c=aboutus">About us</a>
      <a href="/info?c=personalizing">Personalizing</a>
      <a href="/info?c=sayhello">Say hello</a>
      <a href="/info?c=delivery">Delivery</a>
      <a href="/info?c=delivery#returns-info">Returns</a>
    </nav>
  </header>`;

  // drops the header exactly where this <script> tag sits, right away (before shared.js runs)
  document.currentScript.insertAdjacentHTML("beforebegin", html);

    // --- SEARCH FUNCTIONALITY ---
  const searchInput = document.getElementById("siteSearch");
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
          window.location.href = `/shopall?search=${encodeURIComponent(query)}`;
        }
      }
    });
  }
})();