// Created by ChatGPT | GPT-6.2 | 2026-12-28 | Persistent shared theme
(() => {
    const key = 'sinav-kamplari-theme';
    const root = document.documentElement;
    let theme = 'light';
    try {
        if (localStorage.getItem(key) === 'dark') theme = 'dark';
    } catch (_) {}
    root.dataset.campTheme = theme;
    function mount() {
        const button = document.createElement('button');
        button.id = 'camp-theme-toggle';
        button.type = 'button';
        function render() {
            const dark = root.dataset.campTheme === 'dark';
            button.textContent = dark ? '☀' : '☾';
            button.title = dark ? 'Açık temaya geç' : 'Gece moduna geç';
            button.setAttribute('aria-label', button.title);
            button.setAttribute('aria-pressed', String(dark));
        }
        button.addEventListener('click', () => {
            root.dataset.campTheme = root.dataset.campTheme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(key, root.dataset.campTheme); } catch (_) {}
            render();
        });
        window.addEventListener('storage', event => {
            if (event.key === key) {
                root.dataset.campTheme = event.newValue === 'dark' ? 'dark' : 'light';
                render();
            }
        });
        render();
        document.body.append(button);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
})();
