/**
 * LAMAA | لَمعة — Services Section (Editorial Magazine Layout)
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.Services = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var svcDict = dict.services;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var fmtEgp = window.LAMAA_UTILS.formatEgp;
  var fmtDur = window.LAMAA_UTILS.formatDuration;
  var arrow = state.lang === 'ar' ? '&larr;' : '&rarr;';

  var itemsHtml = window.LAMAA_CONFIG.services.map(function (svc, idx) {
    var copy = svcDict.items[svc.id];
    var numStr = '0' + (idx + 1);
    var featuredClass = svc.featured ? ' service-item--featured' : '';

    return (
      '<article class="service-item' + featuredClass + ' reveal">' +
        '<div class="service-item__media">' +
          '<img src="' + svc.image + '" alt="' + esc(copy.name) + '" width="880" height="657" loading="lazy" />' +
          '<span class="service-item__index ltr-num">' + numStr + '</span>' +
        '</div>' +
        '<div class="service-item__body">' +
          '<h3 class="service-item__title">' + esc(copy.name) + '</h3>' +
          '<p class="service-item__desc">' + esc(copy.desc) + '</p>' +
          '<div class="service-item__meta">' +
            '<span class="service-item__price">' + esc(dict.fromLabel) + ' ' + fmtEgp(svc.startingPrice, state.lang) + '</span>' +
            '<span class="service-item__duration">' + fmtDur(svc.durationMins, state.lang) + '</span>' +
          '</div>' +
          '<button type="button" class="service-item__action" data-book-service="' + svc.id + '">' +
            '<span>' + esc(svcDict.bookService) + '</span>' +
            '<span aria-hidden="true">' + arrow + '</span>' +
          '</button>' +
        '</div>' +
      '</article>'
    );
  }).join('');

  return (
    '<section id="services" class="section">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(svcDict.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(svcDict.title) + '</h2>' +
          '</div>' +
          '<p class="section-lead">' + esc(svcDict.lead) + '</p>' +
        '</div>' +
        '<div class="services-editorial">' + itemsHtml + '</div>' +
        '<p class="pricing-disclaimer-note">' + esc(svcDict.priceDisclaimer) + '</p>' +
      '</div>' +
    '</section>'
  );
};
