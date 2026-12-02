(function () {
  const COIN = encodeURI("helmet_heroes_by_category/Armors/Coin.png");

  function addCoins() {
    document.querySelectorAll("#mbox *").forEach(el => {
      if (el.children.length) return;
      const m = el.textContent.match(/^\s*Buy:\s*(\d[\d,]*)\s*$/);
      if (!m) return;
      const img = document.createElement("img");
      img.src = COIN;
      img.alt = "coins";
      img.style.cssText = "width:18px;height:18px;object-fit:contain;vertical-align:-4px;margin:0 4px";
      el.replaceChildren("Buy: " + m[1], img);
    });
  }

  new MutationObserver(addCoins).observe(document.body, { childList: true, subtree: true });
  addCoins();
})();
