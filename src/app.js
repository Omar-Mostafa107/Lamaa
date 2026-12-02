/**
 * LAMAA | لَمعة — Main Application Orchestrator
 * Handles RTL/LTR direction sync, rendering, delegated events, slider physics, and scroll reveals.
 */
(function () {
  var store = window.LAMAA_STORE;
  var C = window.LAMAA_COMPONENTS;
  var adapter = window.LAMAA_BOOKING_ADAPTER;
  var revealObserver = null;
  var stickyObserver = null;

  function applyDocumentLanguage(lang) {
    var dict = window.LAMAA_I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.meta.title;
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', dict.meta.description);
    }
  }

  function initObservers() {
    if (revealObserver) revealObserver.disconnect();
    if (stickyObserver) stickyObserver.disconnect();

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var revealEls = document.querySelectorAll('.reveal');

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      revealEls.forEach(function (el) { revealObserver.observe(el); });
    }

    var bookingSection = document.getElementById('booking');
    var stickyBar = document.getElementById('mobile-sticky-cta');
    if (bookingSection && stickyBar && 'IntersectionObserver' in window) {
      stickyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          stickyBar.classList.toggle('is-hidden', entry.isIntersecting);
        });
      }, { threshold: 0.15 });
      stickyObserver.observe(bookingSection);
    }
  }

  function updateBeforeAfterVisual(pos) {
    var clamped = Math.max(5, Math.min(95, Number(pos) || 50));
    var clip = document.getElementById('ba-after-clip');
    var divider = document.getElementById('ba-divider');
    var handle = document.getElementById('ba-handle');
    var range = document.getElementById('ba-range');
    if (clip) clip.style.clipPath = 'inset(0 0 0 ' + clamped + '%)';
    if (divider) divider.style.left = clamped + '%';
    if (handle) handle.style.left = clamped + '%';
    if (range && Number(range.value) !== clamped) range.value = clamped;
    store.getState().sliderPos = clamped;
  }

  function bindBeforeAfterInput() {
    var range = document.getElementById('ba-range');
    if (!range) return;
    range.addEventListener('input', function (e) {
      updateBeforeAfterVisual(e.target.value);
    });
  }

  function renderAll(state) {
    applyDocumentLanguage(state.lang);
    var dict = window.LAMAA_I18N[state.lang];
    var app = document.getElementById('app');
    if (!app) return;

    app.innerHTML =
      '<a href="#main-content" class="skip-link">' + window.LAMAA_UTILS.escapeHtml(dict.skipToContent) + '</a>' +
      C.Navbar(state) +
      '<main id="main-content">' +
        C.Hero(state) +
        C.Services(state) +
        C.Packages(state) +
        C.BeforeAfter(state) +
        C.HowItWorks(state) +
        C.WhyLamaa(state) +
        C.BookingSection(state) +
        C.Testimonials(state) +
        C.Faq(state) +
        C.FinalCta(state) +
      '</main>' +
      C.Footer(state) +
      C.MobileStickyBar(state);

    bindBeforeAfterInput();
    initObservers();
  }

  function renderBookingSummaryOnly(state) {
    var aside = document.getElementById('booking-summary-aside');
    if (aside) {
      aside.innerHTML = C.BookingSummaryHtml(state);
    }
  }

  function renderBookingAndPackages(state) {
    var pkgEl = document.getElementById('packages');
    var bkEl = document.getElementById('booking');
    if (pkgEl) {
      var tmpPkg = document.createElement('div');
      tmpPkg.innerHTML = C.Packages(state);
      pkgEl.replaceWith(tmpPkg.firstElementChild);
    }
    if (bkEl) {
      var tmpBk = document.createElement('div');
      tmpBk.innerHTML = C.BookingSection(state);
      bkEl.replaceWith(tmpBk.firstElementChild);
    }
    initObservers();
  }

  function scrollToElement(id) {
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        store.setState({ copySuccess: true }, { partial: 'booking' });
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      store.setState({ copySuccess: true }, { partial: 'booking' });
    } catch (e) {}
    document.body.removeChild(ta);
  }

  // Delegated click interactions
  document.addEventListener('click', function (e) {
    var langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) {
      var nextLang = langBtn.getAttribute('data-set-lang');
      if (nextLang !== store.getState().lang) {
        store.setState({ lang: nextLang, mobileMenuOpen: false, copySuccess: false });
      }
      return;
    }

    var menuBtn = e.target.closest('[data-toggle-menu]');
    if (menuBtn) {
      var isOpen = !store.getState().mobileMenuOpen;
      store.setState({ mobileMenuOpen: isOpen });
      return;
    }

    var mobileLink = e.target.closest('[data-mobile-nav-link]');
    if (mobileLink) {
      store.setState({ mobileMenuOpen: false });
      return;
    }

    var svcBtn = e.target.closest('[data-book-service]');
    if (svcBtn) {
      var svcId = svcBtn.getAttribute('data-book-service');
      var svcObj = window.LAMAA_CONFIG.services.find(function (s) { return s.id === svcId; });
      if (svcObj) {
        var nextAddons = store.getState().selectedAddons.slice();
        if (svcObj.mappedAddon && nextAddons.indexOf(svcObj.mappedAddon) === -1) {
          nextAddons.push(svcObj.mappedAddon);
        }
        store.setState({
          selectedPackage: svcObj.mappedPackage,
          selectedAddons: nextAddons,
          bookingStatus: 'form'
        }, { partial: 'booking' });
        scrollToElement('booking');
      }
      return;
    }

    var vehBtn = e.target.closest('[data-select-vehicle]');
    if (vehBtn) {
      store.setState({ selectedVehicle: vehBtn.getAttribute('data-select-vehicle') }, { partial: 'booking' });
      return;
    }

    var pkgBtn = e.target.closest('[data-select-package]');
    if (pkgBtn) {
      var pkgId = pkgBtn.getAttribute('data-select-package');
      var shouldScroll = pkgBtn.getAttribute('data-scroll-booking') === 'true';
      store.setState({ selectedPackage: pkgId, bookingStatus: 'form' }, { partial: 'booking' });
      if (shouldScroll) {
        scrollToElement('booking');
      }
      return;
    }

    var faqBtn = e.target.closest('[data-faq-toggle]');
    if (faqBtn) {
      var idx = Number(faqBtn.getAttribute('data-faq-toggle'));
      var curr = store.getState().activeFaqIndex;
      store.setState({ activeFaqIndex: curr === idx ? -1 : idx });
      return;
    }

    var copyBtn = e.target.closest('[data-copy-summary]');
    if (copyBtn) {
      var st = store.getState();
      var txt = adapter.buildBookingSummaryText(st, st.lastBookingRef || 'LM-2026-0000');
      copyToClipboard(txt);
      return;
    }

    var editBtn = e.target.closest('[data-booking-edit]');
    if (editBtn) {
      store.setState({ bookingStatus: 'form', copySuccess: false }, { partial: 'booking' });
      return;
    }

    var resetBtn = e.target.closest('[data-booking-reset]');
    if (resetBtn) {
      store.setState({
        bookingStatus: 'form',
        lastBookingRef: null,
        copySuccess: false,
        formErrors: {},
        selectedAddons: [],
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
      }, { partial: 'booking' });
      return;
    }
  });

  // Delegated form input & checkbox interactions
  document.addEventListener('change', function (e) {
    var addonInput = e.target.closest('[data-toggle-addon]');
    if (addonInput) {
      store.toggleAddon(addonInput.getAttribute('data-toggle-addon'));
      return;
    }

    if (e.target.form && e.target.form.id === 'lamaa-booking-form' && e.target.name) {
      store.setFormField(e.target.name, e.target.value);
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.form && e.target.form.id === 'lamaa-booking-form' && e.target.name) {
      store.setFormField(e.target.name, e.target.value);
    }
  });

  // Booking submission with full validation
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'lamaa-booking-form') return;
    e.preventDefault();

    var st = store.getState();
    var result = adapter.validateForm(st.form, st.lang);

    if (!result.valid) {
      store.setState({ formErrors: result.errors }, { partial: 'booking' });
      var firstErrorInput = document.querySelector('#lamaa-booking-form .has-error input, #lamaa-booking-form .has-error select');
      if (firstErrorInput) {
        firstErrorInput.focus();
      }
      return;
    }

    var refId = adapter.generateReferenceId();
    store.setState({
      formErrors: {},
      bookingStatus: 'prepared',
      lastBookingRef: refId,
      copySuccess: false
    }, { partial: 'booking' });

    var conf = document.getElementById('booking-confirmation');
    if (conf) {
      conf.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Close mobile drawer on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && store.getState().mobileMenuOpen) {
      store.setState({ mobileMenuOpen: false });
    }
  });

  // Store subscription
  store.subscribe(function (state, options) {
    if (options && options.partial === 'booking-summary') {
      renderBookingSummaryOnly(state);
    } else if (options && options.partial === 'booking') {
      renderBookingAndPackages(state);
    } else {
      renderAll(state);
    }
  });

  // Initial mount
  document.addEventListener('DOMContentLoaded', function () {
    renderAll(store.getState());
  });
})();
