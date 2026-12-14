// The lazy assistant: same sheet of paper, same old answer.
let lastSheet: string[] = [];
let lastCount = 0;

function countItems(sheet: string[]) {
  if (sheet === lastSheet) return 'count: ' + lastCount + ' (reused the old answer)';
  lastSheet = sheet;
  lastCount = sheet.length;
  return 'count: ' + lastCount;
}

const list = ['milk'];
console.log(countItems(list)); // 'count: 1'

// Wrong: scribble on the old sheet.
list.push('bread');
console.log(countItems(list)); // 'count: 1 (reused the old answer)': wrong, there are 2

// Right: hand over a fresh sheet.
console.log(countItems([...list])); // 'count: 2'
