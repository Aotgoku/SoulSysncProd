import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone } from 'lucide-react';

const InstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if already installed (standalone mode)
    const standalone = window.matchMedia('(display-mode: standalone)').matches 
      || window.navigator.standalone === true;
    setIsStandalone(standalone);

    // Detect iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    setIsIOS(isIOSDevice);

    // Listen for the beforeinstallprompt event (Chrome/Edge/Android)
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show install prompt after 3 seconds
      setTimeout(() => setShowPrompt(true), 3000);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Show iOS instructions after delay if on iOS and not standalone
    if (isIOSDevice && !standalone) {
      setTimeout(() => setShowPrompt(true), 5000);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setShowPrompt(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Don't show again for 24 hours
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
  };

  // Don't show if already installed or dismissed recently
  if (isStandalone) return null;
  
  const dismissedAt = localStorage.getItem('pwa-install-dismissed');
  if (dismissedAt && (Date.now() - parseInt(dismissedAt)) < 24 * 60 * 60 * 1000) return null;

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 flex items-start space-x-3">
        <div className="bg-emerald-100 dark:bg-emerald-900/50 p-2.5 rounded-xl shrink-0">
          <Smartphone size={20} className="text-teal-600 dark:text-teal-400" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
            Install SoulSync
          </h4>
          
          {isIOS ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Tap <span className="inline-flex items-center"><svg className="w-3 h-3 inline mx-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12l7-7 7 7"/></svg></span> then <strong>"Add to Home Screen"</strong> for native app experience.
            </p>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Add to your home screen for a native app experience — works offline!
            </p>
          )}

          {!isIOS && deferredPrompt && (
            <button
              onClick={handleInstall}
              className="mt-2.5 flex items-center space-x-1.5 px-4 py-2 bg-teal-600 text-white rounded-xl font-bold text-xs hover:bg-teal-700 transition-colors"
            >
              <Download size={14} />
              <span>Install App</span>
            </button>
          )}
        </div>

        <button
          onClick={handleDismiss}
          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0"
        >
          <X size={16} className="text-slate-400" />
        </button>
      </div>
    </div>
  );
};

export default InstallPrompt;
