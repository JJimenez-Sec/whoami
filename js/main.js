document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');

    if (toggle && menu) {
        const setOpen = (open) => {
            menu.classList.toggle('hidden', !open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        };

        toggle.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
        menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    // Sin API del portapapeles (http o navegador antiguo) el botón se queda oculto.
    const copy = document.getElementById('copy-email');
    if (copy && navigator.clipboard) {
        const label = copy.querySelector('span');
        let timer;
        copy.hidden = false;
        copy.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(copy.dataset.copy);
                label.textContent = 'Copiado';
            } catch {
                label.textContent = 'No se pudo copiar';
            }
            clearTimeout(timer);
            timer = setTimeout(() => { label.textContent = 'Copiar'; }, 2000);
        });
    }
});
