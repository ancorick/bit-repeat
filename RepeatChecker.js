function bin32(n) {
  const s = (n >>> 0).toString(2).padStart(32, "0");
  return s.match(/.{8}/g).join(" ");
}

function isFree(mask, bit) {
  return (~mask & bit) !== 0;
}

function hasRepeat(str, showSteps = false) {
  let mask = 0;

  for (let i = 0; i < str.length; i++) {
    const k = str.charCodeAt(i) - 97;
    if (k < 0 || k > 25) continue;

    const bit = 1 << k;
    const free = isFree(mask, bit);

    if (showSteps) {
      console.log(`Шаг ${i + 1}: '${str[i]}' (k=${k})`);
      console.log(`  bit   = ${bin32(bit)}`);
      console.log(`  ~mask = ${bin32(~mask)}`);
      console.log(`  &bit  = ${bin32(~mask & bit)}  ${free ? "→ свободно ✔" : "→ занято ✖"}`);
    }

    if (!free) return true;

    mask ^= bit;

    if (showSteps) console.log(`  mask  = ${bin32(mask)}\n`);
  }

  return false;
}

console.log("Результат:", hasRepeat("andoa", true));
console.log("abc  ->", hasRepeat("abc"));
console.log("anoda->", hasRepeat("anoda"));