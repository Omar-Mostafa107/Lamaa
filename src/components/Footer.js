/**
 * LAMAA | لَمعة — Final CTA & Architectural Footer Component
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.FinalCta = function (state) {
  var dict = window.LAMAA_I18N[state.lang].finalCta;
  var esc = window.LAMAA_UTILS.escapeHtml;

  return (
    '<section class="section--obsidian final-cta">' +
      '<div class="container">' +
        '<div class="final-cta__inner reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(dict.eyebrow) + '</div>' +
            '<h2 class="final-cta__headline">' + esc(dict.headline) + '</h2>' +
          '</div>' +
          '<a href="#booking" class="btn btn--light">' + esc(dict.cta) + '</a>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
};

window.LAMAA_COMPONENTS.Footer = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var nav = dict.nav;
  var ft = dict.footer;
  var contact = window.LAMAA_CONFIG.contact;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var hours = state.lang === 'ar' ? contact.hoursAr : contact.hoursEn;

  return (
    '<footer id="contact" class="site-footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<a href="#home" aria-label="LAMAA | لَمعة">' +
              window.LAMAA_COMPONENTS.BrandMark('light') +
            '</a>' +
            '<p class="footer-desc">' + esc(ft.desc) + '</p>' +
            '<div class="lang-switch lang-switch--dark" role="group" aria-label="Language">' +
              '<button type="button" class="lang-switch__btn" data-set-lang="ar" aria-pressed="' + (state.lang === 'ar') + '">عربي</button>' +
              '<button type="button" class="lang-switch__btn" data-set-lang="en" aria-pressed="' + (state.lang === 'en') + '">EN</button>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h3 class="footer-heading">' + esc(ft.navTitle) + '</h3>' +
            '<ul class="footer-list">' +
              '<li><a href="#home">' + esc(nav.home) + '</a></li>' +
              '<li><a href="#services">' + esc(nav.services) + '</a></li>' +
              '<li><a href="#packages">' + esc(nav.packages) + '</a></li>' +
              '<li><a href="#how-it-works">' + esc(nav.howItWorks) + '</a></li>' +
              '<li><a href="#about">' + esc(nav.about) + '</a></li>' +
              '<li><a href="#booking">' + esc(nav.bookNow) + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="footer-heading">' + esc(ft.contactTitle) + '</h3>' +
            '<ul class="footer-list">' +
              '<li><a href="tel:' + esc(contact.phoneDisplay.replace(/\s+/g, '')) + '" class="ltr-num">' + esc(contact.phoneDisplay) + '</a></li>' +
              '<li><a href="mailto:' + esc(contact.email) + '" class="ltr-num">' + esc(contact.email) + '</a></li>' +
              '<li>' + esc(hours) + '</li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="footer-heading">' + esc(ft.socialTitle) + '</h3>' +
            '<ul class="footer-list">' +
              '<li><a href="' + esc(contact.social.instagram) + '" target="_blank" rel="noopener noreferrer">Instagram</a></li>' +
              '<li><a href="' + esc(contact.social.facebook) + '" target="_blank" rel="noopener noreferrer">Facebook</a></li>' +
              '<li><a href="' + esc(contact.social.tiktok) + '" target="_blank" rel="noopener noreferrer">TikTok</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>' + esc(ft.copyright) + '</span>' +
          '<span>' + esc(ft.placeholderNote) + '</span>' +
        '</div>' +
      '</div>' +
    '</footer>'
  );
};
