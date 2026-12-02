/**
 * LAMAA | لَمعة — Formatting & Sanitization Utilities
 */
window.LAMAA_UTILS = (function () {
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatEgp(amount, lang) {
    var num = Math.round(Number(amount) || 0);
    var formatted = num.toLocaleString('en-US');
    var dict = window.LAMAA_I18N[lang];
    return '<span class="ltr-num">' + formatted + '</span> ' + escapeHtml(dict.currency);
  }

  function formatEgpPlain(amount, lang) {
    var num = Math.round(Number(amount) || 0);
    var formatted = num.toLocaleString('en-US');
    var dict = window.LAMAA_I18N[lang];
    return formatted + ' ' + dict.currency;
  }

  function formatDuration(mins, lang) {
    var m = Number(mins) || 0;
    var dict = window.LAMAA_I18N[lang];
    if (m < 120) {
      return '<span class="ltr-num">' + m + '</span> ' + escapeHtml(dict.durationUnit);
    }
    var hrs = (m / 60).toFixed(m % 60 === 0 ? 0 : 1);
    return '<span class="ltr-num">' + hrs + '</span> ' + escapeHtml(dict.hoursApprox);
  }

  function getTodayIso() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  return {
    escapeHtml: escapeHtml,
    formatEgp: formatEgp,
    formatEgpPlain: formatEgpPlain,
    formatDuration: formatDuration,
    getTodayIso: getTodayIso
  };
})();
