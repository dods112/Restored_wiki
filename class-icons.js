(function () {
  const ICONS = {"Ranged":"helmet_heroes_by_category/Ranged_Weapons/Angel Wings Bow.png","Artillery":"helmet_heroes_by_category/Artillery_Weapons/Bazooka.png","Melee":"helmet_heroes_by_category/Melee_Weapons/Acidic Sword.png","Magic":"helmet_heroes_by_category/Magic_Weapons/Analytic Staff.png"};
  function apply() {
    document.querySelectorAll("a[data-cls]").forEach(a => {
      const src = ICONS[a.dataset.cls];
      if (!src || a.querySelector("img")) return;
      const name = a.textContent.split("\u2003").pop();
      const img = document.createElement("img");
      img.src = encodeURI(src);
      img.alt = "";
      img.style.cssText = "width:28px;height:28px;object-fit:contain;vertical-align:middle;margin-right:14px";
      a.replaceChildren(img, name);
    });
  }
  new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
  apply();
})();
