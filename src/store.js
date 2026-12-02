/**
 * LAMAA | لَمعة — Centralized Reactive State Store
 * Default language: Arabic (RTL) per product specification.
 */
window.LAMAA_STORE = (function () {
  var savedLang = 'ar';
  try {
    var stored = localStorage.getItem('lamaa_lang');
    if (stored === 'ar' || stored === 'en') {
      savedLang = stored;
    }
  } catch (e) {
    // Fallback gracefully in restricted environments
  }

  var state = {
    lang: savedLang,
    mobileMenuOpen: false,
    selectedVehicle: 'sedan',
    selectedPackage: 'premium',
    selectedAddons: [],
    sliderPos: 50,
    activeFaqIndex: 0,
    bookingStatus: 'form', // 'form' | 'prepared'
    lastBookingRef: null,
    copySuccess: false,
    formErrors: {},
    form: {
      date: '',
      time: '11:30',
      area: 'new_cairo',
      address: '',
      name: '',
      phone: '',
      carModel: '',
      notes: ''
    }
  };

  var listeners = [];

  function getState() {
    return state;
  }

  function setState(patch, options) {
    Object.keys(patch).forEach(function (key) {
      state[key] = patch[key];
    });
    if (patch.lang) {
      try {
        localStorage.setItem('lamaa_lang', patch.lang);
      } catch (e) {}
    }
    notify(options || {});
  }

  function setFormField(field, value) {
    state.form[field] = value;
    if (state.formErrors[field]) {
      delete state.formErrors[field];
    }
    notify({ partial: 'booking-summary' });
  }

  function toggleAddon(addonId) {
    var idx = state.selectedAddons.indexOf(addonId);
    if (idx === -1) {
      state.selectedAddons = state.selectedAddons.concat([addonId]);
    } else {
      state.selectedAddons = state.selectedAddons.filter(function (id) { return id !== addonId; });
    }
    notify({ partial: 'booking' });
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  function notify(options) {
    listeners.forEach(function (fn) {
      fn(state, options);
    });
  }

  return {
    getState: getState,
    setState: setState,
    setFormField: setFormField,
    toggleAddon: toggleAddon,
    subscribe: subscribe
  };
})();
