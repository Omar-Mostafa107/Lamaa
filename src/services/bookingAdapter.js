/**
 * LAMAA | لَمعة — Booking Domain Logic & Backend-Ready Adapter
 * Keeps pricing, validation, and WhatsApp handoff cleanly separated from UI components.
 */
window.LAMAA_BOOKING_ADAPTER = (function () {
  function calculateEstimate(vehicleId, packageId, addonIds) {
    var cfg = window.LAMAA_CONFIG;
    var vehicle = cfg.vehicles.find(function (v) { return v.id === vehicleId; }) || cfg.vehicles[0];
    var pkg = cfg.packages.find(function (p) { return p.id === packageId; }) || cfg.packages[1];

    var packagePrice = Math.round((pkg.basePrice * vehicle.multiplier) / 10) * 10;
    var addonsTotal = 0;
    var addonsDuration = 0;

    (addonIds || []).forEach(function (id) {
      var addon = cfg.addons.find(function (a) { return a.id === id; });
      if (addon) {
        addonsTotal += addon.price;
        addonsDuration += addon.durationMins;
      }
    });

    return {
      packagePrice: packagePrice,
      addonsTotal: addonsTotal,
      totalPrice: packagePrice + addonsTotal,
      totalDurationMins: pkg.durationMins + addonsDuration
    };
  }

  function normalizePhone(raw) {
    return String(raw || '').replace(/[\s\-().]/g, '');
  }

  function isValidEgyptPhone(raw) {
    var clean = normalizePhone(raw);
    return /^(?:\+?20|0020)?0?1[0125]\d{8}$/.test(clean);
  }

  function validateForm(form, lang) {
    var dict = window.LAMAA_I18N[lang].booking.validation;
    var errors = {};
    var today = window.LAMAA_UTILS.getTodayIso();

    if (!form.date) {
      errors.date = dict.dateRequired;
    } else if (form.date < today) {
      errors.date = dict.datePast;
    }

    if (!form.time) {
      errors.time = dict.timeRequired;
    }

    if (!form.area) {
      errors.area = dict.areaRequired;
    }

    if (!form.address || form.address.trim().length < 5) {
      errors.address = dict.addressRequired;
    }

    if (!form.name || form.name.trim().length < 2) {
      errors.name = dict.nameRequired;
    }

    if (!isValidEgyptPhone(form.phone)) {
      errors.phone = dict.phoneRequired;
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  function generateReferenceId() {
    var rand = Math.floor(1000 + Math.random() * 9000);
    var year = new Date().getFullYear();
    return 'LM-' + year + '-' + rand;
  }

  function buildBookingSummaryText(state, refId) {
    var lang = state.lang;
    var cfg = window.LAMAA_CONFIG;
    var dict = window.LAMAA_I18N[lang];
    var tpl = dict.booking.whatsappTemplate;
    var est = calculateEstimate(state.selectedVehicle, state.selectedPackage, state.selectedAddons);

    var vehicleName = dict.packages.vehicles[state.selectedVehicle].name;
    var pkgName = dict.packages.items[state.selectedPackage].name;
    var addonNames = state.selectedAddons.map(function (id) {
      return dict.booking.addons[id];
    }).filter(Boolean);

    var areaObj = cfg.areas.find(function (a) { return a.id === state.form.area; });
    var areaLabel = areaObj ? areaObj[lang] : state.form.area;

    var slotObj = cfg.timeSlots.find(function (s) { return s.id === state.form.time; });
    var slotLabel = slotObj ? (lang === 'ar' ? slotObj.labelAr : slotObj.labelEn) : state.form.time;

    var lines = [
      tpl.greeting,
      '',
      tpl.ref + ': ' + refId,
      tpl.name + ': ' + state.form.name.trim(),
      tpl.phone + ': ' + normalizePhone(state.form.phone),
      tpl.vehicle + ': ' + vehicleName
    ];

    if (state.form.carModel && state.form.carModel.trim()) {
      lines.push(tpl.carModel + ': ' + state.form.carModel.trim());
    }

    lines.push(tpl.pkg + ': ' + pkgName);
    lines.push(tpl.addons + ': ' + (addonNames.length ? addonNames.join('، ') : dict.booking.summary.noAddons));
    lines.push(tpl.date + ': ' + state.form.date);
    lines.push(tpl.time + ': ' + slotLabel);
    lines.push(tpl.area + ': ' + areaLabel);
    lines.push(tpl.address + ': ' + state.form.address.trim());

    if (state.form.notes && state.form.notes.trim()) {
      lines.push(tpl.notes + ': ' + state.form.notes.trim());
    }

    lines.push(tpl.estimate + ': ' + window.LAMAA_UTILS.formatEgpPlain(est.totalPrice, lang));
    lines.push('');
    lines.push(tpl.footer);

    return lines.join('\n');
  }

  function buildWhatsAppUrl(summaryText) {
    var phone = window.LAMAA_CONFIG.contact.whatsappNumber.replace(/[^\d]/g, '');
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(summaryText);
  }

  return {
    calculateEstimate: calculateEstimate,
    normalizePhone: normalizePhone,
    isValidEgyptPhone: isValidEgyptPhone,
    validateForm: validateForm,
    generateReferenceId: generateReferenceId,
    buildBookingSummaryText: buildBookingSummaryText,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
})();
