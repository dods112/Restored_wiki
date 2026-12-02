(function () {
  const NAMES = { Melee: "Warrior", Ranged: "Archer", Magic: "Mage", Artillery: "Cowboy", Art: "Cowboy" };

  function rename() {
    document.querySelectorAll("button").forEach(b => {
      const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const key = node.nodeValue.trim();
        if (Object.hasOwn(NAMES, key)) node.nodeValue = node.nodeValue.replace(key, NAMES[key]);
      }
    });
  }

  new MutationObserver(rename).observe(document.body, { childList: true, subtree: true, characterData: true });
  rename();
})();
