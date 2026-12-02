/**
 * LAMAA | لَمعة — Interactive Booking Request & Live Summary Component
 */
window.LAMAA_COMPONENTS = window.LAMAA_COMPONENTS || {};

window.LAMAA_COMPONENTS.BookingSummaryHtml = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var sumDict = dict.booking.summary;
  var cfg = window.LAMAA_CONFIG;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var fmtEgp = window.LAMAA_UTILS.formatEgp;
  var fmtDur = window.LAMAA_UTILS.formatDuration;
  var est = window.LAMAA_BOOKING_ADAPTER.calculateEstimate(
    state.selectedVehicle,
    state.selectedPackage,
    state.selectedAddons
  );

  var vehicleName = dict.packages.vehicles[state.selectedVehicle].name;
  var pkgName = dict.packages.items[state.selectedPackage].name;
  var addonNames = state.selectedAddons.map(function (id) {
    return dict.booking.addons[id];
  }).filter(Boolean);

  var areaObj = cfg.areas.find(function (a) { return a.id === state.form.area; });
  var areaLabel = areaObj ? areaObj[state.lang] : sumDict.notSelected;

  var slotObj = cfg.timeSlots.find(function (s) { return s.id === state.form.time; });
  var slotLabel = slotObj ? (state.lang === 'ar' ? slotObj.labelAr : slotObj.labelEn) : '';
  var dateTimeDisplay = state.form.date
    ? '<span class="ltr-num">' + esc(state.form.date) + '</span>' + (slotLabel ? ' &bull; ' + esc(slotLabel) : '')
    : esc(sumDict.notSelected);

  return (
    '<h3 class="booking-summary__title">' + esc(sumDict.title) + '</h3>' +
    '<div class="summary-rows">' +
      '<div class="summary-row">' +
        '<span class="summary-row__label">' + esc(sumDict.vehicle) + '</span>' +
        '<span class="summary-row__val">' + esc(vehicleName) + '</span>' +
      '</div>' +
      '<div class="summary-row">' +
        '<span class="summary-row__label">' + esc(sumDict.package) + '</span>' +
        '<span class="summary-row__val">' + esc(pkgName) + ' (' + fmtEgp(est.packagePrice, state.lang) + ')</span>' +
      '</div>' +
      '<div class="summary-row">' +
        '<span class="summary-row__label">' + esc(sumDict.addons) + '</span>' +
        '<span class="summary-row__val">' +
          (addonNames.length
            ? esc(addonNames.join(state.lang === 'ar' ? '، ' : ', ')) + ' (+' + fmtEgp(est.addonsTotal, state.lang) + ')'
            : esc(sumDict.noAddons)) +
        '</span>' +
      '</div>' +
      '<div class="summary-row">' +
        '<span class="summary-row__label">' + esc(sumDict.dateTime) + '</span>' +
        '<span class="summary-row__val">' + dateTimeDisplay + '</span>' +
      '</div>' +
      '<div class="summary-row">' +
        '<span class="summary-row__label">' + esc(sumDict.location) + '</span>' +
        '<span class="summary-row__val">' + esc(areaLabel) + '</span>' +
      '</div>' +
      '<div class="summary-row">' +
        '<span class="summary-row__label">' + esc(sumDict.duration) + '</span>' +
        '<span class="summary-row__val">' + fmtDur(est.totalDurationMins, state.lang) + '</span>' +
      '</div>' +
    '</div>' +
    '<div class="summary-total">' +
      '<span class="summary-total__label">' + esc(sumDict.totalLabel) + '</span>' +
      '<span class="summary-total__amount">' + fmtEgp(est.totalPrice, state.lang) + '</span>' +
    '</div>' +
    '<p class="summary-note">' + esc(sumDict.disclaimer) + '</p>'
  );
};

window.LAMAA_COMPONENTS.BookingSection = function (state) {
  var dict = window.LAMAA_I18N[state.lang];
  var bk = dict.booking;
  var cfg = window.LAMAA_CONFIG;
  var esc = window.LAMAA_UTILS.escapeHtml;
  var fmtEgp = window.LAMAA_UTILS.formatEgp;
  var todayIso = window.LAMAA_UTILS.getTodayIso();
  var adapter = window.LAMAA_BOOKING_ADAPTER;

  var leftColumnHtml = '';

  if (state.bookingStatus === 'prepared') {
    var refId = state.lastBookingRef || adapter.generateReferenceId();
    var summaryText = adapter.buildBookingSummaryText(state, refId);
    var waUrl = adapter.buildWhatsAppUrl(summaryText);

    leftColumnHtml = (
      '<div class="confirmation-card" id="booking-confirmation" role="status" aria-live="polite">' +
        '<span class="confirmation-card__badge">' + esc(bk.confirmation.badge) + '</span>' +
        '<h3 class="confirmation-card__title">' + esc(bk.confirmation.title) + '</h3>' +
        '<p style="margin:0;font-size:var(--text-sm);color:var(--ink-secondary);">' +
          esc(bk.confirmation.refLabel) + ' <strong class="ltr-num">' + esc(refId) + '</strong>' +
        '</p>' +
        '<div class="confirmation-card__notice">' + esc(bk.confirmation.notice) + '</div>' +
        '<pre style="white-space:pre-wrap;font-family:var(--font-body);font-size:var(--text-sm);background:var(--surface-ivory);border:1px solid var(--border-subtle);padding:1.15rem;margin:0;line-height:1.7;">' +
          esc(summaryText) +
        '</pre>' +
        '<div class="confirmation-actions">' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary">' +
            esc(bk.confirmation.whatsappBtn) +
          '</a>' +
          '<button type="button" class="btn btn--outline" data-copy-summary="true">' +
            esc(bk.confirmation.copyBtn) +
          '</button>' +
          '<button type="button" class="btn btn--outline" data-booking-edit="true">' +
            esc(bk.confirmation.editBtn) +
          '</button>' +
          '<button type="button" class="btn btn--outline" data-booking-reset="true">' +
            esc(bk.confirmation.newBtn) +
          '</button>' +
          (state.copySuccess ? '<span class="copy-toast">' + esc(bk.confirmation.copied) + '</span>' : '') +
        '</div>' +
      '</div>'
    );
  } else {
    var hasErrors = Object.keys(state.formErrors).length > 0;

    var vehicleTiles = cfg.vehicles.map(function (v) {
      var vCopy = dict.packages.vehicles[v.id];
      var pressed = state.selectedVehicle === v.id;
      return (
        '<button type="button" class="choice-tile" data-select-vehicle="' + v.id + '" aria-pressed="' + pressed + '">' +
          '<span class="choice-tile__label">' + esc(vCopy.name) + '</span>' +
          '<span class="choice-tile__meta">' + esc(vCopy.note) + '</span>' +
        '</button>'
      );
    }).join('');

    var packageTiles = cfg.packages.map(function (p) {
      var pCopy = dict.packages.items[p.id];
      var est = adapter.calculateEstimate(state.selectedVehicle, p.id, []);
      var pressed = state.selectedPackage === p.id;
      return (
        '<button type="button" class="choice-tile" data-select-package="' + p.id + '" aria-pressed="' + pressed + '">' +
          '<span class="choice-tile__label">' + esc(pCopy.name) + '</span>' +
          '<span class="choice-tile__meta">' + fmtEgp(est.packagePrice, state.lang) + '</span>' +
        '</button>'
      );
    }).join('');

    var addonsHtml = cfg.addons.map(function (addon) {
      var checked = state.selectedAddons.indexOf(addon.id) !== -1;
      return (
        '<label class="addon-row' + (checked ? ' is-checked' : '') + '">' +
          '<span class="addon-row__left">' +
            '<input type="checkbox" data-toggle-addon="' + addon.id + '" ' + (checked ? 'checked' : '') + ' />' +
            '<span class="addon-row__name">' + esc(bk.addons[addon.id]) + '</span>' +
          '</span>' +
          '<span class="addon-row__price">+' + fmtEgp(addon.price, state.lang) + '</span>' +
        '</label>'
      );
    }).join('');

    var timeOptions = cfg.timeSlots.map(function (s) {
      var label = state.lang === 'ar' ? s.labelAr : s.labelEn;
      var selected = state.form.time === s.id ? ' selected' : '';
      return '<option value="' + esc(s.id) + '"' + selected + '>' + esc(label) + '</option>';
    }).join('');

    var areaOptions = cfg.areas.map(function (a) {
      var selected = state.form.area === a.id ? ' selected' : '';
      return '<option value="' + esc(a.id) + '"' + selected + '>' + esc(a[state.lang]) + '</option>';
    }).join('');

    function errCls(field) {
      return state.formErrors[field] ? ' has-error' : '';
    }
    function errMsg(field) {
      return state.formErrors[field]
        ? '<span class="field__error" role="alert">' + esc(state.formErrors[field]) + '</span>'
        : '<span class="field__error" aria-hidden="true"></span>';
    }

    leftColumnHtml = (
      '<form id="lamaa-booking-form" class="booking-form-wrap" novalidate>' +
        (hasErrors ? '<div class="form-error-banner" role="alert">' + esc(bk.validation.banner) + '</div>' : '') +

        '<div class="form-step">' +
          '<div class="form-step__head">' +
            '<span class="form-step__num ltr-num">01</span>' +
            '<h3 class="form-step__title">' + esc(bk.step1) + '</h3>' +
          '</div>' +
          '<div class="field" style="margin-block-end:1.15rem;">' +
            '<label>' + esc(bk.vehicleLabel) + '</label>' +
            '<div class="choice-grid choice-grid--3">' + vehicleTiles + '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label>' + esc(bk.packageLabel) + '</label>' +
            '<div class="choice-grid choice-grid--3">' + packageTiles + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="form-step">' +
          '<div class="form-step__head">' +
            '<span class="form-step__num ltr-num">02</span>' +
            '<h3 class="form-step__title">' + esc(bk.step2) + '</h3>' +
          '</div>' +
          '<p style="margin:0 0 1rem 0;font-size:var(--text-sm);color:var(--ink-secondary);">' + esc(bk.addonsHint) + '</p>' +
          '<div class="addon-list">' + addonsHtml + '</div>' +
        '</div>' +

        '<div class="form-step">' +
          '<div class="form-step__head">' +
            '<span class="form-step__num ltr-num">03</span>' +
            '<h3 class="form-step__title">' + esc(bk.step3) + '</h3>' +
          '</div>' +
          '<div class="field-grid field-grid--2">' +
            '<div class="field' + errCls('date') + '">' +
              '<label for="bk-date">' + esc(bk.fields.date) + '<span class="field__req">*</span></label>' +
              '<input type="date" id="bk-date" name="date" min="' + todayIso + '" value="' + esc(state.form.date) + '" required dir="ltr" />' +
              errMsg('date') +
            '</div>' +
            '<div class="field' + errCls('time') + '">' +
              '<label for="bk-time">' + esc(bk.fields.time) + '<span class="field__req">*</span></label>' +
              '<select id="bk-time" name="time" required>' + timeOptions + '</select>' +
              errMsg('time') +
            '</div>' +
            '<div class="field' + errCls('area') + '">' +
              '<label for="bk-area">' + esc(bk.fields.area) + '<span class="field__req">*</span></label>' +
              '<select id="bk-area" name="area" required>' + areaOptions + '</select>' +
              errMsg('area') +
            '</div>' +
            '<div class="field">' +
              '<label for="bk-car-model">' + esc(bk.fields.carModel) + '</label>' +
              '<input type="text" id="bk-car-model" name="carModel" value="' + esc(state.form.carModel) + '" placeholder="' + esc(bk.fields.carModelPlaceholder) + '" maxlength="80" />' +
              '<span class="field__error" aria-hidden="true"></span>' +
            '</div>' +
          '</div>' +
          '<div class="field' + errCls('address') + '" style="margin-block-start:0.5rem;">' +
            '<label for="bk-address">' + esc(bk.fields.address) + '<span class="field__req">*</span></label>' +
            '<input type="text" id="bk-address" name="address" value="' + esc(state.form.address) + '" placeholder="' + esc(bk.fields.addressPlaceholder) + '" maxlength="180" required />' +
            errMsg('address') +
          '</div>' +
        '</div>' +

        '<div class="form-step">' +
          '<div class="form-step__head">' +
            '<span class="form-step__num ltr-num">04</span>' +
            '<h3 class="form-step__title">' + esc(bk.step4) + '</h3>' +
          '</div>' +
          '<div class="field-grid field-grid--2">' +
            '<div class="field' + errCls('name') + '">' +
              '<label for="bk-name">' + esc(bk.fields.name) + '<span class="field__req">*</span></label>' +
              '<input type="text" id="bk-name" name="name" autocomplete="name" value="' + esc(state.form.name) + '" placeholder="' + esc(bk.fields.namePlaceholder) + '" maxlength="80" required />' +
              errMsg('name') +
            '</div>' +
            '<div class="field' + errCls('phone') + '">' +
              '<label for="bk-phone">' + esc(bk.fields.phone) + '<span class="field__req">*</span></label>' +
              '<input type="tel" id="bk-phone" name="phone" autocomplete="tel" dir="ltr" value="' + esc(state.form.phone) + '" placeholder="' + esc(bk.fields.phonePlaceholder) + '" maxlength="20" required />' +
              errMsg('phone') +
            '</div>' +
          '</div>' +
          '<div class="field" style="margin-block-start:0.5rem;">' +
            '<label for="bk-notes">' + esc(bk.fields.notes) + '</label>' +
            '<textarea id="bk-notes" name="notes" placeholder="' + esc(bk.fields.notesPlaceholder) + '" maxlength="300">' + esc(state.form.notes) + '</textarea>' +
          '</div>' +
        '</div>' +

        '<button type="submit" class="btn btn--primary btn--full">' + esc(bk.submitBtn) + '</button>' +
      '</form>'
    );
  }

  return (
    '<section id="booking" class="section section--sand">' +
      '<div class="container">' +
        '<div class="section-header section-header--split reveal">' +
          '<div>' +
            '<div class="eyebrow">' + esc(bk.eyebrow) + '</div>' +
            '<h2 class="display-title">' + esc(bk.title) + '</h2>' +
          '</div>' +
          '<p class="section-lead">' + esc(bk.lead) + '</p>' +
        '</div>' +
        '<div class="booking-grid">' +
          '<div>' + leftColumnHtml + '</div>' +
          '<aside id="booking-summary-aside" class="booking-summary" aria-live="polite">' +
            window.LAMAA_COMPONENTS.BookingSummaryHtml(state) +
          '</aside>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
};
