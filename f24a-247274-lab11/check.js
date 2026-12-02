const checks = [
  ["Project roll", "247274"],
  ["Project", "The Bolt Counter"],
  ["Price per box", "84"],
  ["Database", "boltshop"],
  ["Collection", "bolts"],
  ["API path", "/bolts"]
];
console.log("\\nLAB 11 - PROJECT CHECK");
checks.forEach(([label, value]) => console.log(`${label.padEnd(18)}: ${value}`));
console.log("\\nMorning money: 7 boxes x 84 = 588");
console.log("After Ali:      10 boxes x 84 = 840");
console.log("After Noor:     15 boxes x 84 = 1260\\n");
