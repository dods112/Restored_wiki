(function () {
  // name | level | damage | bonus or velocity | reach/range | two-handed | buy | sell | from | materials
  const add = (list, text) => text.trim().split("\n").forEach(line => {
    const row = line.trim().split("|");
    if (!list.some(x => x[0] === row[0])) list.push(row);
  });

  add(MELEE_RAW, `
God Dagger|360|198-219|-|3|No|3,100,000|1,085,000|Scott|2 Shiny Sliver
Frozen Mithril Axe|375|275-320|Ice Damage +45|4.7|Yes|6,400,000|2,240,000|Scott|6 Snow Covered Wood, 2 Robot Bar, 5 Snow Fish, 2 Ice Fish, 2 Shiny Ice Fish
Cyro Thorn Blade|435|210-235|Ice Damage +35|4.2|No|7,500,000|2,625,000|Dan|2 Shiny Ice Fish, 4 Snow Covered Wood
Cyro X Force|453|325-356|Ice Damage +51|5.5|Yes|12,500,000|4,375,000|Dan|2 Shiny Snow Fish, 2 Robot Bar, 1 Metal Guppy
Ultra Scimitar|533|260-290|-|4.4|No|15,000,000|5,250,000|Hamlet|6 Pootnick, 1 Shiny Hairloom, 4 Snow Covered Wood, 3 Chestnut Wood, 2 Colored Wood
Ultima|540|395-440|-|5.9|Yes|20,000,000|7,000,000|Bobby|4 Hairloom, 4 Hertle, 1 Lion Fish, 3 Red Mushroom Cube, 2 Chestnut Wood
Coal Blazer|785|340-395|Fire Damage +45|4.3|No|34,600,000|12,110,000|Isaac Jr|3 Shiny Lava Reef Fish, 1 Flame Coy
Inferno|800|460-520|Fire Damage +55|5.8|Yes|44,000,000|15,399,999|Isaac Jr|1 Shiny Lava Spud, 3 Colored Wood, 4 Robot Bar, 3 Flame Coy
God Scimitar|1007|450-530|-|4.9|No|55,000,000|19,250,000|Toddwell|1 Pootnick, 1 Red Mushroom Cube, 2 Hertle
God Blade|1020|620-730|-|6.3|Yes|85,000,000|29,749,999|Toddwell|1 Shiny Hairloom, 4 Palm Tree Wood, 2 Cloud Tree Wood
`);

  add(RANGED_RAW, `
Divine Bow|300|224-244|-|100|Yes|3,550,000|1,242,500|Scott|6 Pootnick, 3 Puffer
Mystic Tribal Bow|375|280-314|-|100|Yes|7,100,000|2,485,000|Dan|3 Palm Tree Wood, 1 Chestnut Wood, 2 Colored Wood, 5 Greenspot, 3 Clipper
Ghillie Bow|495|330-378|-|100|Yes|17,000,000|5,950,000|Hamlet|8 Sliver, 2 Plant Fungus, 1 Coconut Fish, 1 Plant Bacteria, 1 Clipper
Millennium Bow|795|438-514|-|100|Yes|38,000,000|13,300,000|Isaac Jr|3 Plant Fungus, 3 Junk Wood, 3 Robot Bar
Angelic Bow|1010|588-750|-|100|Yes|76,000,000|26,600,000|Toddwell|4 Snow Fish, 2 Pine Block, 3 Cloud Tree Wood
`);

  add(MAGIC_RAW, `
Phantom Wand|301|106-139|-|3.1|No|2,600,000|910,000|Isaac Jr|3 Stagnant Scum, 3 Glowshine, 3 Robot Bar
Phantom Staff|320|173-225|-|4.7|Yes|3,700,000|1,295,000|Isaac Sr|1 Shiny Ice Fish, 7 Robot Bar
Hydro Tech Wand|373|139-168|-|-|No|5,900,000|2,064,999|Isaac Jr|3 Stagnant Scum, 3 Glowshine, 3 Robot Bar
Hydro Tech Staff|390|218-260|-|5.5|Yes|37,800,000|13,230,000|Isaac Sr|1 Shiny Ice Fish, 7 Robot Bar
Spellbound Wand|465|170-185|-|-|No|13,000,000|4,550,000|Bobby|3 Stagnant Scum, 3 Glowshine, 3 Robot Bar
Spellbound Staff|505|240-300|-|5.5|Yes|19,000,000|6,650,000|Bobby|1 Shiny Ice Fish, 7 Robot Bar
Empowered Wand|796|280-315|-|4.3|No|34,000,000|11,900,000|Isaac Jr|3 Stagnant Scum, 3 Glowshine, 3 Robot Bar
Empowered Staff|797|330-380|-|5.5|Yes|37,800,000|13,230,000|Isaac Sr|1 Shiny Ice Fish, 7 Robot Bar
Gemstone Wand|1003|360-450|-|5|No|62,000,000|21,700,000|Toddwell|2 Mushroom Coy, 2 Subordinate, 2 Snow Covered Wood
Gemstone Staff|1007|480-560|-|6.2|Yes|76,000,000|26,600,000|Toddwell|3 Chestnut Wood, 5 Glopper
`);

  add(ART_RAW, `
Enforcer Gun|353|106-130|300|70|Yes|5,050,000|1,767,500|Wood Man Steve|9 Glopper
Skull Bone Gun|395|160-210|450|70|Yes|9,050,000|3,167,500|Dan|3 Junk Wood, 1 Red Mushroom Cube, 3 Pumphin, 1 Shiny Pootnick, 1 Furry Feen
Radiator Gun|515|250-335|360|70|Yes|20,800,000|7,280,000|Jenkins|5 Purple Sheet Wood, 4 Robot Bar, 4 Junk Wood
Corruptor|800|290-385|360|70|Yes|38,500,000|13,475,000|Isaac Jr|2 Mud Fish, 3 Dark Toad, 4 Chestnut Wood
Neoplasti Blaster|1007|450-600|300|70|Yes|77,000,000|26,950,000|Toddwell|5 Dark Reaper, 5 Maple Wood
`);
})();
