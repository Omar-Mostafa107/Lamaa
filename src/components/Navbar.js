/**
 * LAMAA | لَمعة — Navigation Header, Mobile Drawer & Sticky Mobile CTA
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.Navbar = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var nav = dict.nav;
  var esc = window.LAMAA_UTILS.escapeHtml;

  var links = [
    { href: '#home', label: nav.home },
    { href: '#services', label: nav.services },
    { href: '#packages', label: nav.packages },
    { href: '#how-it-works', label: nav.howItWorks },
    { href: '#about', label: nav.about },
    { href: '#contact', label: nav.contact }
  ];

  var desktopLinksHtml = links.map(function (item) {
    return '<li><a href="' + item.href + '">' + esc(item.label) + '</a></li>';
  }).join('');

  var mobileLinksHtml = links.map(function (item) {
    return '<li><a href="' + item.href + '" data-mobile-nav-link="true">' + esc(item.label) + '<span aria-hidden="true">&nearr;</span></a></li>';
  }).join('');

  var menuIcon = state.mobileMenuOpen
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>';

  return (
    '<header class="site-header">' +
      '<div class="container nav-inner">' +
        '<a href="#home" aria-label="LAMAA | لَمعة">' +
          window.LAMAA_COMPONENTS.BrandMark('dark') +
        '</a>' +
        '<nav aria-label="' + esc(dict.footer.navTitle) + '">' +
          '<ul class="nav-links">' + desktopLinksHtml + '</ul>' +
        '</nav>' +
        '<div class="nav-actions">' +
          '<div class="lang-switch" role="group" aria-label="Language">' +
            '<button type="button" class="lang-switch__btn" data-set-lang="ar" aria-pressed="' + (state.lang === 'ar') + '">عربي</button>' +
            '<button type="button" class="lang-switch__btn" data-set-lang="en" aria-pressed="' + (state.lang === 'en') + '">EN</button>' +
          '</div>' +
          '<a href="#booking" class="btn btn--primary btn--sm nav-cta-desktop">' + esc(nav.bookNow) + '</a>' +
          '<button type="button" class="nav-menu-toggle" data-toggle-menu="true" aria-expanded="' + state.mobileMenuOpen + '" aria-controls="mobile-drawer" aria-label="' + esc(state.mobileMenuOpen ? nav.menuClose : nav.menuOpen) + '">' +
            menuIcon +
          '</button>' +
        '</div>' +
      '</div>' +
    '</header>' +
    '<div id="mobile-drawer" class="mobile-drawer' + (state.mobileMenuOpen ? ' is-open' : '') + '" aria-hidden="' + (!state.mobileMenuOpen) + '">' +
      '<ul class="mobile-drawer__list">' + mobileLinksHtml + '</ul>' +
      '<div>' +
        '<a href="#booking" class="btn btn--primary btn--full" data-mobile-nav-link="true">' + esc(nav.bookNow) + '</a>' +
      '</div>' +
    '</div>'
  );
};

window.LAMAA_COMPONENTS.MobileStickyBar = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var esc = window.LAMAA_UTILS.escapeHtml;
  return (
    '<div id="mobile-sticky-cta" class="mobile-sticky-cta" role="region" aria-label="' + esc(dict.mobileBar.cta) + '">' +
      '<div>' +
        '<div style="font-size:0.75rem;color:var(--accent-amber-on-dark);font-weight:600;">LAMAA | لَمعة</div>' +
        '<div style="font-size:0.8125rem;color:var(--ink-on-dark-secondary);">' + esc(dict.mobileBar.label) + '</div>' +
      '</div>' +
      '<a href="#booking" class="btn btn--light btn--sm">' + esc(dict.mobileBar.cta) + '</a>' +
    '</div>'
  );
};
