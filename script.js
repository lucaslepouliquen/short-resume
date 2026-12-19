(function () {
    'use strict';

    var STORAGE_KEY = 'cv-lang';
    var root = document.documentElement;
    var toggleBtn = document.getElementById('lang-toggle');
    var flagIcon = toggleBtn ? toggleBtn.querySelector('.flag-icon') : null;
    var langText = toggleBtn ? toggleBtn.querySelector('.lang-text') : null;

    // Flag shown is the flag of the language the button will switch TO.
    var FLAGS = { fr: '🇬🇧', en: '🇫🇷' };
    var LABELS = { fr: 'EN', en: 'FR' };

    function getStoredLanguage() {
        try {
            var stored = window.localStorage.getItem(STORAGE_KEY);
            return stored === 'en' ? 'en' : 'fr';
        } catch (e) {
            // localStorage can be unavailable (private browsing, restricted contexts, etc.)
            return 'fr';
        }
    }

    function storeLanguage(lang) {
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            // Ignore storage errors, language just won't persist across reloads.
        }
    }

    function translateElements(lang) {
        var elements = document.querySelectorAll('[data-fr][data-en]');
        elements.forEach(function (el) {
            var text = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
            if (text !== null) {
                el.textContent = text;
            }
        });
    }

    function updateShinkaTechDuration(lang) {
        var el = document.getElementById('experis-duration');
        if (!el) {
            return;
        }

        var startYear = parseInt(el.getAttribute('data-start-year'), 10);
        var startMonth = parseInt(el.getAttribute('data-start-month') || '3', 10); // March by default
        if (!startYear) {
            return;
        }

        var start = new Date(startYear, startMonth - 1, 1);
        var now = new Date();
        var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
        if (months < 0) {
            months = 0;
        }

        var years = Math.floor(months / 12);
        var remMonths = months % 12;

        var durationFr = years > 0
            ? years + ' an' + (years > 1 ? 's' : '') + (remMonths > 0 ? ' et ' + remMonths + ' mois' : '')
            : remMonths + ' mois';
        var durationEn = years > 0
            ? years + ' year' + (years > 1 ? 's' : '') + (remMonths > 0 ? ' and ' + remMonths + ' month' + (remMonths > 1 ? 's' : '') : '')
            : remMonths + ' month' + (remMonths > 1 ? 's' : '');

        var baseFr = el.getAttribute('data-fr');
        var baseEn = el.getAttribute('data-en');

        el.textContent = lang === 'en'
            ? baseEn + ' (' + durationEn + ')'
            : baseFr + ' (' + durationFr + ')';
    }

    function applyLanguage(lang) {
        translateElements(lang);
        // Re-applied after the generic translation pass so the computed duration isn't overwritten.
        updateShinkaTechDuration(lang);

        root.lang = lang;
        if (flagIcon) {
            flagIcon.textContent = FLAGS[lang];
        }
        if (langText) {
            langText.textContent = LABELS[lang];
        }
        if (toggleBtn) {
            toggleBtn.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
        }

        storeLanguage(lang);
    }

    document.addEventListener('DOMContentLoaded', function () {
        applyLanguage(getStoredLanguage());

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                var next = root.lang === 'en' ? 'fr' : 'en';
                applyLanguage(next);
            });
        }
    });
})();
