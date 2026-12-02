/**
 * LAMAA | لَمعة — Illustrative Sample / Demo Testimonials Component
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.Testimonials = function (state) {
  var dict = window.LAMAA_I18N[state.lang].testimonials;
  var esc = window.LAMAA_UTILS.escapeHtml;

  var cardsHtml = dict.items.map(function (item) {
    return (
      '<article class="quote-card reveal">' +
        '<p class="quote-card__text">&ldquo;' + esc(item.quote) + '&rdquo;</p>' +
        '<div>' +
          '<div class="quote-card__author">' + esc(item.author) + '</div>' +
          '<div class="quote-card__meta">' + esc(item.meta) + '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');

  return (
    '<section id="testimonials" class="section">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(dict.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(dict.title) + '</h2>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:0.75rem;align-items:flex-start;">' +
            '<p class="section-lead">' + esc(dict.lead) + '</p>' +
            '<span class="demo-label">' + esc(dict.demoBadge) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="testimonials-grid">' + cardsHtml + '</div>' +
      '</div>' +
    '</section>'
  );
};
