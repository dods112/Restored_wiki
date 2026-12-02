const filterInput = document.getElementById("filter");
const rows = document.querySelectorAll("[data-name]");
const emptyMsg = document.getElementById("empty");

filterInput.addEventListener("input", () => {
  const q = filterInput.value.trim().toLowerCase();
  let shown = 0;
  rows.forEach((row) => {
    const match = row.dataset.name.includes(q);
    row.hidden = !match;
    if (match) shown++;
  });
  emptyMsg.hidden = shown > 0;
});
  
document.addEventListener("error", (e) => {
  if (e.target.tagName === "IMG") e.target.classList.add("no-img");
}, true);
