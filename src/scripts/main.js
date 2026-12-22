'use strict';

// write code here
const items = document.querySelectorAll('.tree li');

for (const item of items) {
  const span = document.createElement('span');

  span.append(item.firstChild);

  item.prepend(span);

  const nestedList = item.querySelector('ul');

  if (nestedList) {
    span.addEventListener('click', (e) => {
      nestedList.hidden = !nestedList.hidden;
    });
  }
}
