// A function that mutates its argument is impure too.
function addItemBad(list: string[], item: string) {
  list.push(item); // changes the caller's array
  return list;
}

const shopping = ['milk'];
addItemBad(shopping, 'bread');
console.log(shopping); // ['milk', 'bread']: the caller's data changed underneath them
