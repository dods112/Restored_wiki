
(function () {
  const modal = document.getElementById("modal"), box = document.getElementById("mbox");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const img = (src, size) => src ? `<img src="${encodeURI(src)}" alt="" style="width:${size}px;height:${size}px;object-fit:contain;vertical-align:middle;margin-right:8px">` : "";
  document.addEventListener("click", e => {
    if (e.target.closest("#shopx")) { modal.classList.add("hide"); return; }
    const card = e.target.closest(".npc-card");
    if (!card) return;
    e.stopImmediatePropagation();
    const name = card.querySelector("h3,h4").textContent.trim();
    const face = card.querySelector(".npc-art img");
    const npc = (typeof NPC_DATA !== "undefined" ? NPC_DATA : []).find(n => n.name === name);
    const items = NPC_SHOPS[name] || [];
    box.innerHTML = `<button class="mx" id="shopx">\u00d7</button>
      <h2>${face ? img(face.src, 90) : ""}${esc(name)}</h2>
      <p class="muted">${esc(npc ? npc.summary : "")}</p>` +
      (items.length ? items.map(it => `<div style="padding:10px 0;border-top:1px solid #ffffff22">
        ${img(it.img, 40)}<b>${esc(it.name)}</b>
        <div class="muted">${esc(it.info.join(" \u00b7 "))}</div>
        ${it.mats.map(m => `<span class="tag">${img(m.img, 22)}${esc(m.name)}</span>`).join(" ")}</div>`).join("")
      : `<p class="muted">No items listed for this NPC.</p>`);
    modal.classList.remove("hide");
  }, true);
})();
