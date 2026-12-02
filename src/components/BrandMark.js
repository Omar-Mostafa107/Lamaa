/**
 * LAMAA | لَمعة — Original Standalone Brand Mark & Lockup Component
 * Architectural specular light-facet diamond inside a precision hairline frame.
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.BrandMark = function (variant) {
  var isLight = variant === 'light';
  var strokeColor = isLight ? '#F6F3EC' : '#171916';
  var accentColor = isLight ? '#D69657' : '#A86428';

  return (
    '<span class="brand-lockup">' +
      '<svg class="brand-lockup__mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="2.5" y="2.5" width="35" height="35" stroke="' + strokeColor + '" stroke-width="1.25" />' +
        '<path d="M20 7.5C20 15.2 24.8 20 32.5 20C24.8 20 20 24.8 20 32.5C20 24.8 15.2 20 7.5 20C15.2 20 20 15.2 20 7.5Z" stroke="' + strokeColor + '" stroke-width="1.35" stroke-linejoin="miter" />' +
        '<circle cx="20" cy="20" r="2.2" fill="' + accentColor + '" />' +
      '</svg>' +
      '<span class="brand-lockup__text" dir="ltr">' +
        '<span class="brand-lockup__en">LAMAA</span>' +
        '<span class="brand-lockup__divider" aria-hidden="true"></span>' +
        '<span class="brand-lockup__ar" lang="ar">لَمعة</span>' +
      '</span>' +
    '</span>'
  );
};
