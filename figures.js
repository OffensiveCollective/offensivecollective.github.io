'use strict';
// The illustrations are local examples. Only a visitor's selection changes a view.
(() => {
  for (const figure of document.querySelectorAll('[data-figure]')) {
    const controls = figure.querySelector('.views');
    const buttons = Array.from(controls.children);
    const notes = Array.from(figure.querySelector('figcaption').children);
    function select(index) {
      buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === index));
        notes[i].hidden = i !== index;
      });
      figure.classList.toggle('alternate', index === 1);
    }
    select(0);
    buttons.forEach((button, i) => {
      button.onclick = () => {
        // Respect both the system setting and the pause control on the hero.
        figure.classList.toggle('animated', running && !reduced.matches);
        select(i);
      };
    });
    controls.hidden = false;
  }
})();
