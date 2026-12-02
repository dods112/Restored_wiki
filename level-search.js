(function () {
  let min = "", max = "";

  function filter() {
    document.querySelectorAll("table").forEach(table => {
      if (table.closest("#mbox, #classpop")) return;
      const head = table.rows[0];
      if (!head) return;
      const col = [...head.cells].findIndex(c => /^level\b/i.test(c.textContent.trim()));
      if (col < 0) return;

      const wrap = table.parentElement;
      let bar = wrap.previousElementSibling;
      if (!bar || !bar.classList.contains("lvl-bar")) {
        bar = document.createElement("div");
        bar.className = "lvl-bar";
        bar.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px";
        const box = (label, value, set) => {
          const i = document.createElement("input");
          i.type = "number";
          i.min = "1";
          i.placeholder = label;
          i.value = value;
          i.style.cssText = "width:140px;padding:11px 14px;border-radius:10px;border:1px solid #d6a84b66;background:#1f2d26;color:#f2efe6;font:inherit;color-scheme:dark";
          i.oninput = () => { set(i.value); filter(); };
          return i;
        };
        const a = box("Min level", min, v => min = v);
        const b = box("Max level", max, v => max = v);
        const clear = document.createElement("button");
        clear.type = "button";
        clear.textContent = "Clear";
        clear.style.cssText = "padding:11px 16px;border-radius:10px;border:1px solid #fff2;background:#1f2d26;color:#f2efe6;font:inherit;cursor:pointer";
        clear.onclick = () => { min = max = a.value = b.value = ""; filter(); };
        const count = document.createElement("span");
        count.style.opacity = ".7";
        bar.append(a, b, clear, count);
        wrap.before(bar);
      }

      let shown = 0;
      [...table.rows].slice(1).forEach(row => {
        const level = parseInt((row.cells[col]?.textContent || "").replace(/,/g, ""), 10);
        const ok = (min === "" || level >= Number(min)) && (max === "" || level <= Number(max));
        row.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      const text = min === "" && max === "" ? "" : shown + " matching";
      const count = bar.querySelector("span");
      if (count.textContent !== text) count.textContent = text;
    });
  }

  new MutationObserver(filter).observe(document.body, { childList: true, subtree: true });
  filter();
})();
