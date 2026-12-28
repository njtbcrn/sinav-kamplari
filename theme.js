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

// Updated by ChatGPT | GPT-6.2 | 2026-12-28 | Require a visitor name on direct camp links.
(() => {
    const script = document.currentScript;
    const home = new URL('./', script.src);
    const current = new URL(location.href);
    if (current.pathname === home.pathname ||
        current.pathname === home.pathname + 'index.html') return;

    const key = 'sinav-kamplari-name';
    const logUrl = 'https://script.google.com/macros/s/AKfycbwwQCTZXB7EXUUMlKpj5GtB-G5vNbm1DSc36dmItnbHpP3-2ilaRZLY_WPl303qoho/exec';
    function logEntry(name) {
        fetch(logUrl, {
            method: 'POST',
            mode: 'no-cors',
            body: new URLSearchParams({ name }),
            keepalive: true
        }).catch(error => console.warn('Giriş kaydı gönderilemedi.', error));
    }

    let savedName = '';
    try { savedName = (localStorage.getItem(key) || '').trim(); } catch (_) {}
    if (savedName) {
        logEntry(savedName);
        return;
    }

    const conceal = document.createElement('style');
    conceal.textContent = 'body > :not(#camp-name-gate) { display: none !important; }';
    document.head.append(conceal);

    function mountGate() {
        const gate = document.createElement('section');
        gate.id = 'camp-name-gate';
        gate.style.cssText = 'box-sizing:border-box;max-width:460px;margin:60px auto;padding:24px;border:1px solid var(--bd,#ccd8ce);border-radius:12px;background:var(--card,#fff);color:var(--tx,#202923);font:17px/1.5 system-ui';
        gate.innerHTML = '<h1>Hoş geldin</h1><form><label for="camp-visitor-name">Adın</label><input id="camp-visitor-name" type="text" placeholder="Adını yaz" autocomplete="given-name" maxlength="60" required style="display:block;width:100%;box-sizing:border-box;margin:12px 0;padding:12px;font:inherit"><button type="submit" style="width:100%;padding:12px;background:#24583c;color:white;border-radius:8px;font:inherit;cursor:pointer">Devam et</button><p><small>Girdiğin isim ve giriş zamanın site yöneticisinin ziyaretçi listesine kaydedilir.</small></p></form>';
        document.body.append(gate);
        const input = gate.querySelector('input');
        gate.querySelector('form').addEventListener('submit', event => {
            event.preventDefault();
            const name = input.value.trim();
            if (!name) {
                input.focus();
                return;
            }
            try { localStorage.setItem(key, name); } catch (_) {}
            logEntry(name);
            gate.remove();
            conceal.remove();
        });
        input.focus();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountGate);
    } else {
        mountGate();
    }
})();
