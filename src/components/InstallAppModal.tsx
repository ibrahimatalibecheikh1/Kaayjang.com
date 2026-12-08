import React from 'react';
import {
  Smartphone,
  Download,
  X,
  CheckCircle2,
  Apple,
  MessageCircle,
  Share2,
  WifiOff,
  HardDriveDownload
} from 'lucide-react';
import { usePWAInstall } from '../usePWAInstall';
import { AppIcon } from './AppIcon';
import type { OfflineProgress } from '../utils/offlineManager';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShare?: () => void;
  selectedClass?: string;
  offlineClasses?: string[];
  isAllOffline?: boolean;
  offlineProgress?: OfflineProgress | null;
  onDownloadClass?: (className: string) => Promise<void>;
  onDownloadAll?: () => Promise<void>;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  onOpenShare,
  selectedClass = '6ème',
  offlineClasses = [],
  isAllOffline = false,
  offlineProgress = null,
  onDownloadClass,
  onDownloadAll,
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();

  if (!isOpen) return null;

  const isClassDownloaded = isAllOffline || offlineClasses.includes(selectedClass);
  const isDownloading = Boolean(offlineProgress?.active);
  const progressPercent =
    offlineProgress && offlineProgress.total > 0
      ? Math.round((offlineProgress.completed / offlineProgress.total) * 100)
      : 0;

  const handleNativeInstall = async () => {
    if (isInstallable) {
      await install();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        {/* En-tête */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <AppIcon className="w-12 h-12" />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-slate-900 dark:text-white text-base sm:text-lg tracking-tight">
                  Kaay Jang
                </h3>
                <span className="text-[11px] bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800 font-bold px-2 py-0.5 rounded-md">
                  Gratuit · Hors-ligne
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Téléchargez les cours et installez l'application mobile
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-left">
          {/* Bloc 1 : Téléchargement hors ligne gratuit */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <WifiOff className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Navigation hors-ligne gratuite
                </h4>
              </div>
              {isClassDownloaded && !isDownloading && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Prêt</span>
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Sauvegardez vos leçons sur votre téléphone pendant que vous avez du réseau, puis révisez gratuitement sans internet ni données mobiles.
            </p>

            {/* Barre de progression pendant le téléchargement */}
            {isDownloading && offlineProgress && (
              <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                  <span className="truncate">{offlineProgress.label}</span>
                  <span className="tabular-nums shrink-0 ml-2">
                    {offlineProgress.completed} / {offlineProgress.total} ({progressPercent}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-150"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-2">
              {onDownloadClass && (
                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={() => onDownloadClass(selectedClass)}
                  className={`min-h-[44px] w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                    isClassDownloaded
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-blue-700 hover:bg-blue-800 text-white'
                  }`}
                >
                  <HardDriveDownload className="w-4 h-4 shrink-0" />
                  <span>
                    {isClassDownloaded
                      ? `Mettre à jour la classe ${selectedClass} hors-ligne`
                      : `Télécharger la classe ${selectedClass} hors-ligne`}
                  </span>
                </button>
              )}

              {onDownloadAll && (
                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={onDownloadAll}
                  className="min-h-[44px] w-full py-2.5 px-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Download className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                  <span>
                    {isAllOffline
                      ? 'Tout le programme (6ème à Terminale) est sauvegardé'
                      : 'Tout télécharger (6ème à Terminale)'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Bloc 2 : Installation sur écran d'accueil mobile */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Application mobile navigateur gratuite :
            </h4>

            {isInstallable && (
              <button
                type="button"
                onClick={handleNativeInstall}
                className="min-h-[44px] w-full py-3 px-4 bg-slate-900 dark:bg-blue-700 hover:bg-slate-800 dark:hover:bg-blue-600 text-white rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Installer Kaay Jang sur l'écran d'accueil</span>
              </button>
            )}

            {isInstalled && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Application mobile Kaay Jang installée sur cet appareil</span>
              </div>
            )}

            {/* Android */}
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs mb-1">
                <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Sur Android (Chrome, Samsung Internet)</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Ouvrez le menu <strong>(⋮)</strong> du navigateur puis touchez <strong>« Installer l'application »</strong> ou <strong>« Ajouter à l'écran d'accueil »</strong>.
              </p>
            </div>

            {/* iPhone / iPad */}
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs mb-1">
                <Apple className="w-4 h-4 text-slate-900 dark:text-slate-200" />
                <span>Sur iPhone &amp; iPad (Safari)</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                1. Touchez <strong>Partager</strong> dans Safari · 2. Choisissez <strong>« Sur l'écran d'accueil »</strong> · 3. Validez avec <strong>Ajouter</strong>.
              </p>
            </div>
          </div>

          {/* Assistance WhatsApp & Partage */}
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200">
                Assistance pédagogique
              </span>
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
                70 775 37 76
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://wa.me/221707753776?text=Bonjour%2C%20j%27utilise%20l%27application%20Kaay%20Jang%20et%20j%27ai%20besoin%20d%27assistance"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Assistance</span>
              </a>

              {onOpenShare && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenShare();
                  }}
                  className="min-h-[44px] py-2 px-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Partager</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full py-2.5 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
