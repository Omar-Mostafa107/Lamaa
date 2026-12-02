/**
 * LAMAA | لَمعة — Why LAMAA? Editorial Manifesto Section
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.WhyLamaa = function (state) {
  var dict = window.LAMAA_I18N[state.lang].whyLamaa;
  var esc = window.LAMAA_UTILS.escapeHtml;

  var pillarsHtml = dict.pillars.map(function (p) {
    return (
      '<div class="why-pillar reveal">' +
        '<span class="why-pillar__num ltr-num">' + esc(p.num) + '</span>' +
        '<div>' +
          '<h3 class="why-pillar__title">' + esc(p.title) + '</h3>' +
          '<p class="why-pillar__desc">' + esc(p.desc) + '</p>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  return (
    '<section id="about" class="section section--olive">' +
      '<div class="container">' +
        '<div class="why-grid">' +
          '<div class="reveal">' +
            '<div class="eyebrow">' + esc(dict.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(dict.title) + '</h2>' +
            '<p class="why-manifesto__quote">&ldquo;' + esc(dict.quote) + '&rdquo;</p>' +
            '<p class="section-lead">' + esc(dict.intro) + '</p>' +
          '</div>' +
          '<div class="why-pillars">' + pillarsHtml + '</div>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
};
