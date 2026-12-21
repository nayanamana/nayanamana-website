/**
 * Shared site functionality:
 * - Dark mode toggle with localStorage persistence
 * - Mobile navigation drawer
 * - Active link highlighting
 * - Scroll-to-top button
 * - Copy-to-clipboard helper with toast feedback
 */

// Apply saved theme immediately to avoid flash of unstyled theme
(function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.classList.add('dark');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // Update copyright year dynamically
  const yearEls = document.querySelectorAll('[data-current-year]');
  const currentYear = new Date().getFullYear();
  yearEls.forEach(el => {
    el.textContent = currentYear;
  });

  // Dark mode toggle buttons (desktop + mobile)
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');
  const syncThemeIcons = () => {
    const isDark = document.documentElement.classList.contains('dark');
    themeButtons.forEach(btn => {
      const sun = btn.querySelector('[data-icon-sun]');
      const moon = btn.querySelector('[data-icon-moon]');
      if (sun && moon) {
        sun.classList.toggle('hidden', !isDark);
        moon.classList.toggle('hidden', isDark);
      }
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  };
  syncThemeIcons();

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      syncThemeIcons();
    });
  });

  // Mobile drawer navigation
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const drawerPanel = document.getElementById('mobile-drawer-panel');
  const drawerOverlay = document.getElementById('mobile-drawer-overlay');

  const openDrawer = () => {
    if (!drawer || !drawerPanel) return;
    drawer.classList.remove('hidden');
    requestAnimationFrame(() => {
      drawerPanel.classList.remove('translate-x-full');
    });
    document.body.classList.add('overflow-hidden');
    openBtn?.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    if (!drawer || !drawerPanel) return;
    drawerPanel.classList.add('translate-x-full');
    setTimeout(() => {
      drawer.classList.add('hidden');
    }, 250);
    document.body.classList.remove('overflow-hidden');
    openBtn?.setAttribute('aria-expanded', 'false');
  };

  openBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.classList.contains('hidden')) {
      closeDrawer();
    }
  });

  // Scroll-to-top button
  const scrollBtn = document.getElementById('scroll-top-btn');
  if (scrollBtn) {
    const toggleScrollBtn = () => {
      if (window.scrollY > 360) {
        scrollBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      } else {
        scrollBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      }
    };
    window.addEventListener('scroll', toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Copy buttons (e.g., email address)
  document.querySelectorAll('[data-copy-text]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-text');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        window.showToast(`Copied: ${value}`);
      } catch {
        window.showToast('Unable to copy to clipboard.');
      }
    });
  });
});

/**
 * Global toast notification utility
 */
window.showToast = function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium shadow-lg opacity-0 translate-y-2 pointer-events-none';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-2');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
  }, 2600);
};