/**
 * LAMAA | لَمعة — Accessible FAQ Accordion Component
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.Faq = function (state) {
  var dict = window.LAMAA_I18N[state.lang].faq;
  var esc = window.LAMAA_UTILS.escapeHtml;

  var itemsHtml = dict.items.map(function (item, idx) {
    var expanded = state.activeFaqIndex === idx;
    var panelId = 'faq-panel-' + idx;
    return (
      '<div class="faq-item">' +
        '<h3 style="margin:0;">' +
          '<button type="button" class="faq-trigger" data-faq-toggle="' + idx + '" aria-expanded="' + expanded + '" aria-controls="' + panelId + '">' +
            '<span>' + esc(item.q) + '</span>' +
            '<span class="faq-icon" aria-hidden="true"></span>' +
          '</button>' +
        '</h3>' +
        '<div id="' + panelId + '" class="faq-panel"' + (expanded ? '' : ' hidden') + '>' +
          '<p style="margin:0;">' + esc(item.a) + '</p>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  return (
    '<section id="faq" class="section section--sand">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(dict.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(dict.title) + '</h2>' +
          '</div>' +
          '<p class="section-lead">' + esc(dict.lead) + '</p>' +
        '</div>' +
        '<div class="faq-list">' + itemsHtml + '</div>' +
      '</div>' +
    '</section>'
  );
};
