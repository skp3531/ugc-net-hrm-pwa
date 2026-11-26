/**
 * Pariksha PWA Utility
 * Registers Service Worker, handles beforeinstallprompt for native install banner,
 * monitors offline status, and triggers toast notifications.
 */

class PWAManager {
  constructor() {
    this.deferredPrompt = null;
    this.init();
  }

  init() {
    this.registerServiceWorker();
    this.setupInstallPrompt();
    this.setupConnectivityListeners();
  }

  registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        const swUrl = new URL('sw.js', document.baseURI).href;
        navigator.serviceWorker.register(swUrl)
          .then((reg) => {
            console.log('[PWA] Service Worker registered successfully:', reg.scope);

            // Listen for service worker updates
            reg.addEventListener('updatefound', () => {
              const newWorker = reg.installing;
              if (newWorker) {
                newWorker.addEventListener('statechange', () => {
                  if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    this.showUpdateBanner(newWorker);
                  }
                });
              }
            });
          })
          .catch((err) => {
            console.warn('[PWA] Service Worker registration failed:', err);
          });
      });
    }
  }

  setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevent automatic mini-infobar on mobile Chrome
      e.preventDefault();
      this.deferredPrompt = e;
      this.showInstallBanner();
    });

    window.addEventListener('appinstalled', () => {
      console.log('[PWA] App installed successfully');
      this.deferredPrompt = null;
      this.hideInstallBanner();
      this.showToast('Pariksha installed! You can now launch it from your home screen offline.');
    });
  }

  setupConnectivityListeners() {
    window.addEventListener('online', () => {
      this.showToast('🟢 Back Online! Syncing latest content...');
      document.body.classList.remove('is-offline');
    });

    window.addEventListener('offline', () => {
      this.showToast('📶 You are Offline. All cached questions & tests work 100% offline!');
      document.body.classList.add('is-offline');
    });

    if (!navigator.onLine) {
      document.body.classList.add('is-offline');
    }
  }

  showInstallBanner() {
    const banner = document.getElementById('pwa-install-banner');
    if (banner) {
      banner.classList.remove('hidden');
    }
  }

  hideInstallBanner() {
    const banner = document.getElementById('pwa-install-banner');
    if (banner) {
      banner.classList.add('hidden');
    }
  }

  async promptInstall() {
    if (!this.deferredPrompt) {
      alert('To install this app on iOS:\nTap the Share button below and select "Add to Home Screen".');
      return;
    }

    this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    console.log(`[PWA] Install prompt outcome: ${outcome}`);
    this.deferredPrompt = null;
    this.hideInstallBanner();
  }

  showUpdateBanner(worker) {
    const banner = document.createElement('div');
    banner.className = 'pwa-toast-banner update-toast';
    banner.innerHTML = `
      <div class="toast-content">
        <span>⚡ A new version of Pariksha is available!</span>
        <button type="button" class="btn-refresh" id="btn-sw-refresh">Update Now</button>
      </div>
    `;
    document.body.appendChild(banner);

    document.getElementById('btn-sw-refresh')?.addEventListener('click', () => {
      worker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
  }

  showToast(message, duration = 3500) {
    const existing = document.querySelector('.pwa-global-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'pwa-global-toast animate-slide-up';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  }
}

export const pwaManager = new PWAManager();
