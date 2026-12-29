const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Mobile menu
const menu = $('#menu'), menuBtn = $('.menu-btn');
const setMenu = (open) => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// Highlight the section being read
const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) $$('nav a').forEach((a) => a.classList.toggle('current', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach((s) => spy.observe(s));

// Toggle buttons
function pressed(button) {
  button.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === button));
}

// Hero: order by order, or as an average
$$('[data-view]').forEach((b) => b.addEventListener('click', () => {
  const avg = b.dataset.view === 'avg';
  pressed(b);
  $('.dots').classList.toggle('avg', avg);
  $('.avg-text').hidden = !avg;
  $('.each-text').hidden = avg;
}));

// Chart views
$$('[data-panel]').forEach((b) => b.addEventListener('click', () => {
  pressed(b);
  $$('.panel').forEach((p) => { p.hidden = p.id !== b.dataset.panel; });
}));

// Heat matrix readout
const cells = [...$$('.matrix:not(.growth) td:not(.sum)')];
const value = (td) => Number(td.textContent.replace(/[^0-9]/g, ''));
const average = cells.reduce((sum, td) => sum + value(td), 0) / cells.length;
cells.forEach((td) => {
  const read = () => {
    const product = td.parentElement.cells[0].textContent;
    const region = $('.matrix thead tr').cells[td.cellIndex].textContent;
    const diff = Math.round(value(td) - average);
    $('#readout').textContent = `${product} in ${region}: £${value(td)}K, £${Math.abs(diff)}K ${diff < 0 ? 'below' : 'above'} the average cell.`;
  };
  td.tabIndex = 0;
  ['mouseenter', 'focus', 'click'].forEach((type) => td.addEventListener(type, read));
});

// Lightbox
const box = $('#lightbox');
$$('.zoom').forEach((b) => b.addEventListener('click', () => {
  const img = b.querySelector('img');
  box.querySelector('img').src = img.src;
  box.querySelector('img').alt = img.alt;
  box.querySelector('p').textContent = b.dataset.caption;
  box.showModal();
}));
$('.close').addEventListener('click', () => box.close());
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });

// Embed the video once an ID is set in index.html (privacy-enhanced mode)
const video = $('.video');
if (video.dataset.youtubeId) {
  const frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.dataset.youtubeId);
  frame.title = 'Sales Analytics Dashboard walkthrough video';
  frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
  frame.allowFullscreen = true;
  frame.loading = 'lazy';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  video.replaceChildren(frame);
}

$('#year').textContent = new Date().getFullYear();
