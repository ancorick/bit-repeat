function bin32(n) {
  const s = (n >>> 0).toString(2).padStart(32, "0");
  return s.match(/.{8}/g).join(" ");
}

function isFree(mask, bit) {
  return (~mask & bit) !== 0;
}

function hasRepeat(str, showSteps = false) {
  const masks = new Map();
  let step = 0;

  for (const ch of str) {
    step++;
    const code = ch.codePointAt(0);
    const word = code >>> 5;
    const k = code & 31;
    const bit = 1 << k;
    const mask = masks.get(word) ?? 0;
    const free = isFree(mask, bit);

    if (showSteps) {
      console.log(`Шаг ${step}: '${ch}' (код ${code}, слово ${word}, бит ${k})`);
      console.log(`  bit   = ${bin32(bit)}`);
      console.log(`  ~mask = ${bin32(~mask)}`);
      console.log(`  &bit  = ${bin32(~mask & bit)}  ${free ? "→ свободно ✔" : "→ занято ✖"}`);
    }

    if (!free) return true;

    masks.set(word, mask ^ bit);

    if (showSteps) console.log(`  mask  = ${bin32(masks.get(word))}\n`);
  }

  return false;
}

const input = process.argv[2];

if (input === undefined) {
  console.log('Использование: node xxx.js "строка"');
  process.exit(1);
}

console.log(`Строка: "${input}"\n`);
const result = hasRepeat(input, true);
console.log(result ? "Есть повторы" : "Повторов нет");