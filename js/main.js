(function () {
  'use strict';

  var quotes = [
    { text: '“Aenean lacinia bibendum nulla sed consectetur. Cras mattis consectetur purus sit amet fermentum...”', author: 'John Doe, Art Director at ABC' },
    { text: '“Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec sed odio dui. Aenean eu leo quam...”', author: 'Susan Sims, Interaction Designer at XYZ' },
    { text: '“Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum...”', author: 'Mark Lee, Product Manager at QWE' },
    { text: '“Nullam id dolor id nibh ultricies vehicula ut id elit. Etiam porta sem malesuada magna...”', author: 'Anna Ross, Developer at RTY' },
    { text: '“Donec ullamcorper nulla non metus auctor fringilla. Curabitur blandit tempus porttitor...”', author: 'Kevin Hart, CEO at UIO' }
  ];

  var dots = document.querySelectorAll('.dots__item');
  var text = document.getElementById('quote-text');
  var author = document.getElementById('quote-author');

  Array.prototype.forEach.call(dots, function (dot, i) {
    dot.addEventListener('click', function () {
      text.textContent = quotes[i].text;
      author.textContent = quotes[i].author;
      Array.prototype.forEach.call(dots, function (d) {
        d.classList.remove('dots__item--active');
      });
      dot.classList.add('dots__item--active');
    });
  });

  var toggle = document.getElementById('nav-toggle');
  Array.prototype.forEach.call(document.querySelectorAll('.nav__link'), function (link) {
    link.addEventListener('click', function () {
      toggle.checked = false;
    });
  });
})();
