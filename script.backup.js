const COIN=`<img class="coin-img" src="helmet_heroes_by_category/Artillery_Weapons/Coin.png" alt="">`;const IMG_DIR="helmet_heroes_by_category/";

/* ELEGANT ICONS: Dual-tone / layered SVG paths */
const IC={
 home:'<path d="M3 11l9-8 9 8" stroke-width="2.5"/><path d="M5 10v10h5v-6h4v6h5V10" opacity="0.6" stroke-width="2"/>',
 crafting:'<path d="M14 4l6 6-3 3-6-6z" stroke-width="2.5"/><path d="M11 9l-8 8 4 4 8-8" opacity="0.6" stroke-width="2"/>',
 chopping:'<path d="M13 3c4 0 7 2 8 6l-5 2-5-5z" stroke-width="2.5"/><path d="M12 8L4 21" opacity="0.6" stroke-width="2"/>',
 fishing:'<path d="M2 12c3-5 9-6 13-3l6-3v12l-6-3c-4 3-10 2-13-3z" stroke-width="2.5"/><circle cx="8" cy="11" r="1.5" fill="currentColor" stroke="none"/>',
 pets:'<circle cx="5.5" cy="11" r="2" stroke-width="2.5"/><circle cx="9.5" cy="6" r="2" stroke-width="2.5"/><circle cx="14.5" cy="6" r="2" stroke-width="2.5"/><circle cx="18.5" cy="11" r="2" stroke-width="2.5"/><path d="M12 12c-3 0-6 3-6 6 0 2 2 2 4 1 1-.5 3-.5 4 0 2 1 4 1 4-1 0-3-3-6-6-6z" opacity="0.6" stroke-width="2"/>',
 weapons:'<path d="M14 3h7v7L10 21l-7-7z" stroke-width="2.5"/><path d="M5 19l-2 2" opacity="0.6" stroke-width="2"/>',
 search:'<circle cx="11" cy="11" r="7" stroke-width="2.5"/><path d="M21 21l-5-5" stroke-width="2"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6" stroke-width="2.5"/>',
 armor:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" stroke-width="2.5"/><path d="M12 7v8" opacity="0.6" stroke-width="2"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" stroke-width="2.5"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z" stroke-width="2.5"/>',
 close:'<path d="M6 6l12 12M18 6L6 18" stroke-width="2.5"/>',
 link:'<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5" stroke-width="2.5"/><path d="M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5" opacity="0.6" stroke-width="2"/>',
 book:'<path d="M4 4h9a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4z" stroke-width="2.5"/><path d="M20 4v12" opacity="0.6" stroke-width="2"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3" stroke-width="2.5"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" opacity="0.6" stroke-width="2"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" opacity="0.3" stroke-width="2"/>'
};
/* Added drop-shadow to make icons feel more etched/elegant */
const ICON_SVG=(n,c="")=>`<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 1px 1px rgba(0,0,0,0.5));">${IC[n]}</svg>`;

/* =====================================================
   DATA (Unchanged)
   ===================================================== */
const NPCS=[
 {name:"Wood Man Steve",loc:"Deep Forest, next to the portal to Craftman Falls",job:"Crafts weapons for Cowboys. Also sells refined logs."},
 {name:"Jerry",loc:"Craftman Falls",job:"Crafts armor for Warriors, Mages and Archers."},
 {name:"Scott",loc:"Craftman Falls",job:"Crafts armor for Cowboys and weapons for Warriors, Mages and Archers."},
 {name:"Wood Man Tim",loc:"Pablo's House",job:"Sells refined logs."}
];

const LOGS=[
 ["Palm Tree Log","Palm Trees","Palm Tree Wood","Divine, Enforcer, Atomic Legs, Mystical Tribal, Ghillie Armor/Legs, Ultra Helmet"],
 ["Red Mushroom Log","Red Mushrooms","Red Mushroom Cube","Divine, Atomic Helmet, Atomic Suit"],
 ["Weeping Willow Log","Weeping Willows","Willow Wood","Mithril, Enforcer, Atomic Legs, Prey Legs, Ultra Legs"],
 ["Blue Mushroom Log","Blue Mushrooms","Blue Mushroom Cube","Mithril, Hydro Tech, Spellbound Helmet"],
 ["Dead Tree Log","Dead Trees","Junk Wood","Phantom, Mithril Shield, Atomic Suit, Prey Legs"],
 ["Goof Tree Log","Goof Trees","Colored Wood","Divine, Mystical Tribal Mask/Armor, Spellbound Armor"],
 ["Chestnut Tree Log","Chestnut Trees","Chestnut Wood","Enforcer, Phantom Staff, Mithril Shield, Atomic Helmet, Cyro Armor"],
 ["Pine Tree Log","Pine Trees","Pine Block","Enforcer, Atomic Legs, Cyro Legs, Spellbound Armor, Ultra Legs"],
 ["Snowy Tree Log","Snowy Trees","Snow Covered Wood","Frozen Mithril Axe, Hydro Tech Legs, Cyro, Spellbound Legs, Wrangler Legs, Ultra Armor"],
 ["Robot Tree Log","Robot Trees","Robot Bar","Mithril, Frozen Mithril Axe, Mithril Shield, Hydro Tech, Cyro Helmet"],
 ["Purple Tree Log","Purple Trees","Purple Sheet Wood","Phantom Hood, Robe, Pants, Wand and Staff"],
 ["Jungle Tree Log","Jungle Trees","Jungle Wood","Phantom Hood/Robe/Pants, Mystical Tribal Armor/Legs"],
 ["Tropical Tree Log","Tropical Trees","Stacked Wood","Divine, Hydro Tech Helmet, Prey, Wrangler Armor, Ghillie Helmet"],
 ["Thorn Tree Log","Thorn Trees","Thorn Wood","Mithril, Enforcer, Wrangler Legs, Spellbound Legs"],
 ["Maple Tree Log","Maple Trees","Maple Wood","Atomic, Mystical Tribal Mask, Wrangler, Ghillie Helmet"],
 ["Cloud Tree Log","Cloud Trees","Cloud Tree Wood","God Helmet, God Legs, Angelic Armor, God Blade, Angelic Bow"]
].map(a=>({name:a[0],drops:a[1],refined:a[2],uses:a[3]}));

const RECIPES=[
 ["Wood Man Steve","Enforcer Gun",5050000,"Glopper:9"],
 ["Jerry","Mithril Helmet",5600000,"Blue Mushroom Cube:2|Willow Wood:4|Robot Bar:6|Thorn Wood:6|Iron Minnow:4|Shiny Metal Guppy:2"],
 ["Jerry","Mithril Armor",4100000,"Blue Mushroom Cube:3|Willow Wood:2|Robot Bar:4|Thorn Wood:5|Iron Minnow:3|Metal Guppy:6"],
 ["Jerry","Mithril Legs",4700000,"Blue Mushroom Cube:1|Willow Wood:7|Robot Bar:3|Thorn Wood:4|Shiny Iron Minnow:1|Metal Guppy:4"],
 ["Jerry","Phantom Hood",4100000,"Purple Sheet Wood:7|Jungle Wood:2|Junk Wood:5|Dark Reaper:2|Pumphin:5"],
 ["Jerry","Phantom Robe",3900000,"Purple Sheet Wood:5|Jungle Wood:4|Junk Wood:4|Dark Reaper:3|Pumphin:2"],
 ["Jerry","Phantom Pants",3600000,"Purple Sheet Wood:10|Jungle Wood:1|Junk Wood:2|Dark Reaper:2|Pumphin:2"],
 ["Jerry","Divine Helmet",5100000,"Palm Tree Wood:4|Red Mushroom Cube:3|Colored Wood:6|Stacked Wood:2|Shiny Lion Fish:1"],
 ["Jerry","Divine Armor",3800000,"Palm Tree Wood:3|Red Mushroom Cube:5|Colored Wood:2|Stacked Wood:4|Lion Fish:6"],
 ["Jerry","Divine Legs",3650000,"Palm Tree Wood:1|Red Mushroom Cube:5|Colored Wood:7|Stacked Wood:1|Hairloom:3|Hertle:3"],
 ["Scott","Enforcer Helmet",3800000,"Thorn Wood:3|Pine Block:4|Chestnut Wood:3|Willow Wood:2|Palm Tree Wood:4|Mud Fish:5"],
 ["Scott","Enforcer Armor",4055000,"Thorn Wood:2|Pine Block:5|Chestnut Wood:6|Willow Wood:1|Palm Tree Wood:3|Mud Fish:6"],
 ["Scott","Enforcer Legs",3850000,"Thorn Wood:1|Pine Block:6|Chestnut Wood:2|Willow Wood:6|Palm Tree Wood:2|Mud Fish:2"],
 ["Scott","Frozen Mithril Axe",6400000,"Snow Covered Wood:6|Robot Bar:2|Snow Fish:5|Ice Fish:2|Shiny Ice Fish:2"],
 ["Scott","God Dagger",3100000,"Shiny Sliver:2"],
 ["Scott","Phantom Wand",2600000,"Puffer:4|Shiny Shroom Serpent:1|Stagnant Scum:1|Purple Sheet Wood:5"],
 ["Scott","Phantom Staff",3700000,"Purple Sheet Wood:5|Puffer:4|Chestnut Wood:1|Shiny Puffer:1"],
 ["Scott","Divine Bow",3550000,"Pootnick:6|Puffer:3"],
 ["Scott","Mithril Shield",4000000,"Junk Wood:1|Chestnut Wood:3|Robot Bar:4|Mushroom Coy:1"]
].map(a=>({name:a[1],npc:a[0],cost:a[2],mats:a[3].split("|").map(m=>{const p=m.split(":");return [p[0],+p[1]]})}));

const RAR={C:"Common",U:"Uncommon",R:"Rare"};
const FISH=("Sliver|356|4|C|+1 Range|102|36;Puffer|389|6|C|+1 Power|172|60;Swerm|365|4|C|+1 Artillery|110|39;Shroomer|337|5|C|+1 Magic|108|38;Mufungi|421|8|C|+1 Magic|260|91;Mushroom Coy|517|19|R|+3 Magic, +1 Artillery|742|260;Shroom Serpent|523|19|R|+2 Magic|727|254;Furry Feen|409|5|C|+1 Artillery|152|53;Hairloom|437|9|C|+1 Artillery|285|100;Hertle|443|12|U|+1 Artillery|405|142;Plant Fungus|430|11|U|+1 Range|360|126;Lion Fish|550|21|R|+2 Artillery|828|290;Stagnant Scum|539|19|R|+1 Range|767|268;Spud|356|4|C|+1 Power|102|36;Flipper|406|7|C|+1 Power|207|72;Coconut Fish|469|15|U|+1 Artillery|522|183;Pumpkin Shell Fish|454|8|C|+1 Power|272|95;Pumphin|478|14|U|+2 Power|500|175;Clipper|365|4|C|+1 Range|110|39;Pootnick|430|6|C|+1 Artillery|188|66;Root Fish|517|14|U|+1 Artillery|533|187;Mud Fish|418|6|C|+1 Artillery|192|67;Glopper|433|8|C|+1 Artillery|262|92;Plant Bacteria|436|10|C|+1 Range|191|67;Omate|527|18|U|+1 Artillery, +1 Range|702|246;Greenspot|530|20|R|+2 Range|765|268;Snow Fish|445|8|C|+1 Magic|260|91;Ice Fish|488|13|U|+1 Magic|490|172;Metal Guppy|460|6|C|+1 Power|200|70;Iron Minnow|464|9|C|+1 Power|307|107;Peep Fish|436|7|C|+1 Power|212|74;Sharktooth|538|20|R|+2 Power|778|272;Glowshine|535|20|R|+1 Power, +1 Magic|777|272;Subordinate|628|25|R|+3 Power, +1 Magic|1072|375;Dark Tadpole|476|6|C|+1 Power|215|75;Evil Pupe|512|13|C|+1 Power, +1 Magic|475|166;Dark Toad|500|11|C|+1 Power|405|142;Dark Reaper|598|24|R|+2 Power, +2 Magic|982|344;Beholder Guppy|467|11|U|+1 Power|539|189;Krimper|542|16|R|+2 Power|786|275;Lava Spud|505|6|C|+1 Power|268|94;Lava Reef Fish|437|6|C|+1 Power|268|94;Flame Coy|400|8|U|+2 Power|372|130")
 .split(";").map(s=>{const a=s.split("|");return {name:a[0],heal:+a[1],xp:+a[2],rar:a[3],shiny:a[4],cost:+a[5],value:+a[6]}});

const PETS=("Tebra|Tebroni|Tebrumpt|1|4|16|2|4|No|200000|Full attack, Full power attack, Half loot/half attack;Marshy|Marshruto|Marshraptor|1|6|23|3|1|No|275000|Full power attack, Full attack, Full defense;Baby Bounce|Boopis|Boopular|1|2|10|1|2|No|150000|Full loot, Half loot/half attack, 25% loot/75% attack;Petri|Petruski|Pengman|1|3|21|1|4|No|170000|Full loot, Half loot/half attack, 25% loot/75% attack;Gibler|Goncho|Gobakhan|1|13|58|6|2|Yes|290000|Full defense, Full attack, Mount;Fisky|Frawn|Fritterz|1|6|25|3|7|No|310000|Quick attack, Full loot, Increase luck (Mount in 3rd form);Roblost|Technotron|Robotix|2|4|19|9|4|No|305000|Full power attack, Full attack, Full defense;Pumpman|Pumperoni|Jackopump|2|3|18|6|2|No|175000|Full defense, Half defense/half attack, Full attack;Chippy|Charpo|Charnatto|2|3|19|2|4|No|200000|Full attack, 25% loot/75% attack, Increase luck;Thumper|Chesterz|Rabeeto|2|6|33|4|5|Yes|195000|Quick attack, Full loot, Mount;Nooter|Pablet|Narito|2|4|30|3|4|No|362500|Full attack, Booster, Increase player dex;Gobloid|Spooker|Aparashee|2|2|11|1|6|No|180000|Full power attack, Full attack, Increase luck;Ritardo|Odiot|Moronicus|2|10|42|4|1|No|280000|Full extreme attack, Full power attack, Full attack;Ozich|Ozark|Ozacode|2|15|31|4|5|No|300000|Increase player dex, Quick attack, Full attack;Topper|Teemore|Tarma|2|6|40|4|3|No|187500|Full attack, Booster, Half defense/half attack;Bunyan|Pallock|Frinshaw|2|6|15|5|2|No|275000|Full defense, Half defense/half attack, Booster (Mount in 3rd form);Quackster|Quackman|Quarbler|2|4|42|1|4|Yes|180000|Increase player dex, Increase luck, Mount;Dwimplepike|Rexosaur|Thornotaur|3|15|33|9|2|No|235000|Full attack, Full power attack, Half loot/half attack;Squatch|Yeterz|Abomino|3|7|20|3|4|No|327500|Full extreme power attack, Full attack, Half loot/half extreme attack;Stalkling|Night Terror|Stalker Jr|3|19|54|6|3|No|350000|Full extreme power attack, Full power attack, Half loot/half extreme attack")
 .split(";").map(s=>{const a=s.split("|");return {name:a[0],evo2:a[1],evo3:a[2],floor:+a[3],power:+a[4],hp:+a[5],def:+a[6],dex:+a[7],ride:a[8]==="Yes",price:+a[9],modes:a[10]}});

/* WEAPONS */
function parseMoney(s){
  if(s==null) return null;
  s=String(s).trim();
  if(s===""||s==="N/A"||s==="-") return null;
  const m=s.match(/([\d,]+)/);
  if(!m) return null;
  return +m[1].replace(/,/g,"");
}
function parseCost(s){
  if(!s) return null;
  if(s.includes("plus Materials")) return null;
  if(s.includes("Ticket")) return null;
  return parseMoney(s);
}
function splitSpecial(sp){
  if(!sp||sp==="-") return [];
  const tags=[];
  const f=sp.match(/Fire Damage \+(\d+)/); if(f) tags.push(["fire","Fire +"+f[1]]);
  const i=sp.match(/Ice Damage \+(\d+)/); if(i) tags.push(["ice","Ice +"+i[1]]);
  const s=sp.match(/Shock Damage \+(\d+)/); if(s) tags.push(["shock","Shock +"+s[1]]);
  return tags;
}
function mkWeapon(name,cat,folder,lvl,dmg,special,reach,two,costRaw,valueRaw,shop,extraMats,extraCost){
  return {
    name, cat, folder, lvl: isNaN(+lvl) ? null : +lvl,
    dmg: dmg ? String(dmg).replace(/\s*-\s*/,"-") : null,
    special: (special && special !== "-") ? special : "",
    reach: isNaN(parseFloat(reach)) ? null : +parseFloat(reach),
    two: two === "Yes",
    cost: extraCost != null ? extraCost : parseCost(costRaw),
    costRaw: costRaw || "",
    value: valueRaw ? parseMoney(valueRaw) : null,
    shop: (shop && shop !== "-" && shop !== "N/A") ? shop : (extraMats ? "Craft" : null),
    mats: extraMats || null,
    rpm: null
  };
}

const MELEE_RAW=[
 ["Stick",1,"2-5","-","2","No","N/A","17","-"],["Big Stick",1,"3-7","-","3","No","N/A","26","-"],["Red Plastic Sword",1,"5-9","-","2.6","No","110","38","Sales Man"],["Blue Plastic Sword",2,"7-11","-","3.2","No","170","59","Sales Man"],["Plastic Saber",3,"6-13","-","3.3","No","240","84","Sales Man"],["Sickle",3,"10-17","-","2.1","No","500","175","Sales Man"],["Hammer",4,"8-18","-","2.4","No","480","168","Sales Man"],["Fishing Pole",4,"11-16","-","4","Yes","700","244","Milton"],["Bronze Dagger",4,"12-16","-","2","No","470","164","Sales Man"],["Bone",4,"9-19","-","3.1","No","N/A","227","-"],["Sai",5,"13-20","-","2.9","No","800","280","Anoop"],["Wooden Bat",5,"11-23","-","3.1","No","720","251","Carter"],["Meat Cleaver",5,"15-22","-","2.3","No","810","283","Snoop"],["Short Sword",6,"16-22","-","2.7","No","800","280","Carter"],["Fireman Hatchet",7,"14-26","-","2.9","No","1,000","350","Anoop"],["Umbrella",8,"10-32","-","3.8","No","1,800","630","Rita"],["Machete",9,"20-30","-","3","No","1,850","647","Carter"],["Claw",600,"320-360","Fire, Shock, Ice Damage +50 each","2.5","No","N/A","700","-"],["Sledgehammer",11,"21-46","-","3.4","Yes","2,800","979","Carter"],["Rusty Scimitar",12,"24-34","-","3.2","No","2,700","944","Carter"],["Log Splitting Axe",12,"28-40","-","3.5","Yes","3,100","1,085","Carter"],["Pickaxe",12,"29-47","-","3.3","Yes","3,300","1,155","Carter"],["Sythe",12,"35-50","-","3.9","Yes","4,200","1,470","Alpipa"],["Wooden Spear",14,"36-49","-","4.3","Yes","4,900","1,715","Tiberius"],["Single Battle Axe",17,"21-39","-","3","No","3,600","1,260","Alpipa"],["Chunk Mace",19,"22-44","-","3.5","No","5,500","1,924","Snoop"],["Teardrop Blade",21,"49-75","-","4.2","Yes","9,900","3,465","Alpipa"],["Two Handed Mace",23,"44-85","-","4.4","Yes","12,000","4,200","Snoop"],["Skull Spear",24,"54-77","-","4.9","Yes","12,500","4,375","Tiberius"],["Halberd",31,"61-90","-","5.7","Yes","24,000","8,400","Alpipa"],["Mega Sword",40,"87-130","-","5.5","Yes","48,000","16,800","Snoop"],["Death Bringer",46,"97-135","-","4.9","Yes","55,000","19,250","Alpipa"],["Guardians Warhammer",49,"89-160","-","4.3","Yes","59,000","20,650","Alpipa"],["Demons Fury",50,"47-81","Fire Damage +11","4.4","No","40,000","14,000","Wallace"],["Ice Hammer",52,"45-88","Ice Damage +13","3.6","No","48,000","16,800","Wallace"],["Captains Rapier",58,"85-97","-","4.7","No","63,000","22,050","Wallace"],["Ancient Battle Axe",56,"61-101","-","3.8","No","55,000","19,250","Wallace"],["Electric Katana",60,"93-140","Shock Damage +20","7.1","Yes","86,000","30,099","Wallace"],["Axe of Minions",65,"110-162","-","4.6","Yes","82,000","28,699","Wallace"],["Chainsaw",70,"70-120","-","1.5","Yes","0","0","Payvault"],["Electric Infuriator",70,"80-100","Shock Damage +15","4","No","90,000","31,499","Wallace"],["Light Sword",75,"101-117","-","4.3","No","110,000","38,500","Sneed"],["Ice Blade of Gods",77,"113-155","Ice Damage +27","5.5","Yes","125,000","43,750","Wallace"],["Barbarian Axe of Fire",79,"110-165","Fire Damage +30","5.2","Yes","161,000","56,350","Wallace"],["Single Hatred Blade",83,"95-128","-","3.9","No","143,000","50,050","Sneed"],["Reapers Scythe",86,"150-198","-","4.8","Yes","186,000","65,099","Wallace"],["Blade of Hatred",90,"154-203","-","4.9","Yes","220,000","77,000","Sneed"],["Dino Blade",96,"161-210","-","4.9","Yes","265,000","92,750","Sneed"],["Mummified Axe",100,"92-143","-","4","No","205,000","71,750","Sneed"],["Frosting Trident",106,"145-179","Ice Damage +32","5.6","Yes","350,000","122,499","Sneed"],["Single Godly Blade",109,"96-130","Ice Damage +18","4","No","255,000","89,250","Tiberius"],["Beholder Sword",125,"107-152","-","3.9","No","270,000","94,500","Wallace"],["Beholder Axe",126,"157-230","-","4.6","Yes","450,000","157,500","Wallace"],["Small Skull Crusher",134,"116-154","-","4.3","No","350,000","122,499","Wallace"],["Skull Crusher",140,"179-243","-","5.5","Yes","576,000","201,600","Wallace"],["Acidic Sword",164,"128-171","-","4.2","No","440,000","154,000","Ricardo"],["Two Hand Acid Blade",172,"215-275","-","5.2","Yes","700,000","244,999","Ricardo"],["Thors Hammer",175,"186-270","Shock Damage +23","4.4","Yes","750,000","262,500","Ricardo"],["Kreeton Cutter",190,"135-180","-","3.8","No","525,000","183,750","Bartholomew"],["Eye of Kreeton",201,"236-291","-","5.4","Yes","860,000","301,000","Bartholomew"],["Brooding Fire Axe",248,"122-185","Fire Damage +24","4.1","No","900,000","315,000","Bartholomew"],["Electric Barracuda",265,"233-290","Shock Damage +37","5.2","Yes","1,500,000","525,000","Bartholomew"]
];
const MELEE_CRAFT=[
 ["God Dagger",360,"198-219","-","3","No",3100000,1085000,"Scott",[["Shiny Sliver",2]]],
 ["Frozen Mithril Axe",375,"275-320","Ice Damage +45","4.7","Yes",6400000,2240000,"Scott",[["Snow Covered Wood",6],["Robot Bar",2],["Snow Fish",5],["Ice Fish",2],["Shiny Ice Fish",2]]],
 ["Cyro Thorn Blade",435,"210-235","Ice Damage +35","4.2","No",7500000,2625000,"Dan",[["Shiny Ice Fish",2],["Snow Covered Wood",4]]],
 ["Cyro X Force",453,"325-356","Ice Damage +51","5.5","Yes",12500000,4375000,"Dan",[["Shiny Snow Fish",2],["Robot Bar",2],["Metal Guppy",1]]],
 ["Ultra Scimitar",533,"260-290","-","4.4","No",15000000,5250000,"Hamlet",[["Pootnick",6],["Shiny Hairloom",1],["Snow Covered Wood",4],["Chestnut Wood",3],["Colored Wood",2]]],
 ["Ultima",540,"395-440","-","5.9","Yes",20000000,7000000,"Bobby",[["Hairloom",4],["Hertle",4],["Lion Fish",1],["Red Mushroom Cube",3],["Chestnut Wood",2]]],
 ["Coal Blazer",785,"340-395","Fire Damage +45","4.3","No",34600000,12110000,"Isaac Jr",[["Shiny Lava Reef Fish",3],["Flame Coy",1]]],
 ["Inferno",800,"460-520","Fire Damage +55","5.8","Yes",44000000,15399999,"Isaac Jr",[["Shiny Lava Spud",1],["Colored Wood",3],["Robot Bar",4],["Flame Coy",3]]],
 ["God Scimitar",1007,"450-530","-","4.9","No",55000000,19250000,"Toddwell",[["Pootnick",1],["Red Mushroom Cube",1],["Hertle",2]]],
 ["God Blade",1020,"620-730","-","6.3","Yes",85000000,29749999,"Toddwell",[["Shiny Hairloom",1],["Palm Tree Wood",4],["Cloud Tree Wood",2]]]
];

const RANGED_RAW=[
 ["Slingshot",1,"2-4","-","100","Yes","N/A","80","-"],["Small Bow",1,"3-7","-","100","Yes","500","175","Sales Man"],["Leaf Bow",3,"6-11","-","100","Yes","900","315","Anoop"],["Triple Leaf Bow",8,"11-18","-","100","Yes","2,000","700","Anoop"],["Medium Bow",9,"16-23","-","100","Yes","3,000","1,050","Anoop"],["Leaf Pad Bow",9,"19-31","-","100","Yes","4,800","1,680","Anoop"],["Thorn Bow",14,"35-49","-","100","Yes","8,300","2,905","Anoop"],["Rich Mans Bow",19,"41-58","-","100","Yes","11,500","4,024","Snoop"],["Angel Wings Bow",25,"47-66","-","100","Yes","16,000","5,600","Snoop"],["Eagle Slingshot",29,"55-73","-","100","Yes","22,000","7,699","Viper"],["Mechanic Wing Bow",30,"56-84","-","100","Yes","23,500","8,225","Snoop"],["Crypt Bow of Fire",43,"62-90","-","100","Yes","45,000","15,749","Wallace"],["Natures Bow",48,"74-103","-","100","Yes","55,000","19,250","Chance"],["Diamond Studded Bow",51,"79-108","-","100","Yes","67,000","23,450","Travis"],["Heartstriker Bow",54,"84-113","-","100","Yes","80,000","28,000","Chance"],["Night Glow Bow",58,"88-116","-","100","Yes","98,000","34,300","Chance"],["Frosters Bow",63,"82-113","Ice Damage +9","100","Yes","116,000","40,600","Sneed"],["Flaming Needle Bow",69,"94-115","Fire Damage +10","100","Yes","148,000","51,800","Viper"],["Cyborg Bow",83,"108-139","-","100","Yes","205,000","71,750","Sneed"],["Beholder Bow",101,"118-155","-","100","Yes","280,000","98,000","Wallace"],["Archaic Bow",110,"102-161","-","100","Yes","360,000","125,999","Anoop"],["Harpoon Bow",128,"131-170","-","100","Yes","445,000","155,750","Ricardo"],["Repguana Bow",180,"155-190","-","100","Yes","880,000","308,000","Bartholomew"]
];
const RANGED_CRAFT=[
 ["Divine Bow",300,"224-244","-","100","Yes",3550000,1242500,"Scott",[["Pootnick",6],["Puffer",3]]],
 ["Mystic Tribal Bow",375,"280-314","-","100","Yes",7100000,2485000,"Dan",[["Palm Tree Wood",3],["Chestnut Wood",1],["Colored Wood",2],["Greenspot",5],["Clipper",3]]],
 ["Ghillie Bow",495,"330-378","-","100","Yes",17000000,5950000,"Hamlet",[["Sliver",8],["Plant Fungus",2],["Coconut Fish",1],["Plant Bacteria",1],["Clipper",1]]],
 ["Millennium Bow",795,"438-514","-","100","Yes",38000000,13300000,"Isaac Jr",[["Plant Fungus",3],["Junk Wood",3],["Robot Bar",3]]],
 ["Angelic Bow",1010,"588-750","-","100","Yes",76000000,26600000,"Toddwell",[["Snow Fish",4],["Pine Block",2],["Cloud Tree Wood",3]]]
];

const MAGIC_RAW=[
 ["Basic Wand",2,"4-9","-","2.3","No","300","105","Anoop"],["Basic Magic Staff",6,"19-32","-","3.7","Yes","2,500","875","Anoop"],["Star Wand",7,"8-19","-","2.5","No","1,200","420","Anoop"],["Single Sphere Wand",10,"12-24","-","3","No","2,400","840","Alpipa"],["Blue Sphere Staff",13,"24-45","-","3.7","Yes","5,800","2,029","Alpipa"],["Natures Staff",18,"27-49","-","4.4","Yes","8,400","2,940","Snoop"],["Nightingale Wand",21,"16-30","-","3","No","5,000","1,750","Snoop"],["Nightingale Staff",23,"33-53","-","4.4","Yes","13,000","4,550","Snoop"],["Eagle Staff",25,"37-58","-","4.7","Yes","18,000","6,300","Tiberius"],["Reptile Wand",26,"20-34","-","3.3","No","10,000","3,500","Tiberius"],["Night Glow Wand",34,"23-37","-","3.1","No","16,000","5,600","Travis"],["Ocean Staff",34,"40-63","-","4.3","Yes","28,000","9,800","Travis"],["Winged Diamond Wand",36,"25-40","-","3.1","No","25,000","8,750","Chance"],["Tropical Staff",37,"43-66","-","4.7","Yes","34,000","11,900","Travis"],["Bat Wing Staff",40,"45-70","-","5","Yes","45,000","15,749","Chance"],["Indian Wand",40,"30-46","-","3.5","No","36,000","12,600","Viper"],["Spherical Staff",44,"48-73","-","4.8","Yes","57,000","19,950","Sneed"],["Wand of Blessings",46,"34-51","-","3.9","No","54,000","18,900","Sneed"],["Heated Staff",50,"55-80","-","4.8","Yes","75,000","26,250","Sneed"],["Shaman Wand",55,"38-56","-","3.8","No","90,000","31,499","Anoop"],["Fallen Queens Spectre",58,"66-91","-","5.6","Yes","98,000","34,300","Sneed"],["Shaman Staff",68,"72-98","-","5.5","Yes","145,000","50,750","Anoop"],["Beholder Wand",84,"52-85","-","4","No","175,000","61,249","Wallace"],["Beholder Staff",89,"90-118","-","5.7","Yes","210,000","73,500","Wallace"],["Element Wand",95,"58-88","-","3.3","No","246,000","86,100","Carter"],["Element Staff",100,"99-121","-","4.9","Yes","273,000","95,550","Carter"],["Analytic Wand",109,"65-96","-","3.4","No","305,000","106,750","Ricardo"],["Analytic Staff",117,"114-140","-","4.6","Yes","360,000","125,999","Ricardo"],["Serpent Wand",138,"72-104","-","3.5","No","385,000","134,750","Ricardo"],["Serpent Staff",142,"133-161","-","4.3","Yes","443,000","155,050","Ricardo"],["Darkane Wand",178,"85-118","-","2.8","No","680,000","237,999","Bartholomew"],["Darkane Staff",193,"154-192","-","4.7","Yes","800,000","280,000","Bartholomew"]
];
const MAGIC_CRAFT=[
 ["Phantom Wand",301,"106-139","-","3.1","No",2600000,910000,"Isaac Jr",[["Stagnant Scum",3],["Glowshine",3],["Robot Bar",3]]],
 ["Phantom Staff",320,"173-225","-","4.7","Yes",3700000,1295000,"Isaac Sr",[["Shiny Ice Fish",1],["Robot Bar",7]]],
 ["Hydro Tech Wand",373,"139-168","-","0","No",5900000,2064999,"Isaac Jr",[["Stagnant Scum",3],["Glowshine",3],["Robot Bar",3]]],
 ["Hydro Tech Staff",390,"218-260","-","5.5","Yes",37800000,13230000,"Isaac Sr",[["Shiny Ice Fish",1],["Robot Bar",7]]],
 ["Spellbound Wand",465,"170-185","-","0","No",13000000,4550000,"Bobby",[["Stagnant Scum",3],["Glowshine",3],["Robot Bar",3]]],
 ["Spellbound Staff",505,"240-300","-","5.5","Yes",19000000,6650000,"Bobby",[["Shiny Ice Fish",1],["Robot Bar",7]]],
 ["Empowered Wand",796,"280-315","-","4.3","No",34000000,11900000,"Isaac Jr",[["Stagnant Scum",3],["Glowshine",3],["Robot Bar",3]]],
 ["Empowered Staff",797,"330-380","-","5.5","Yes",37800000,13230000,"Isaac Sr",[["Shiny Ice Fish",1],["Robot Bar",7]]],
 ["Gemstone Wand",1003,"360-450","-","5","No",62000000,21700000,"Toddwell",[["Mushroom Coy",2],["Subordinate",2],["Snow Covered Wood",2]]],
 ["Gemstone Staff",1007,"480-560","-","6.2","Yes",76000000,26600000,"Toddwell",[["Chestnut Wood",3],["Glopper",5]]]
];

const ART_RAW=[
 ["Airsoft Gun",1,"1-3","163","70","Yes","280","98","Sales Man"],["Paintball Gun",2,"2-4","200","70","Yes","100,000","35,000","Sales Man"],["BB Gun",3,"3-5","180","70","Yes","910","318","Anoop"],["Potato Gun",8,"10-15","120","70","Yes","2,900","1,014","Carter"],["Handgun",14,"15-25","225","70","Yes","8,200","2,870","Carter"],["Revolver",18,"22-30","200","70","Yes","10,500","3,674","Snoop"],["Mac10",26,"14-17","360","70","Yes","17,000","5,950","Snoop"],["Mp5",31,"21-27","300","70","Yes","25,000","8,750","Snoop"],["Shotgun",40,"57-78","120","70","Yes","41,000","14,349","Tiberius"],["Tommy Gun",52,"32-40","300","70","Yes","70,000","24,500","Tiberius"],["M16",55,"27-35","360","70","Yes","85,000","29,749","Wallace"],["ES C90",58,"25-32","450","70","Yes","100,000","35,000","Tiberius"],["AK47",62,"38-48","300","70","Yes","115,000","40,250","Tiberius"],["Sniper Rifle",83,"160-200","75","70","Yes","200,000","70,000","Wallace"],["XM8 Rifle",100,"44-58","300","70","Yes","274,000","95,900","Ricardo"],["Machine Gun",111,"39-50","360","70","Yes","350,000","122,499","Ricardo"],["Chaingun",128,"33-41","450","70","Yes","420,000","147,000","Ricardo"],["Bazooka",170,"141-168","120","70","Yes","650,000","227,500","Ricardo"],["Rayon Gun",190,"80-97","225","70","Yes","850,000","297,500","Ricardo"],["Skullcrusher Gun",215,"78-96","257","70","Yes","1,150,000","402,500","Bartholomew"],["Beholder Gun",240,"79-88","300","70","Yes","1,410,000","493,499","Bartholomew"],["Kreeton Gun",273,"72-87","360","70","Yes","1,720,000","602,000","Bartholomew"]
];
const ART_CRAFT=[
 ["Enforcer Gun",353,"106-130","300","70","Yes",5050000,1767500,"Wood Man Steve",[["Glopper",9]]],
 ["Skull Bone Gun",395,"160-210","450","70","Yes",9050000,3167500,"Dan",[["Junk Wood",3],["Red Mushroom Cube",1],["Pumphin",3],["Shiny Pootnick",1],["Furry Feen",1]]],
 ["Radiator Gun",515,"250-335","360","70","Yes",20800000,7280000,"Jenkins",[["Purple Sheet Wood",5],["Robot Bar",4],["Junk Wood",4]]],
 ["Corruptor",800,"290-385","360","70","Yes",38500000,13475000,"Isaac Jr",[["Mud Fish",2],["Dark Toad",3],["Chestnut Wood",4]]],
 ["Neoplasti Blaster",1007,"450-600","300","70","Yes",77000000,26950000,"Toddwell",[["Dark Reaper",5],["Maple Wood",5]]]
];

const WEAPONS=[
 ...MELEE_RAW.map(a=>mkWeapon(a[0],"Melee","Melee_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8])),
 ...MELEE_CRAFT.map(a=>mkWeapon(a[0],"Melee","Melee_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[6])),
 ...RANGED_RAW.map(a=>mkWeapon(a[0],"Ranged","Ranged_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8])),
 ...RANGED_CRAFT.map(a=>mkWeapon(a[0],"Ranged","Ranged_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[6])),
 ...MAGIC_RAW.map(a=>mkWeapon(a[0],"Magic","Magic_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8])),
 ...MAGIC_CRAFT.map(a=>mkWeapon(a[0],"Magic","Magic_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[6])),
 ...ART_RAW.map(a=>mkWeapon(a[0],"Artillery","Artillery_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8])),
 ...ART_CRAFT.map(a=>mkWeapon(a[0],"Artillery","Artillery_Weapons",a[1],a[2],a[3],a[4],a[5],a[6],a[7],a[8],a[9],a[6]))
];

ART_RAW.forEach(a=>{const w=WEAPONS.find(x=>x.name===a[0]&&x.cat==="Artillery"); if(w) w.rpm=+a[3];});
ART_CRAFT.forEach(a=>{const w=WEAPONS.find(x=>x.name===a[0]&&x.cat==="Artillery"); if(w) w.rpm=+a[3];});

/* =====================================================
   HELPERS
   ===================================================== */
const $=s=>document.querySelector(s);
const num=x=>x==null?"-":Number(x).toLocaleString();
const dash=x=>(x==null||x==="")?"-":x;

function ico(folder,names,cls=""){
  names=[].concat(names);
  const exts=["png","gif","jpg","jpeg"], list=[];
  names.forEach(nm=>[nm,nm.replace(/ /g,"_")].forEach(v=>exts.forEach(e=>list.push(encodeURI(IMG_DIR+folder+"/"+v+"."+e)))));
  return `<img class="ico ${cls}" alt="" loading="lazy" data-n="${names[0]}" data-c="${list.join("|")}" data-i="0" src="${list[0]}" onerror="nx(this)">`;
}
function nx(el){
  const l=el.dataset.c.split("|"), i=+el.dataset.i+1;
  if(i<l.length){el.dataset.i=i;el.src=l[i];return;}
  const p=document.createElement("div");
  p.className="ph "+(el.classList.contains("lg")?"lg":"");
  p.textContent=el.dataset.n; el.replaceWith(p);
}
const IMG={
 weapons:(it,c)=>ico(it.folder,it.name,c),
 recipes:(it,c)=>ico("Crafting",it.name,c),
 fish:(it,c)=>ico("Fishing",it.name,c),
 pets:(it,c)=>ico("Pets",[it.name,"Pet "+it.name],c),
 logs:(it,c)=>ico("Chopping",it.name,c)
};
const FISHNAMES=new Set(FISH.map(f=>f.name));
const REFMAP=new Map(LOGS.map(l=>[l.refined,l]));
function matKind(m){
  if(REFMAP.has(m))return "Refined wood";
  const b=m.replace(/^Shiny /,"");
  if(FISHNAMES.has(b))return m.startsWith("Shiny ")?"Shiny fish":"Fish";
  return "Material";
}
const recipesUsing=names=>RECIPES.map((r,i)=>[r,i]).filter(([r])=>r.mats.some(m=>names.includes(m[0])));

const rarLabel=r=>`<span class="rar ${r}">${RAR[r]}</span>`;

function specialTags(sp){
  if(!sp) return "";
  const out=[];
  const re=/(Fire|Ice|Shock) Damage \+(\d+)/g; let m;
  while((m=re.exec(sp))) out.push(`<span class="tag ${m[1].toLowerCase()}">${m[1]} +${m[2]}</span>`);
  if(!out.length) out.push(`<span class="tag">${sp}</span>`);
  return out.join(" ");
}

/* =====================================================
   DATABASE DEFINITIONS
   ===================================================== */
const DB={
 weapons:{
  title:"Weapons", items:WEAPONS,
  fget:it=>it.cat, fopts:["Melee","Ranged","Magic","Artillery"], sort:"lvl",
  cols:[
   {k:"name",label:"Item",html:it=>`<div class="nm">${IMG.weapons(it)}${it.name}</div>`,get:it=>it.name},
   {k:"cat",label:"Type",html:it=>it.cat,get:it=>it.cat},
   {k:"lvl",label:"Level",html:it=>it.lvl,get:it=>it.lvl},
   {k:"dmg",label:"Damage",html:it=>dash(it.dmg),get:it=>it.dmg?parseFloat(it.dmg):null},
   {k:"special",label:"Special",html:it=>it.special?specialTags(it.special):"-",get:it=>it.special||""},
   {k:"reach",label:"Reach",html:it=>dash(it.reach),get:it=>it.reach},
   {k:"two",label:"Hands",html:it=>it.two?"Two":"One",get:it=>it.two?2:1},
   {k:"cost",label:"Cost",html:it=>it.cost==null?"-":`${COIN}<span class="gold">${num(it.cost)}</span>`,get:it=>it.cost},
   {k:"value",label:"Value",html:it=>it.value==null?"-":`${COIN}<span class="gold">${num(it.value)}</span>`,get:it=>it.value},
   {k:"shop",label:"Shop",html:it=>dash(it.shop),get:it=>it.shop}
  ],
  card:it=>`<div class="head">${IMG.weapons(it)}<div><h4>${it.name}</h4><span class="tag">${it.cat}</span></div></div>
    <div class="row"><span>Level / Reach</span><span>${it.lvl} / ${dash(it.reach)}</span></div>
    <div class="row"><span>Damage</span><span>${dash(it.dmg)}${it.rpm?` (${it.rpm} rpm)`:""}</span></div>
    ${it.special?`<div class="row"><span>Special</span><span>${specialTags(it.special)}</span></div>`:""}
    <div class="row"><span>Hands</span><span>${it.two?"Two-handed":"One-handed"}</span></div>
    <div class="row"><span>Cost / Value</span><span class="gold">${num(it.cost)} / ${num(it.value)}</span></div>
    <div class="row"><span>Shop</span><span>${dash(it.shop)}</span></div>`,
  detail:(it)=>{
    const rs=it.mats?recipesUsing(it.mats.map(m=>m[0])):[];
    const related=[];
    if(it.mats) it.mats.forEach(m=>{
      const f=FISH.find(x=>x.name===m[0].replace(/^Shiny /,""));
      const l=LOGS.find(x=>x.refined===m[0]);
      if(f) related.push(["fish",f._i]);
      if(l) related.push(["logs",l._i]);
    });
    return `<div class="mhead">${IMG.weapons(it,"lg")}<div><h2>${it.name}</h2><span class="tag">${it.cat} weapon</span></div></div>
    <div class="sgrid">
     ${st("Level",it.lvl)}${st("Damage",dash(it.dmg))}${st("Reach",dash(it.reach))}
     ${it.rpm?st("Rounds/min",it.rpm):""}
     ${st("Hands",it.two?"Two-handed":"One-handed")}
     ${st("Cost",num(it.cost))}${st("Value",num(it.value))}${st("Shop",dash(it.shop))}
    </div>
    ${it.special?`<h3>Special effect</h3><div class="xl">${specialTags(it.special)}</div>`:""}
    ${it.mats?`<h3>Crafting materials</h3><div class="chips">${it.mats.map(m=>`<span class="mat">${m[0]} <b>x${m[1]}</b></span>`).join("")}</div>`:""}
    ${related.length?`<h3>Related items</h3><div class="xl">${related.map(([k,i])=>{const it2=DB[k].items[i];return `<button data-open="${k}:${i}">${it2.name}</button>`}).join("")}</div>`:""}
    ${it.costRaw&&it.costRaw.includes("Ticket")?`<p class="muted">Payvault item (10 Tickets).</p>`:""}`;}
 },

 recipes:{
  title:"Recipes", items:RECIPES, fget:it=>it.npc, fopts:["Wood Man Steve","Jerry","Scott"], sort:"name",
  cols:[
   {k:"name",label:"Item",html:it=>`<div class="nm">${IMG.recipes(it)}${it.name}</div>`,get:it=>it.name},
   {k:"npc",label:"Crafted by",html:it=>it.npc,get:it=>it.npc},
   {k:"cost",label:"Coin cost",html:it=>`${COIN}<span class="gold">${num(it.cost)}</span>`,get:it=>it.cost},
   {k:"mats",label:"Materials",html:it=>it.mats.length+" types",get:it=>it.mats.length}
  ],
  card:it=>`<div class="head">${IMG.recipes(it)}<div><h4>${it.name}</h4><div class="sub">by ${it.npc}</div></div></div>
    <div class="row"><span>Crafting cost</span>${COIN}<span class="gold">${num(it.cost)}</span></div>
    <div class="chips">${it.mats.map(m=>`<span class="mat">${m[0]} <b>x${m[1]}</b></span>`).join("")}</div>`,
  detail:(it)=>`<div class="mhead">${IMG.recipes(it,"lg")}<div><h2>${it.name}</h2><span class="tag">Crafted by ${it.npc}</span></div></div>
    <div class="sgrid">${st("Coin cost",num(it.cost))}${st("Materials",it.mats.length+" types")}</div>
    <h3>Required materials</h3>
    <div class="xl">${it.mats.map(m=>{
       const base=m[0].replace(/^Shiny /,"");
       const fi=FISH.findIndex(f=>f.name===base), li=LOGS.findIndex(l=>l.refined===m[0]);
       const wi=WEAPONS.findIndex(w=>w.name===m[0]);
       const link=li>=0?`data-open="logs:${li}"`:(fi>=0?`data-open="fish:${fi}"`:(wi>=0?`data-open="weapons:${wi}"`:""));
       return link?`<button ${link}>${m[0]} x${m[1]} <small class="muted">&middot; ${matKind(m[0])}</small></button>`
                  :`<span class="mat">${m[0]} <b>x${m[1]}</b></span>`;}).join("")}</div>
    <p class="muted" style="margin-top:12px">Refined wood is made from 10 logs each. Click a material to see where it comes from.</p>`
 },

 logs:{
  title:"Wood types", items:LOGS, fget:null, sort:"name",
  cols:[
   {k:"name",label:"Log",html:it=>`<div class="nm">${IMG.logs(it)}${it.name}</div>`,get:it=>it.name},
   {k:"drops",label:"Dropped by",html:it=>it.drops,get:it=>it.drops},
   {k:"refined",label:"Refines into",html:it=>it.refined,get:it=>it.refined}
  ],
  card:it=>`<div class="head">${IMG.logs(it)}<div><h4>${it.name}</h4><div class="sub">${it.drops}</div></div></div>
    <div class="row"><span>Refines into</span><span class="gold">${it.refined}</span></div>
    <div class="row"><span>Ratio</span><span>10 logs = 1</span></div>`,
  detail:(it)=>{
    const rs=recipesUsing([it.refined]);
    return `<div class="mhead">${IMG.logs(it,"lg")}<div><h2>${it.name}</h2><span class="tag">Dropped by ${it.drops}</span></div></div>
    <div class="sgrid">${st("Refined item",it.refined)}${st("Refine ratio","10 logs = 1")}</div>
    <h3>Used in crafting</h3><p class="muted">${it.uses}</p>
    <h3>Recipes that need ${it.refined}</h3>
    ${rs.length?`<div class="xl">${rs.map(([r,i])=>`<button data-open="recipes:${i}">${r.name}</button>`).join("")}</div>`:'<p class="muted">No recipes listed yet.</p>'}`;}
 },

 fish:{
  title:"Fish", items:FISH, fget:it=>RAR[it.rar], fopts:["Common","Uncommon","Rare"], sort:"name",
  cols:[
   {k:"name",label:"Fish",html:it=>`<div class="nm">${IMG.fish(it)}${it.name}</div>`,get:it=>it.name},
   {k:"rar",label:"Rarity",html:it=>rarLabel(it.rar),get:it=>"CUR".indexOf(it.rar)},
   {k:"heal",label:"Heals",html:it=>it.heal+" HP",get:it=>it.heal},
   {k:"xp",label:"XP",html:it=>it.xp,get:it=>it.xp},
   {k:"shiny",label:"Shiny bonus",html:it=>it.shiny,get:it=>it.shiny},
   {k:"cost",label:"Cost",html:it=>`${COIN}<span class="gold">${num(it.cost)}</span>`,get:it=>it.cost},
   {k:"value",label:"Value",html:it=>`${COIN}<span class="gold">${num(it.value)}</span>`,get:it=>it.value}
  ],
  card:it=>`<div class="head">${IMG.fish(it)}<div><h4>${it.name}</h4>${rarLabel(it.rar)}</div></div>
    <div class="row"><span>Heals</span><span>${it.heal} HP</span></div>
    <div class="row"><span>XP</span><span>${it.xp}</span></div>
    <div class="row"><span>Shiny bonus</span><span>${it.shiny}</span></div>
    <div class="row"><span>Cost / Value</span><span class="gold">${num(it.cost)} / ${num(it.value)}</span></div>`,
  detail:(it)=>{
    const rs=recipesUsing([it.name,"Shiny "+it.name]);
    return `<div class="mhead">${IMG.fish(it,"lg")}<div><h2>${it.name}</h2>${rarLabel(it.rar)}</div></div>
    <div class="sgrid">${st("Heals",it.heal+" HP")}${st("XP",it.xp)}${st("Shiny bonus",it.shiny)}${st("Cost",num(it.cost))}${st("Value",num(it.value))}${st("Shiny worth","100x normal")}</div>
    <h3>Used in crafting</h3>
    ${rs.length?`<div class="xl">${rs.map(([r,i])=>`<button data-open="recipes:${i}">${r.name}</button>`).join("")}</div>`:'<p class="muted">Not used in any listed recipe.</p>'}`;}
 },

 pets:{
  title:"Pets", items:PETS, fget:it=>"Floor "+it.floor, fopts:["Floor 1","Floor 2","Floor 3"], sort:"name",
  cols:[
   {k:"name",label:"Pet",html:it=>`<div class="nm">${IMG.pets(it)}${it.name}</div>`,get:it=>it.name},
   {k:"floor",label:"Floor",html:it=>it.floor,get:it=>it.floor},
   {k:"power",label:"Power",html:it=>it.power,get:it=>it.power},
   {k:"hp",label:"Health",html:it=>it.hp,get:it=>it.hp},
   {k:"def",label:"Defense",html:it=>it.def,get:it=>it.def},
   {k:"dex",label:"Dex",html:it=>it.dex,get:it=>it.dex},
   {k:"ride",label:"Ridable",html:it=>it.ride?"Yes":"No",get:it=>+it.ride},
   {k:"price",label:"Price",html:it=>`<span class="gold">$${num(it.price)}</span>`,get:it=>it.price}
  ],
  card:it=>`<div class="head">${IMG.pets(it)}<div><h4>${it.name}</h4><div class="sub">${it.name} &rarr; ${it.evo2} &rarr; ${it.evo3}</div></div></div>
    <div class="row"><span>Power / Health</span><span>${it.power} / ${it.hp}</span></div>
    <div class="row"><span>Defense / Dex</span><span>${it.def} / ${it.dex}</span></div>
    <div class="row"><span>Price</span><span class="gold">$${num(it.price)}</span></div>
    <div class="chips"><span class="tag">Floor ${it.floor}</span>${it.ride?'<span class="tag">Ridable</span>':""}</div>`,
  detail:(it)=>`<div class="mhead">${IMG.pets(it,"lg")}<div><h2>${it.name}</h2><span class="tag">Floor ${it.floor}${it.ride?" &middot; Ridable":""}</span></div></div>
    <div class="sgrid">${st("Power",it.power)}${st("Health",it.hp)}${st("Defense",it.def)}${st("Dexterity",it.dex)}${st("Price","$"+num(it.price))}${st("Ridable",it.ride?"Yes":"No")}</div>
    <h3>Evolution line</h3>
    <div class="xl"><span class="mat">${it.name}</span><span class="muted">&rarr; level 30 &rarr;</span><span class="mat">${it.evo2}</span><span class="muted">&rarr; level 60 &rarr;</span><span class="mat">${it.evo3}</span></div>
    <h3>Modes</h3><p class="muted">${it.modes}</p>`
 }
};
Object.values(DB).forEach(d=>d.items.forEach((it,i)=>{it._i=i;}));
function st(l,v){return `<div class="stat"><small>${l}</small><div>${v}</div></div>`}

/* =====================================================
   STATE + ENGINE
   ===================================================== */
const S={}; Object.keys(DB).forEach(k=>S[k]={f:"All",sort:DB[k].sort,dir:1,view:k==="weapons"?"table":"grid"});
let Q="", cur="home";
const isMobile=()=>matchMedia("(max-width:760px)").matches;
const hay=it=>JSON.stringify(it).toLowerCase();

function getList(key){
  const c=DB[key], s=S[key], q=Q.trim().toLowerCase();
  let list=c.items.filter(it=>(s.f==="All"||!c.fget||c.fget(it)===s.f)&&(!q||hay(it).includes(q)));
  const col=c.cols.find(x=>x.k===s.sort)||c.cols[0];
  list.sort((a,b)=>{
    let x=col.get(a), y=col.get(b);
    if(x==null&&y==null)return 0; if(x==null)return 1; if(y==null)return -1;
    const r=(typeof x==="number"&&typeof y==="number")?x-y:String(x).localeCompare(String(y),undefined,{numeric:true});
    return r*s.dir;
  });
  return list;
}

function drawDB(key){
  const mount=document.getElementById("db-"+key); if(!mount)return;
  const c=DB[key], s=S[key], list=getList(key), view=s.view;
  const chips=c.fget?["All",...c.fopts].map(o=>`<button class="chip ${s.f===o?"on":""}" data-f="${key}|${o}">${o}</button>`).join(""):"";
  const sortSel=`<select data-sortsel="${key}">${c.cols.map(x=>`<option value="${x.k}" ${x.k===s.sort?"selected":""}>Sort: ${x.label}</option>`).join("")}</select>`;
  const bar=`<div class="bar">${chips}<span class="sp"></span>${sortSel}
    <button class="btn" data-dir="${key}" title="Reverse order">${s.dir===1?"&#8593; Asc":"&#8595; Desc"}</button>
    <button class="btn hide-m ${view==="grid"?"on":""}" data-v="${key}|grid">Cards</button>
    <button class="btn hide-m ${view==="table"?"on":""}" data-v="${key}|table">Table</button></div>
    <div class="count">${list.length} of ${c.items.length} ${c.title.toLowerCase()}${Q?` matching "${Q}"`:""}</div>`;
  let body;
  if(!list.length) body=`<div class="empty">No results found.</div>`;
  else if(view==="table"){
    body=`<div class="tw"><table><thead><tr>${c.cols.map(x=>`<th data-s="${key}|${x.k}">${x.label}${x.k===s.sort?`<span class="ar">${s.dir===1?"&#9650;":"&#9660;"}</span>`:""}</th>`).join("")}</tr></thead>
    <tbody>${list.map(it=>`<tr data-open="${key}:${it._i}">${c.cols.map(x=>`<td>${x.html(it)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  } else body=`<div class="grid">${list.map(it=>`<div class="card" data-open="${key}:${it._i}">${c.card(it)}</div>`).join("")}</div>`;
  mount.innerHTML=bar+body;
}

/* =====================================================
   PAGES
   ===================================================== */
const TABS=[["home","Home"],["crafting","Crafting"],["chopping","Chopping"],["fishing","Fishing"],["pets","Pets"],["weapons","Weapons"]];
const dbMount=k=>`<div id="db-${k}"></div>`;
const head=(t,sub)=>`<div class="sec" style="margin-top:0"><h2 style="font-size:28px">${t}</h2><p class="muted" style="margin:-6px 0 0">${sub}</p></div>`;

const PAGES={
home(){
  return `
  <section class="hero">
    <svg class="deco" viewBox="0 0 24 24"><path d="M3 15a9 9 0 0 1 18 0v6H3z" fill="currentColor"/></svg>
    <div class="kicker">Adventure Archive</div>
    <h1>Welcome to the<br><em>Helmet Heroes</em> Restored Wiki</h1>
    <p>Your complete guide to weapons, crafting, chopping, fishing and pets. Find recipes, stats, materials and everything you need to become the best adventurer in the world of Helmet Heroes.</p>
    <label class="search" id="herosearch"></label>
  </section>
  <div id="homeres"></div>`;
},

crafting(){
  return head("Crafting","Turn refined logs, fish and coins into weapons and armor.")+`
  <div class="sec"><h2>${ICON("crafting")}How crafting works</h2>
   <div class="panel"><ol style="margin:0;padding-left:20px;color:#d8d6c8">
    <li>Chop trees to collect logs, then refine <b>10 logs</b> into 1 refined wood. Wood Man Tim and Wood Man Steve also sell refined logs.</li>
    <li>Catch the fish each recipe needs.</li>
    <li>Bring the materials and the coin cost to the right crafting NPC.</li></ol></div></div>
  <div class="sec"><h2>${ICON("star")}Crafting NPCs</h2>
   <div class="grid">${NPCS.map(n=>`<div class="card static"><h4 style="color:var(--gold)">${n.name}</h4>
     <div class="row"><span>Location</span><span style="text-align:right">${n.loc}</span></div>
     <p class="muted" style="margin:8px 0 0;font-size:13px">${n.job}</p></div>`).join("")}</div></div>
  <div class="sec"><h2>${ICON("crafting")}Recipes</h2>${dbMount("recipes")}</div>
  <div class="sec"><h2>${ICON("chopping")}Refined logs</h2>
   <div class="tw"><table class="plain"><thead><tr><th>Refined item</th><th>Made from</th><th>Used for</th></tr></thead><tbody>
   ${LOGS.map(l=>`<tr class="rrow"><td class="gold">${l.refined}</td><td>10 x ${l.name}</td><td style="white-space:normal;min-width:260px">${l.uses}</td></tr>`).join("")}
   </tbody></table></div></div>`;
},

chopping(){
  return head("Chopping","Plant seeds, grow trees and gather logs for crafting.")+`
  <div class="sec"><div class="cols2">
   <div class="panel"><h3>About chopping</h3>
    <p>Players plant seeds to grow trees, then chop them down for logs used in Crafting and, in a future update, Houses.</p>
    <p>Every seed has a restriction on where it can be planted, so each area only grows specific trees. These usually match the trees seen in that area's background.</p>
    <p>Trees grow through three stages: <span class="tag">Small</span> <span class="tag">Medium</span> <span class="tag">Large</span></p></div>
   <div class="panel qi"><h3>Chopping proficiency</h3>
    <div class="row"><span>Planting a seed</span><span>+30 XP</span></div>
    <div class="row"><span>Chopping a tree</span><span>+4 XP periodically</span></div>
    <p class="muted" style="margin-top:10px;font-size:13px">A higher Chopping level means more damage to trees of every stage.</p></div>
  </div></div>
  <div class="sec"><h2>${ICON("chopping")}Wood database</h2>${dbMount("logs")}</div>`;
},

fishing(){
  return head("Fishing","Every fish in the game with rarity, healing, XP and prices.")+`
  <div class="sec"><div class="panel">
   <h3>Gathering information</h3>
   <p>Fish spawn in bodies of water across the map, and each biome has its own species. A newly loaded stage has no fish, but they appear over time, up to 15 at once.</p>
   <p><span class="rar R">Shiny</span> Shiny fish have a 1 in 550 chance of spawning instead of a normal fish. They can also appear, with a small chance, when you drop fish from your inventory into water. A shiny fish is worth 100x a normal fish and is a key ingredient in many high-level items.</p>
  </div></div>
  <div class="sec"><h2>${ICON("fishing")}Fish collection</h2>${dbMount("fish")}</div>`;
},

pets(){
  return head("Pets","Companions that fight, loot, boost your luck and carry you into battle.")+`
  <div class="sec"><div class="cols2">
   <div class="panel"><h3>Getting a pet</h3>
    <p>Pets are sold at <b>Petropolis on Elantra Island</b>, a three-story building with 20 pets for sale. They can also be traded, or adopted in the Pet Adoption District near Petropolis.</p>
    <h3>Evolution</h3>
    <p>At <b>level 30</b> and <b>level 60</b> a pet can evolve. This changes its look and raises its base stats, so it gains more points per level.</p>
    <h3>Pet love</h3>
    <p>Love goes up to 100 and decides how many stat points a pet gains per level. Killing monsters with the pet equipped raises it; leaving it unequipped or letting it be knocked out lowers it. Having 4 or more pets stops love loss while unequipped.</p></div>
   <div class="panel qi"><h3>Quick facts</h3>
    <div class="row"><span>Pets for sale</span><span>${PETS.length}</span></div>
    <div class="row"><span>Evolution levels</span><span>30 &amp; 60</span></div>
    <div class="row"><span>XP share</span><span>25% / 40% / 55%</span></div>
    <div class="row"><span>Modes per pet</span><span>3</span></div>
    <div class="row"><span>Stats</span><span>Health, Power, Defense, Dex</span></div></div>
  </div></div>
  <div class="sec"><h2>${ICON("pets")}Pet database</h2>${dbMount("pets")}</div>`;
},

weapons(){
  const counts={Melee:0,Ranged:0,Magic:0,Artillery:0};
  WEAPONS.forEach(w=>counts[w.cat]++);
  return head("Weapons","Every weapon in Helmet Heroes — all four categories, with full stats.")+`
  <div class="sec"><div class="panel">
   <p>Weapons are one-handed or two-handed. You can get them by defeating enemies, buying them in stores, trading with other players, or crafting. Filter by type below.</p>
   <div class="grid" style="margin-top:12px">
    <div class="card static"><h4 style="color:var(--gold)">Melee — ${counts.Melee} weapons</h4><p class="muted" style="margin:6px 0 0;font-size:13px">Warrior class. Short reach, strong skills. The most commonly dropped weapons.</p></div>
    <div class="card static"><h4 style="color:var(--gold)">Ranged — ${counts.Ranged} weapons</h4><p class="muted" style="margin:6px 0 0;font-size:13px">Mostly bows. Default range is 100. Higher-level bows can carry fire or ice effects.</p></div>
    <div class="card static"><h4 style="color:var(--gold)">Magic — ${counts.Magic} weapons</h4><p class="muted" style="margin:6px 0 0;font-size:13px">Wands (one-handed) and staffs (two-handed). Staffs use less MP.</p></div>
    <div class="card static"><h4 style="color:var(--gold)">Artillery — ${counts.Artillery} weapons</h4><p class="muted" style="margin:6px 0 0;font-size:13px">Gun-like weapons with a fast rate of fire. 70 base range, upgradable to 100 with skills.</p></div>
   </div></div></div>
  <div class="sec"><h2>${ICON("weapons")}Weapon database</h2>${dbMount("weapons")}</div>`;
}
};

/* ----- home ----- */
function drawHome(){
  const el=document.getElementById("homeres"); if(!el)return;
  const q=Q.trim().toLowerCase();
  if(q){
    const out=[];
    Object.keys(DB).forEach(k=>DB[k].items.forEach(it=>{if(hay(it).includes(q))out.push([k,it]);}));
    const lab={weapons:"Weapon",recipes:"Recipe",logs:"Wood",fish:"Fish",pets:"Pet",gear:"Gear"};
    el.innerHTML=`<div class="sec"><h2>${ICON("search")}Search results <a href="#home" data-clear="1">Clear</a></h2>
      ${out.length?`<div class="list">${out.slice(0,60).map(([k,it])=>`<a href="javascript:void(0)" data-open="${k}:${it._i}">${IMG[k](it)}<b>${it.name}</b><small>${lab[k]}</small></a>`).join("")}</div>`:'<div class="empty">Nothing found. Try another word.</div>'}</div>`;
    return;
  }
  const topWeapons=[...WEAPONS].filter(w=>w.cost!=null).sort((a,b)=>b.cost-a.cost).slice(0,6);
  const featP=PETS.filter(p=>["Stalker Jr","Nooter","Chippy","Baby Bounce","Thumper"].includes(p.evo3));
  const featR=[...RECIPES].sort((a,b)=>b.cost-a.cost).slice(0,4);

  el.innerHTML=`
  <div class="sec"><h2>${ICON("star")}Browse categories</h2>
   <div class="tiles">
    <a class="tile" href="#weapons" style="--t1:#6b2e2a;--t2:#3a1a18">${ICON("weapons","big")}<h3>Weapons</h3><p>${WEAPONS.length} weapons with full stats.</p><span class="go">${ICON("arrow")}</span></a>
    <a class="tile" href="#crafting" style="--t1:#7a5518;--t2:#3d2c0e">${ICON("crafting","big")}<h3>Crafting</h3><p>${RECIPES.length} recipes and materials.</p><span class="go">${ICON("arrow")}</span></a>
    <a class="tile" href="#chopping" style="--t1:#2d6a38;--t2:#173a1f">${ICON("chopping","big")}<h3>Chopping</h3><p>${LOGS.length} wood types to gather.</p><span class="go">${ICON("arrow")}</span></a>
    <a class="tile" href="#fishing" style="--t1:#245f8a;--t2:#10304a">${ICON("fishing","big")}<h3>Fishing</h3><p>${FISH.length} fish to catch.</p><span class="go">${ICON("arrow")}</span></a>
       <a class="tile" href="#pets" style="--t1:#5a3a7e;--t2:#2e1d42">${ICON("pets","big")}<h3>Pets</h3><p>${PETS.length} pets and companions.</p><span class="go">${ICON("arrow")}</span></a>
    <a class="tile" href="#gear" style="--t1:#6a5424;--t2:#352a12">${ICON("gear","big")}<h3>Armor &amp; Gear</h3><p>${GEAR_DATA.length} helmets, armor and boots.</p><span class="go">${ICON("arrow")}</span></a>
    <div class="tile soon" style="--t1:#6a5424;--t2:#352a12">${ICON("armor","big")}<span class="tag badge">Coming soon</span><h3>Armor &amp; Gear</h3><p>Helmets, armor and boots.</p></div>
   </div></div>

  <div class="sec cols2" style="align-items:start">
   <div><h2 style="display:flex;gap:10px;align-items:center;font-size:20px;margin-bottom:14px">${ICON("weapons")}Top-tier weapons<a href="#weapons" style="margin-left:auto;font:600 13px Inter;color:var(--gold);text-decoration:none">View all &rarr;</a></h2>
    <div class="minis">${topWeapons.map(w=>`<div class="mini" data-open="weapons:${w._i}">${IMG.weapons(w)}<h4>${w.name}</h4><span class="tag">Lv ${w.lvl} · ${w.cat}</span></div>`).join("")}</div></div>
   <div><h2 style="display:flex;gap:10px;align-items:center;font-size:20px;margin-bottom:14px">${ICON("bolt")}Quick info</h2>
    <div class="panel qi">
     <div class="row"><span>Total weapons</span><span>${WEAPONS.length}</span></div>
     <div class="row"><span>Melee / Ranged</span><span>${WEAPONS.filter(w=>w.cat==="Melee").length} / ${WEAPONS.filter(w=>w.cat==="Ranged").length}</span></div>
     <div class="row"><span>Magic / Artillery</span><span>${WEAPONS.filter(w=>w.cat==="Magic").length} / ${WEAPONS.filter(w=>w.cat==="Artillery").length}</span></div>
     <div class="row"><span>Pets</span><span>${PETS.length} companions</span></div>
     <div class="row"><span>Fish</span><span>${FISH.length} species</span></div>
     <div class="row"><span>Wood types</span><span>${LOGS.length}</span></div></div></div>
  </div>

  <div class="sec"><h2>${ICON("pets")}Featured pets<a href="#pets" style="margin-left:auto;font:600 13px Inter;color:var(--gold);text-decoration:none">View all &rarr;</a></h2>
   <div class="grid">${featP.map(p=>`<div class="card" data-open="pets:${p._i}">
     <div class="head">${IMG.pets(p)}<div><h4>${p.name} &rarr; ${p.evo3}</h4><div class="sub">Floor ${p.floor}${p.ride?" &middot; Ridable":""}</div></div></div>
     <div class="row"><span>Power / Health</span><span>${p.power} / ${p.hp}</span></div>
     <div class="row"><span>Defense / Dex</span><span>${p.def} / ${p.dex}</span></div>
     <div class="row"><span>Price</span><span class="gold">$${num(p.price)}</span></div></div>`).join("")}</div></div>

  <div class="sec"><h2>${ICON("crafting")}Popular crafting recipes<a href="#crafting" style="margin-left:auto;font:600 13px Inter;color:var(--gold);text-decoration:none">View all &rarr;</a></h2>
   <div class="grid">${featR.map(r=>`<div class="card" data-open="recipes:${r._i}">
     <div class="head">${IMG.recipes(r)}<div><h4>${r.name}</h4><div class="sub">by ${r.npc}</div></div></div>
     <div class="row"><span>Crafting cost</span><span class="gold">${num(r.cost)}</span></div>
     <div class="chips">${r.mats.slice(0,4).map(m=>`<span class="mat">${m[0]} <b>x${m[1]}</b></span>`).join("")}${r.mats.length>4?`<span class="mat">+${r.mats.length-4} more</span>`:""}</div></div>`).join("")}</div></div>

  <div class="sec"><h2>${ICON("book")}Beginner's guide</h2>
   <div class="steps">
    <div class="step"><h4>Plant seeds</h4><p>Each area only grows specific trees. Plant seeds in the right biome and wait for them to grow.</p></div>
    <div class="step"><h4>Chop trees</h4><p>Chop for logs and Chopping XP. Higher levels deal more damage to trees.</p></div>
    <div class="step"><h4>Refine logs</h4><p>Take 10 logs to a refiner to make one refined wood, or buy refined wood from Wood Man Tim or Steve.</p></div>
    <div class="step"><h4>Catch fish</h4><p>Fish spawn in water up to 15 at once. Shiny fish are 1 in 550 and worth 100x normal.</p></div>
    <div class="step"><h4>Craft your gear</h4><p>Bring materials and the coin fee to the right NPC to craft weapons and armor.</p></div>
   </div></div>

  <div class="sec"><h2>${ICON("link")}Game resources</h2>
   <div class="res">
    <a href="https://helmet-heroes.fandom.com/" target="_blank" rel="noopener">${ICON("link")}<div><b>Helmet Heroes Fandom Wiki</b><small>The source wiki for this archive's game data (CC BY-SA).</small></div></a>
    <a href="https://www.helmet-heroes.com/" target="_blank" rel="noopener">${ICON("link")}<div><b>Helmet-Heroes.com</b><small>Official game website and account portal.</small></div></a>
    <div>${ICON("database")}<div><b>Local item icons</b><small>Item icons load from <code>helmet_heroes_by_category/</code> in this folder.</small></div></div>
    <a href="#home" data-clear="1">${ICON("search")}<div><b>Search the archive</b><small>Search across every weapon, recipe, fish, wood and pet at once.</small></div></a>
   </div></div>

  <div class="sec"><h2>${ICON("star")}Recently updated</h2>
   <div class="list">
    <a href="#weapons">${ICON("weapons")}<b>Weapon database</b><small>${WEAPONS.length} weapons across all four categories</small></a>
    <a href="#crafting">${ICON("crafting")}<b>Crafting recipes</b><small>${RECIPES.length} recipes with materials</small></a>
    <a href="#fishing">${ICON("fishing")}<b>Fish collection</b><small>${FISH.length} fish with prices</small></a>
    <a href="#pets">${ICON("pets")}<b>Pet database</b><small>${PETS.length} pets with evolutions</small></a>
   </div></div>`;
}

/* =====================================================
   ROUTER + EVENTS
   ===================================================== */
const PNG={home:"helmet_heroes_by_category/Artillery_Weapons/Bazooka.png",crafting:"helmet_heroes_by_category/Crafting/Blue Mushroom Cube.png",chopping:"helmet_heroes_by_category/Chopping/Blue Mushroom Log.png",fishing:"helmet_heroes_by_category/Fishing/Clipper.png",pets:"helmet_heroes_by_category/Pets/Pet Abomino.png",weapons:"helmet_heroes_by_category/Artillery_Weapons/AK47.png"};const ICON=(n,c="")=>PNG[n]?`<img class="i ${c} icon-png" src="${PNG[n]}" alt="" loading="lazy">`:ICON_SVG(n,c);const SEARCH_HTML=`${ICON("search")}<input placeholder="Search this wiki..." autocomplete="off" data-q>`;

function nav(){
  $("#tabs").innerHTML=TABS.map(t=>`<a href="#${t[0]}" class="${t[0]===cur?"on":""}">${ICON(t[0])}${t[1]}</a>`).join("");
  $("#side").innerHTML=`
    <div class="menu">${TABS.map(t=>`<a href="#${t[0]}" class="${t[0]===cur?"on":""}">${ICON(t[0])}${t[1]}</a>`).join("")}</div>
    <div class="sub">
      <div class="sec-title">Database</div>
      <a href="#weapons">${ICON("weapons")}Weapon stats</a>
      <a href="#crafting">${ICON("crafting")}Recipes &amp; materials</a>
      <a href="#chopping">${ICON("chopping")}Logs &amp; wood</a>
      <a href="#fishing">${ICON("fishing")}Fish &amp; rarity</a>
      <a href="#pets">${ICON("pets")}Pet stats</a>
    </div>
    <div class="sub">
      <div class="sec-title">Resources</div>
      <a href="https://helmet-heroes.fandom.com/" target="_blank" rel="noopener">${ICON("link")}Fandom source</a>
      <a href="https://www.helmet-heroes.com/" target="_blank" rel="noopener">${ICON("link")}Official site</a>
      <a href="#home" data-clear="1">${ICON("search")}Global search</a>
    </div>
    <div class="promo"><h4>Explore. Learn. Play!</h4><p>Everything about Helmet Heroes in one place.</p></div>`;
  $("#bottom").innerHTML=TABS.map(t=>`<a href="#${t[0]}" class="${t[0]===cur?"on":""}">${ICON(t[0])}${t[1]}</a>`).join("");
}

function render(){
  const key=(location.hash||"#home").slice(1);
  cur=PAGES[key]?key:"home";
  nav();
  $("#main").innerHTML=PAGES[cur]();
  document.querySelectorAll("#main .search").forEach(s=>s.innerHTML=SEARCH_HTML);
  document.querySelectorAll("[data-q]").forEach(i=>i.value=Q);
  Object.keys(DB).forEach(drawDB);
  if(cur==="home")drawHome();
  filterStatic();
  window.scrollTo(0,0);
}
function filterStatic(){
  const q=Q.trim().toLowerCase();
  document.querySelectorAll(".rrow").forEach(r=>r.classList.toggle("hide",!!q&&!r.textContent.toLowerCase().includes(q)));
}
function setQ(v){
  Q=v;
  document.querySelectorAll("[data-q]").forEach(i=>{if(i.value!==v)i.value=v;});
  Object.keys(DB).forEach(drawDB);
  if(cur==="home")drawHome();
  filterStatic();
}
function openItem(key,i){
  const c=DB[key], it=c.items[i]; if(!it)return;
  $("#mbox").innerHTML=`<button class="mx" data-close>${ICON("close")}</button>${c.detail(it)}`;
  $("#modal").classList.remove("hide");
}
function closeModal(){$("#modal").classList.add("hide");}

document.addEventListener("input",e=>{if(e.target.matches("[data-q]"))setQ(e.target.value);});
document.addEventListener("change",e=>{
  const k=e.target.dataset.sortsel; if(!k)return;
  S[k].sort=e.target.value; drawDB(k);
});
document.addEventListener("click",e=>{
  const t=e.target;
  if(t.closest("[data-close]")||t.id==="modal"){closeModal();return;}
  if(t.closest("[data-clear]")){setQ("");return;}
  let el;
  if(el=t.closest("[data-open]")){const [k,i]=el.dataset.open.split(":");openItem(k,+i);return;}
  if(el=t.closest("[data-f]")){const [k,f]=el.dataset.f.split("|");S[k].f=f;drawDB(k);return;}
  if(el=t.closest("[data-v]")){const [k,v]=el.dataset.v.split("|");S[k].view=v;drawDB(k);return;}
  if(el=t.closest("[data-dir]")){const k=el.dataset.dir;S[k].dir*=-1;drawDB(k);return;}
  if(el=t.closest("[data-s]")){const [k,c]=el.dataset.s.split("|");if(S[k].sort===c)S[k].dir*=-1;else{S[k].sort=c;S[k].dir=1;}drawDB(k);return;}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
window.addEventListener("hashchange",()=>{closeModal();render();});
window.addEventListener("resize",()=>Object.keys(DB).forEach(drawDB));
$("#topsearch").innerHTML=SEARCH_HTML;
render();

/* =====================================================
   UNIFIED CUSTOM NAVIGATION ICONS (SIZE FIXED)
   ===================================================== */
setTimeout(() => {
  // 1. Inject CSS to lock the icon size and stop them from breaking the layout
  const style = document.createElement('style');
  style.innerHTML = `
    #tabs a img.ico, #side a img.ico, #bottom a img.ico {
      width: 24px !important;
      height: 24px !important;
      object-fit: contain !important;
      margin-right: 8px !important;
      vertical-align: middle !important;
      display: inline-block !important;
    }
    h2 img.ico.lg {
      width: 32px !important;
      height: 32px !important;
      object-fit: contain !important;
      margin-right: 12px !important;
      vertical-align: middle !important;
      display: inline-block !important;
    }
  `;
  document.head.appendChild(style);

  // 2. Define our custom images using the built-in 'ico' fallback system
  const customIcons = {
    gear:     ico("Shields",           ["God Shield","God_Shield"], ""),
    weapons:  ico("Artillery_Weapons", ["Bazooka","bazooka"], ""),
    pets:     ico("Pets",              ["Tebra","tebra"], ""),
    fishing:  ico("Fishing",           ["Clipper","clipper"], ""),
    chopping: ico("Chopping",          ["Palm Tree Log","Palm_Tree_Log"], ""),
    crafting: ico("Crafting",          ["Blue Mushroom Cube","Blue_Mushroom_Cube"], "")
  };

  // 3. Replace icons in Top Nav, Sidebar, and Bottom Nav
  document.querySelectorAll('#tabs a, #side .menu a, #bottom a').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const key = href.replace('#','');
    
    // Only replace if we have a custom icon AND the element hasn't already been replaced
    if (customIcons[key] && !a.querySelector('img.ico')) {
      const currentIcon = a.querySelector('svg') || a.querySelector('img.icon-png');
      if (currentIcon) {
        currentIcon.outerHTML = customIcons[key];
      }
    }
  });

  // 4. Fix the page header icon (Gear database)
  document.querySelectorAll('h2').forEach(h2 => {
    if (h2.textContent.includes('Gear database') && !h2.querySelector('img.ico')) {
      const currentIcon = h2.querySelector('svg') || h2.querySelector('img.icon-png');
      if (currentIcon) {
        const headerImg = ico("Shields", ["God Shield", "God_Shield"], "lg");
        currentIcon.outerHTML = headerImg;
      }
    }
  });
}, 150);