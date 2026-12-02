/**
 * LAMAA | لَمعة — How It Works Section (Architectural Numbered Rail)
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.HowItWorks = function (state) {
  var dict = window.LAMAA_I18N[state.lang].howItWorks;
  var esc = window.LAMAA_UTILS.escapeHtml;

  var stepsHtml = dict.steps.map(function (step) {
    return (
      '<article class="step-block reveal">' +
        '<span class="step-block__num ltr-num">' + esc(step.num) + '</span>' +
        '<h3 class="step-block__title">' + esc(step.title) + '</h3>' +
        '<p class="step-block__desc">' + esc(step.desc) + '</p>' +
      '</article>'
    );
  }).join('');

  return (
    '<section id="how-it-works" class="section">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(dict.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(dict.title) + '</h2>' +
          '</div>' +
          '<p class="section-lead">' + esc(dict.lead) + '</p>' +
        '</div>' +
        '<div class="steps-rail">' + stepsHtml + '</div>' +
        '<div class="mobile-unit-strip reveal">' +
          '<strong>' + esc(dict.stripTitle) + '</strong>' +
          '<span style="color:var(--ink-secondary);">' + esc(dict.stripText) + '</span>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
};
