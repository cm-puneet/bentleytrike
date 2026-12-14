/* BT product gallery "Load more / Load less photos": on the desktop grid only the first N visible images show until the
   button is clicked; clicking again collapses them. Re-applied when Impact hides/shows images for the selected colour (hidden attribute changes). */
(() => {
  const setup = (gallery) => {
    if (gallery.btMore) return;
    const limit = parseInt(gallery.getAttribute('data-bt-more'), 10);
    const list = gallery.querySelector('.product-gallery__media-list');
    const button = gallery.querySelector('.bt-gallery-more');
    if (!limit || !list || !button) return;
    gallery.btMore = true;
    let expanded = false;
    const apply = () => {
      const visible = Array.from(list.children).filter((el) => el.classList.contains('product-gallery__media') && !el.hidden);
      visible.forEach((el, i) => el.classList.toggle('bt-more-hidden', !expanded && i >= limit));
      list.querySelectorAll('.product-gallery__media[hidden].bt-more-hidden').forEach((el) => el.classList.remove('bt-more-hidden'));
      button.hidden = visible.length <= limit;
      button.textContent = expanded ? less : more;
      button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    };
    const more = gallery.getAttribute('data-bt-more-text') || 'Load more photos';
    const less = gallery.getAttribute('data-bt-less-text') || 'Load less photos';
    button.addEventListener('click', () => {
      expanded = !expanded;
      apply();
      if (!expanded) {
        const top = list.getBoundingClientRect().top;
        if (top < 0) window.scrollBy({ top: top - 120, behavior: 'smooth' });
      }
    });
    new MutationObserver(() => { expanded = false; apply(); }).observe(list, { attributes: true, attributeFilter: ['hidden'], subtree: true });
    apply();
  };
  const init = () => document.querySelectorAll('product-gallery[data-bt-more]').forEach(setup);
  init();
  document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('shopify:section:load', init);
})();
