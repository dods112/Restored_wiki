(function () {
  const list = typeof NPC_DATA !== "undefined" ? NPC_DATA : [];
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const short = s => s && s.length > 140 ? s.slice(0, 137) + "..." : s;

  TABS.push(["npcs", "NPCs"]);
  NAVIMG.npcs = ["NPCs", "Albert"];

  PAGES.npcs = () => head("NPCs", "Characters you can meet in Helmet Heroes.") +
    `<div class="sec"><h2>NPCs (${list.length})</h2><div class="grid">` +
    list.map(n => `<div class="card"><h4>${esc(n.name)}</h4><p class="muted">${esc(short(n.summary))}</p></div>`).join("") +
    `</div></div>`;

  render();
})();
