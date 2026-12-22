'use strict';

// write code here
const items = document.querySelectorAll('.tree li');

for (const item of items) {
  const nestedList = item.querySelector('ul');

  if (!nestedList) {
    continue;
  }

  const span = document.createElement('span');

  span.append(item.firstChild);

  item.prepend(span);

  span.addEventListener('click', (e) => {
    nestedList.hidden = !nestedList.hidden;
  });
}
