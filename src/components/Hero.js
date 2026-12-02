/**
 * LAMAA | لَمعة — Hero Section (Asymmetric Editorial Spread)
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.Hero = function (state) {
  var dict = window.LAMAA_I18N[state.lang].hero;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var heroImg = window.LAMAA_CONFIG.images.hero;

  return (
    '<section id="home" class="hero">' +
      '<div class="container">' +
        '<div class="hero-grid">' +
          '<div class="hero-content">' +
            '<div>' +
              '<div class="eyebrow">' + esc(dict.eyebrow) + '</div>' +
              '<h1 class="hero-headline">' + esc(dict.headline) + '</h1>' +
              '<p class="hero-tagline">' + esc(dict.tagline) + '</p>' +
              '<p class="hero-copy">' + esc(dict.copy) + '</p>' +
              '<div class="hero-actions">' +
                '<a href="#booking" class="btn btn--primary">' + esc(dict.primaryCta) + '</a>' +
                '<a href="#services" class="btn btn--outline">' + esc(dict.secondaryCta) + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="hero-footer-meta">' +
              '<span>' + esc(dict.metaNote) + '</span>' +
              '<a href="#services" class="scroll-cue">' +
                '<span class="scroll-cue__line" aria-hidden="true"></span>' +
                '<span>' + esc(dict.scrollCue) + '</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
          '<div class="hero-media">' +
            '<div class="hero-frame">' +
              '<img src="' + heroImg + '" alt="' + esc(dict.headline) + '" width="1280" height="714" fetchpriority="high" />' +
            '</div>' +
            '<div class="hero-caption-bar">' +
              '<span>' + esc(dict.captionLeft) + '</span>' +
              '<span>' + esc(dict.captionRight) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
};
