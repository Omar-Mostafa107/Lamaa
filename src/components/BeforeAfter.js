/**
 * LAMAA | لَمعة — Interactive Before & After Comparison Slider
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.BeforeAfter = function (state) {
  var ba = window.LAMAA_I18N[state.lang].beforeAfter;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var imgs = window.LAMAA_CONFIG.images;
  var pos = Number(state.sliderPos);

  var notesHtml = ba.notes.map(function (n) {
    return (
      '<div class="ba-note-item">' +
        '<h3>' + esc(n.title) + '</h3>' +
        '<p>' + esc(n.desc) + '</p>' +
      '</div>'
    );
  }).join('');

  return (
    '<section id="before-after" class="section">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(ba.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(ba.title) + '</h2>' +
          '</div>' +
          '<p class="section-lead">' + esc(ba.lead) + '</p>' +
        '</div>' +
        '<div class="ba-layout">' +
          '<div class="ba-stage" id="ba-stage">' +
            '<img class="ba-img" src="' + imgs.before + '" alt="' + esc(ba.beforeLabel) + '" width="1200" height="669" loading="lazy" />' +
            '<div class="ba-after-clip" id="ba-after-clip" style="clip-path: inset(0 0 0 ' + pos + '%);">' +
              '<img class="ba-img" src="' + imgs.after + '" alt="' + esc(ba.afterLabel) + '" width="1200" height="669" loading="lazy" />' +
            '</div>' +
            '<div class="ba-divider" id="ba-divider" style="left:' + pos + '%;"></div>' +
            '<div class="ba-handle" id="ba-handle" style="left:' + pos + '%;" aria-hidden="true">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
                '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>' +
              '</svg>' +
            '</div>' +
            '<span class="ba-label ba-label--before">' + esc(ba.beforeLabel) + '</span>' +
            '<span class="ba-label ba-label--after">' + esc(ba.afterLabel) + '</span>' +
            '<input type="range" id="ba-range" class="ba-range" min="5" max="95" value="' + pos + '" aria-label="' + esc(ba.sliderAria) + '" />' +
          '</div>' +
          '<div class="ba-notes">' + notesHtml + '</div>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
};
