(function () {
  const RAW = {"Wood Man Steve": "Deep Forest, next to the portal to Craftman Falls", "Craftman": "Craftman Falls", "Scott": "Craftman Falls", "Albert": "Brick Dungeon", "Alfred": "Palm Forest", "Alpipa": "Death Valley", "Andrew": "Mushroom Village", "Anoop": "Heath's Training Ground", "Arny": "Tropical Beach", "Barbara": "Arena Entrance", "Ben": "Mushroom Alley", "Bert": "Craftman Falls", "Betty": "Fishing Fort", "Billbert": "Geraldo's Food", "Brody": "Mushroom Village", "Butch": "Tropical Beach", "Carter": "Carter's Coconuts", "Chad": "High Greens", "Chance": "Pablo's House", "Chris": "Mushroom Village Hotel", "Christy": "Pet Adoption District", "Clark": "Beach Stretch", "Cleveland": "Mushroom Village", "Craft-Man": "Craftman Falls", "Dan": "Heated Stones", "Derek": "Blue Shroom Den", "Donald": "Aqualantis", "Gary": "Carter's Coconuts", "Gordon": "Windmill Top", "Hambone": "Mushroom Village", "Hamlet": "Toxic Jungle", "Heath": "Heath's Training Ground", "Hubert": "Heated Stones", "Jim Sanders": "High Greens", "Jimmy": "Cold Front", "Joshua": "High Greens", "Kyle Anderson": "Fairyville", "Lamar": "Aqualantis", "Lewis": "Mushroom Library", "Lottery Man": "Snowy Flats", "Mad Ricky": "Haunted Woods", "Margret": "Snowy Flats", "Markus": "Petropolis", "Martin": "Petropolis", "Michael": "Windmill Top", "Milton": "Aqualantis", "Ned": "Craftman Falls", "Nicolas": "Petropolis", "Philbert": "Lavastone Trench", "R.J.": "Hall of Fame", "Ralph": "Wooden Plains", "Rebecca": "Viper's Shop", "Ricardo": "Ricardo's House", "Rita": "Windy Ridge", "Ronald": "Wooden Plains", "Sales Man": "Heath's Corner", "Sam Shoe": "Tropical Beach", "Shane Shield": "Shane Shield's House", "Sneed": "Long Dungeon", "Snoop": "Fairyville", "Susan": "Fairyville", "Tanner": "Petropolis", "Tanya": "Pablo's House", "Ted": "Petropolis", "Tiberius": "Arena Entrace", "Travis": "Snowy Flats", "Val": "Petropolis", "Viper": "Robo City", "Wallace": "Pablo's House", "Wayne": "Fairyville", "William": "Wooden Plains", "Wilson": "Elandra Flatts", "Bobby": "(#52) Bartholomew's Shop", "Toddwell": "(#145) Cloud Fort|service = Shop}}"};
  const norm = t => String(t).toLowerCase().replace(/[^a-z0-9]/g, "");
  const LOC = {};
  Object.keys(RAW).forEach(k => { LOC[norm(k)] = RAW[k]; });

  const css = document.createElement("style");
  css.textContent = `
    .ng-face{cursor:pointer}
    .ng-face:hover{border-color:#d6a84b!important}
    #locpop{position:fixed;inset:0;z-index:100000;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px}
    #locpop>div{width:min(420px,100%);padding:24px;border-radius:24px;border:1px solid #d6a84b88;background:#1f2d26;color:#f2efe6;text-align:center}
    #locpop img{max-width:100%;height:180px;object-fit:contain}
    #locpop h2{color:#d6a84b;margin:10px 0}
    #locpop button{margin-top:16px;padding:8px 20px;border-radius:10px;border:1px solid #fff3;background:#17211d;color:#fff;cursor:pointer}
  `;
  document.head.append(css);
  const close = () => document.getElementById("locpop")?.remove();

  document.addEventListener("click", e => {
    const face = e.target.closest(".ng-face");
    if (!face) return;
    close();
    const name = face.textContent.trim();
    const back = document.createElement("div");
    back.id = "locpop";
    back.innerHTML = `<div><h2></h2><small>LOCATION</small><p><b></b></p><button type="button">Close</button></div>`;
    back.querySelector("h2").textContent = name;
    back.querySelector("b").textContent = LOC[norm(name)] || "Location not added yet";
    const img = face.querySelector("img");
    if (img && img.naturalWidth) back.firstChild.prepend(img.cloneNode());
    back.onclick = ev => { if (ev.target === back || ev.target.closest("button")) close(); };
    document.body.append(back);
  });
  window.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();