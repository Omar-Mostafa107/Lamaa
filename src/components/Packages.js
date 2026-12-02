/**
 * LAMAA | لَمعة — Interactive Package Selector & Comparison Matrix
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.Packages = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var pkgDict = dict.packages;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var fmtDur = window.LAMAA_UTILS.formatDuration;
  var calc = window.LAMAA_BOOKING_ADAPTER.calculateEstimate;

  var vehicleBtns = window.LAMAA_CONFIG.vehicles.map(function (v) {
    var vCopy = pkgDict.vehicles[v.id];
    var active = state.selectedVehicle === v.id;
    return (
      '<button type="button" class="segmented-control__btn" data-select-vehicle="' + v.id + '" aria-pressed="' + active + '">' +
        esc(vCopy.name) +
      '</button>'
    );
  }).join('');

  var colsHtml = window.LAMAA_CONFIG.packages.map(function (pkg) {
    var copy = pkgDict.items[pkg.id];
    var est = calc(state.selectedVehicle, pkg.id, []);
    var isSelected = state.selectedPackage === pkg.id;
    var colClasses = 'package-col' +
      (pkg.featured ? ' package-col--featured' : '') +
      (isSelected ? ' package-col--selected' : '');

    var badgeText = isSelected ? pkgDict.selectedBadge : (pkg.featured ? pkgDict.popularBadge : '');
    var btnClass = pkg.featured
      ? (isSelected ? 'btn btn--light btn--full' : 'btn btn--outline-light btn--full')
      : (isSelected ? 'btn btn--amber btn--full' : 'btn btn--outline btn--full');

    var featuresHtml = copy.features.map(function (feat) {
      return (
        '<li>' +
          '<span class="package-features__check" aria-hidden="true">&#10003;</span>' +
          '<span>' + esc(feat) + '</span>' +
        '</li>'
      );
    }).join('');

    return (
      '<article class="' + colClasses + '">' +
        '<div class="package-col__head">' +
          '<span class="package-col__tier">' + esc(copy.tier) + '</span>' +
          (badgeText ? '<span class="package-col__badge">' + esc(badgeText) + '</span>' : '') +
        '</div>' +
        '<h3 class="package-col__name">' + esc(copy.name) + '</h3>' +
        '<p class="package-col__subtitle">' + esc(copy.subtitle) + '</p>' +
        '<div class="package-col__price-wrap">' +
          '<div>' +
            '<span class="package-col__price ltr-num">' + est.packagePrice.toLocaleString('en-US') + '</span>' +
            '<span class="package-col__currency">' + esc(dict.currency) + '</span>' +
          '</div>' +
          '<div class="package-col__time">' + fmtDur(pkg.durationMins, state.lang) + '</div>' +
        '</div>' +
        '<ul class="package-features">' + featuresHtml + '</ul>' +
        '<button type="button" class="' + btnClass + '" data-select-package="' + pkg.id + '" data-scroll-booking="true">' +
          esc(isSelected ? pkgDict.selectedBtn : pkgDict.selectBtn) +
        '</button>' +
      '</article>'
    );
  }).join('');

  var matrixRows = pkgDict.matrix.map(function (row) {
    function mark(val) {
      return val
        ? '<span style="color:var(--accent-amber);font-weight:700;" aria-label="Included">&#10003;</span>'
        : '<span style="opacity:0.3;" aria-label="Not included">&mdash;</span>';
    }
    return (
      '<tr>' +
        '<td>' + esc(row.label) + '</td>' +
        '<td>' + mark(row.essential) + '</td>' +
        '<td>' + mark(row.premium) + '</td>' +
        '<td>' + mark(row.signature) + '</td>' +
      '</tr>'
    );
  }).join('');

  return (
    '<section id="packages" class="section section--sand">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(pkgDict.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(pkgDict.title) + '</h2>' +
          '</div>' +
          '<p class="section-lead">' + esc(pkgDict.lead) + '</p>' +
        '</div>' +
        '<div class="vehicle-bar">' +
          '<span style="font-size:var(--text-sm);color:var(--ink-secondary);">' + esc(pkgDict.vehiclePrompt) + '</span>' +
          '<div class="segmented-control" role="group" aria-label="' + esc(pkgDict.vehiclePrompt) + '">' +
            vehicleBtns +
          '</div>' +
        '</div>' +
        '<div class="packages-grid">' + colsHtml + '</div>' +
        '<div class="compare-wrap">' +
          '<table class="compare-table">' +
            '<caption class="sr-only">' + esc(pkgDict.compareTitle) + '</caption>' +
            '<thead>' +
              '<tr>' +
                '<th scope="col">' + esc(pkgDict.compareFeatureCol) + '</th>' +
                '<th scope="col">' + esc(pkgDict.items.essential.name) + '</th>' +
                '<th scope="col">' + esc(pkgDict.items.premium.name) + '</th>' +
                '<th scope="col">' + esc(pkgDict.items.signature.name) + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' + matrixRows + '</tbody>' +
          '</table>' +
        '</div>' +
        '<p class="pricing-disclaimer-note">' + esc(pkgDict.priceDisclaimer) + '</p>' +
      '</div>' +
    '</section>'
  );
};
