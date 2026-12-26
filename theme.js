(function () {
    var key = 'idmcTema';
    var root = document.documentElement;
    var button;

    function updateButton() {
        if (!button) return;
        var dark = root.getAttribute('data-theme') === 'dark';
        var label = dark ? 'Activar modo claro' : 'Activar modo oscuro';
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
        button.setAttribute('aria-pressed', String(dark));
        button.innerHTML = dark
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>';
    }

    function applyTheme(value) {
        root.setAttribute('data-theme', value === 'dark' ? 'dark' : 'light');
        updateButton();
    }

    try {
        applyTheme(localStorage.getItem(key));
    } catch (error) {
        console.warn('No se pudo leer la preferencia de apariencia:', error);
        applyTheme('light');
    }

    function addButton() {
        var input = document.getElementById('topbarCourseInput');
        var search = input && input.closest('.course-search-wrap');
        var target = search || document.getElementById('landingThemeControl') || document.getElementById('authThemeControl');
        if (!target || document.getElementById('themeToggle')) return;

        button = document.createElement('button');
        button.type = 'button';
        button.id = 'themeToggle';
        button.className = 'theme-toggle';
        button.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try {
                localStorage.setItem(key, next);
            } catch (error) {
                console.warn('No se pudo guardar la preferencia de apariencia:', error);
            }
        });
        target.appendChild(button);
        updateButton();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addButton);
    } else {
        addButton();
    }

    window.addEventListener('storage', function (event) {
        if (event.key === key || event.key === null) {
            try {
                applyTheme(localStorage.getItem(key));
            } catch (error) {
                console.warn('No se pudo sincronizar la preferencia de apariencia:', error);
            }
        }
    });
}());
