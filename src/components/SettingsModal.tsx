import React, { useState, useEffect } from 'react';
import {
  X,
  Settings,
  GraduationCap,
  Globe,
  Bell,
  Smartphone,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  School,
  ExternalLink,
  Sun,
  Moon,
  Star
} from 'lucide-react';
import {
  getNotificationStatus,
  requestNotificationPermission,
  toggleNotifications,
  sendRandomMotivationalNotification,
  NotificationStatus
} from '../utils/notifications';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory: 'Collège' | 'Lycée';
  selectedClass: string;
  selectedSeries: 'S' | 'L' | 'S1' | 'S2' | 'L1' | 'L2' | null;
  onSaveClassAndLevel: (category: 'Collège' | 'Lycée', className: string, series: 'S' | 'L' | 'S1' | 'S2' | 'L1' | 'L2' | null) => void;
  onOpenInstallModal: () => void;
  currentLanguage: string;
  onChangeLanguage: (lang: string) => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: (isDark: boolean) => void;
  onOpenReviews?: (tab?: 'donner' | 'avis' | 'admin') => void;
  isAdmin?: boolean;
  pendingAdminReviews?: number;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  selectedCategory,
  selectedClass,
  selectedSeries,
  onSaveClassAndLevel,
  onOpenInstallModal,
  currentLanguage,
  onChangeLanguage,
  isDarkMode: propDarkMode,
  onToggleDarkMode,
  onOpenReviews,
  isAdmin,
  pendingAdminReviews = 0,
}) => {
  // Temporary states for class selection inside modal
  const [tempCategory, setTempCategory] = useState<'Collège' | 'Lycée'>(selectedCategory);
  const [tempClass, setTempClass] = useState<string>(selectedClass);
  const [tempSeries, setTempSeries] = useState<'L' | 'S' | 'L1' | 'L2' | null>(selectedSeries);

  const [internalDarkMode, setInternalDarkMode] = useState<boolean>(() => {
    if (typeof propDarkMode === 'boolean') return propDarkMode;
    try {
      const saved = localStorage.getItem('kaay_jang_theme');
      if (saved) return saved === 'dark';
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  const isDark = typeof propDarkMode === 'boolean' ? propDarkMode : internalDarkMode;

  const handleSwitchTheme = (nextDark: boolean) => {
    setInternalDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      try { localStorage.setItem('kaay_jang_theme', 'dark'); } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      try { localStorage.setItem('kaay_jang_theme', 'light'); } catch {}
    }
    if (onToggleDarkMode) {
      onToggleDarkMode(nextDark);
    }
  };

  const [notifStatus, setNotifStatus] = useState<NotificationStatus>(getNotificationStatus());
  const [isRequestingNotif, setIsRequestingNotif] = useState(false);
  const [toastNotif, setToastNotif] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTempCategory(selectedCategory);
      setTempClass(selectedClass);
      setTempSeries(selectedSeries);
      setNotifStatus(getNotificationStatus());
      if (typeof propDarkMode === 'boolean') {
        setInternalDarkMode(propDarkMode);
      }
    }
  }, [isOpen, selectedCategory, selectedClass, selectedSeries, propDarkMode]);

  if (!isOpen) return null;

  const handleApplyClass = () => {
    onSaveClassAndLevel(tempCategory, tempClass, tempSeries);
    onClose();
  };

  const handleToggleNotification = async () => {
    setIsRequestingNotif(true);
    if (!notifStatus.isEnabled) {
      const granted = await requestNotificationPermission();
      if (granted) {
        setNotifStatus(getNotificationStatus());
        setToastNotif('🔔 Notifications actives ! Rappels de cours activés.');
      } else {
        setToastNotif('Permission de notification refusée dans le navigateur.');
      }
    } else {
      toggleNotifications(false);
      setNotifStatus(getNotificationStatus());
      setToastNotif('Notifications désactivées.');
    }
    setIsRequestingNotif(false);
    setTimeout(() => setToastNotif(null), 3000);
  };

  const handleTestNotification = () => {
    sendRandomMotivationalNotification();
    setToastNotif('Notification de révision envoyée !');
    setTimeout(() => setToastNotif(null), 3000);
  };

  const collegeClasses = ['6ème', '5ème', '4ème', '3ème'];
  const lyceeClasses = ['Seconde', 'Première', 'Terminale'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto text-gray-900 dark:text-slate-100 transition-colors">
        {/* En-tête du modal */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200/80 dark:border-blue-800/80">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-gray-900 dark:text-white text-base sm:text-lg">
                Paramètres &amp; Préférences
              </h3>
              <p className="text-xs text-gray-500 dark:text-slate-400">
                Thème, niveau scolaire, langue &amp; notifications
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-700 dark:hover:text-slate-200 transition cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-6 text-left">
          {/* SECTION : BASCULE MODE CLAIR / MODE SOMBRE (TAILWIND CSS) */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                  isDark ? 'bg-indigo-900/60 text-indigo-300' : 'bg-amber-100 text-amber-600'
                }`}>
                  {isDark ? <Moon className="w-4 h-4 fill-indigo-400 text-indigo-400" /> : <Sun className="w-4 h-4 fill-amber-500 text-amber-500" />}
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white block">
                    Mode d'affichage ({isDark ? 'Sombre' : 'Clair'})
                  </span>
                  <span className="text-[11px] text-gray-500 dark:text-slate-400 block">
                    {isDark ? 'Fond sombre reposant pour les yeux' : 'Fond clair net à fort contraste'}
                  </span>
                </div>
              </div>

              {/* Bouton switch bascule rapide */}
              <button
                type="button"
                onClick={() => handleSwitchTheme(!isDark)}
                className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                  isDark ? 'bg-indigo-600' : 'bg-amber-400'
                }`}
                aria-label="Basculer entre le mode clair et le mode sombre"
                title={`Passer en mode ${isDark ? 'clair' : 'sombre'}`}
              >
                <span
                  className={`pointer-events-none flex items-center justify-center h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    isDark ? 'translate-x-6 text-indigo-700' : 'translate-x-0 text-amber-600'
                  }`}
                >
                  {isDark ? <Moon className="w-3.5 h-3.5 fill-indigo-600 text-indigo-600" /> : <Sun className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />}
                </span>
              </button>
            </div>

            {/* Deux boutons directs pour le choix du thème */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleSwitchTheme(false)}
                className={`py-2 px-3 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                  !isDark
                    ? 'bg-amber-50 border-amber-500 text-amber-950 ring-2 ring-amber-400/30 font-bold shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                }`}
              >
                <Sun className={`w-4 h-4 shrink-0 ${!isDark ? 'fill-amber-500 text-amber-600' : 'text-gray-400 dark:text-slate-400'}`} />
                <div>
                  <div className="text-xs font-black">Mode Clair</div>
                  <div className="text-[10px] text-gray-500 dark:text-slate-400">Pour le jour</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSwitchTheme(true)}
                className={`py-2 px-3 rounded-xl border text-left transition flex items-center gap-2 cursor-pointer ${
                  isDark
                    ? 'bg-indigo-950/80 border-indigo-500 text-indigo-100 ring-2 ring-indigo-500/30 font-bold shadow-xs'
                    : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                }`}
              >
                <Moon className={`w-4 h-4 shrink-0 ${isDark ? 'fill-indigo-400 text-indigo-300' : 'text-gray-400 dark:text-slate-400'}`} />
                <div>
                  <div className="text-xs font-black">Mode Sombre</div>
                  <div className="text-[10px] text-gray-500 dark:text-slate-400">Pour la nuit</div>
                </div>
              </button>
            </div>
          </div>

          {/* SECTION 1 : NIVEAU ET CLASSE SCOLAIRE */}
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900 dark:text-white mb-2">
              <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Changer de niveau scolaire</span>
            </div>

            {/* Cycle */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                type="button"
                onClick={() => {
                  setTempCategory('Collège');
                  setTempClass('6ème');
                  setTempSeries(null);
                }}
                className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  tempCategory === 'Collège'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700'
                }`}
              >
                <School className="w-3.5 h-3.5" />
                <span>Cycle Collège</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTempCategory('Lycée');
                  setTempClass('Terminale');
                  setTempSeries('S');
                }}
                className={`p-2.5 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  tempCategory === 'Lycée'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-gray-50 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Cycle Lycée</span>
              </button>
            </div>

            {/* Classes selon cycle */}
            <div className="mb-3">
              <label className="text-[11px] font-bold text-gray-600 dark:text-slate-400 block mb-1.5 uppercase tracking-wide">
                Classe :
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                {(tempCategory === 'Collège' ? collegeClasses : lyceeClasses).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setTempClass(cls)}
                    className={`py-2 px-1 text-center rounded-xl border text-xs font-bold transition cursor-pointer ${
                      tempClass === cls
                        ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border-blue-600 dark:border-blue-500 ring-2 ring-blue-600/20'
                        : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            {/* Séries si Lycée */}
            {tempCategory === 'Lycée' && (
              <div className="mb-3">
                <label className="text-[11px] font-bold text-gray-600 dark:text-slate-400 block mb-1.5 uppercase tracking-wide">
                  Série d'enseignement :
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTempSeries('L')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition text-left cursor-pointer ${
                      tempSeries === 'L' || tempSeries === 'L1' || tempSeries === 'L2'
                        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-500 ring-2 ring-amber-500/20'
                        : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="font-extrabold">Série L (Littéraire &amp; Économie)</div>
                    <div className="text-[10px] text-gray-500 dark:text-slate-400">L1, L2, L'</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTempSeries('S')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition text-left cursor-pointer ${
                      tempSeries === 'S'
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 border-blue-500 ring-2 ring-blue-500/20'
                        : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="font-extrabold">Série S (Scientifique)</div>
                    <div className="text-[10px] text-gray-500 dark:text-slate-400">S1, S2</div>
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleApplyClass}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Valider le niveau : {tempClass} {tempCategory === 'Lycée' && tempSeries ? `(${tempSeries})` : ''}</span>
            </button>
          </div>

          {/* SECTION 2 : LANGUE DE L'APPLICATION */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900 dark:text-white mb-2">
              <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Langue de l'application</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { code: 'fr', label: 'Français', flag: '🇸🇳', desc: 'Officiel' },
                { code: 'wo', label: 'Wolof', flag: '🇸🇳', desc: 'Bilingual' },
                { code: 'en', label: 'English', flag: '🇬🇧', desc: 'International' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onChangeLanguage(lang.code)}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    currentLanguage === lang.code
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/20'
                      : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-black">
                    <span>{lang.label}</span>
                    <span>{lang.flag}</span>
                  </div>
                  <span className="text-[10px] text-gray-500 dark:text-slate-400 block mt-0.5">{lang.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* SECTION 3 : NOTIFICATIONS ACTIVES */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900 dark:text-white">
                <Bell className="w-4 h-4 text-amber-500" />
                <span>Notifications actives &amp; Rappels</span>
              </div>
              <button
                type="button"
                onClick={handleToggleNotification}
                disabled={isRequestingNotif}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                  notifStatus.isEnabled ? 'bg-amber-500' : 'bg-gray-200 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                    notifStatus.isEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <p className="text-xs text-gray-600 dark:text-slate-400 leading-relaxed mb-2">
              Recevez des rappels quotidiens d'étude, des formules clés et des encouragements pour garder le cap sur le BFEM et le Baccalauréat.
            </p>
            {notifStatus.isEnabled && (
              <div className="flex items-center justify-between bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 p-2.5 rounded-xl">
                <span className="text-[11px] font-bold text-amber-900 dark:text-amber-200">
                  ✓ Notifications actives sur cet appareil
                </span>
                <button
                  type="button"
                  onClick={handleTestNotification}
                  className="text-[10px] font-bold text-amber-800 dark:text-amber-200 bg-white dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-slate-700 px-2.5 py-1 rounded-lg border border-amber-300 dark:border-amber-700 transition cursor-pointer"
                >
                  Tester un rappel
                </button>
              </div>
            )}
          </div>

          {/* SECTION 4 : APPLICATION MOBILE NATIVE */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900 dark:text-white mb-2">
              <Smartphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Application mobile native</span>
            </div>
            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/40 border border-indigo-200/80 dark:border-indigo-800/60 p-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-black text-indigo-950 dark:text-indigo-200 block">
                  Ajouter à l'écran d'accueil
                </span>
                <span className="text-[11px] text-indigo-800/80 dark:text-indigo-300/80 block mt-0.5">
                  Accès hors-ligne direct sans barre d'adresse
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInstallModal();
                }}
                className="py-2 px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition cursor-pointer shadow-xs shrink-0 flex items-center justify-center gap-1.5"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Installer l'App</span>
              </button>
            </div>
          </div>

          {/* SECTION 5 : NUMÉROS D'AIDE ET ASSISTANCE SCOLAIRE */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900 dark:text-white mb-2">
              <PhoneCall className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Numéros d'aide &amp; Assistance pédagogique</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-slate-400 mb-3">
              Une question sur une leçon, un cours ou l'application ? Contactez directement nos encadreurs pédagogiques :
            </p>

            <div className="w-full">
              {/* Assistance pédagogique directe : 70 775 37 76 */}
              <div className="p-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/70 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    <span className="text-[11px] font-black text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
                      Assistance Directe &amp; Équipe Pédagogique
                    </span>
                  </div>
                  <span className="text-xl font-black text-gray-900 dark:text-white block tracking-tight">
                    70 775 37 76
                  </span>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                    Posez vos questions sur les leçons ou l'application directement à notre équipe sur WhatsApp.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="tel:+221707753776"
                    className="py-2 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs text-center transition flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Appeler</span>
                  </a>
                  <a
                    href="https://wa.me/221707753776?text=Bonjour%2C%20j%27ai%20besoin%20d%27aide%20sur%20l%27application%20Kaay%20Jang"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-4 bg-white dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-slate-700 text-emerald-800 dark:text-emerald-300 border border-emerald-400 dark:border-emerald-700 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>WhatsApp Assistance</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6 : AVIS, NOTES & SUGGESTIONS */}
          {onOpenReviews && (
            <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900 dark:text-white mb-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span>Noter l’application &amp; Avis</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-slate-400 mb-3">
                Donnez une note, partagez votre avis ou signalez ce qu’on doit ajuster. Vous recevrez notre réponse directement dans l’application.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenReviews('donner');
                  }}
                  className="py-2.5 px-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
                >
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                  <span>Donner mon avis</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenReviews('avis');
                  }}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-bold text-xs transition cursor-pointer"
                >
                  Voir les avis
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenReviews('admin');
                    }}
                    className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Gérer les avis (Admin)</span>
                    {pendingAdminReviews > 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] rounded-md bg-white text-indigo-700 font-black tabular-nums">
                        {pendingAdminReviews}
                      </span>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Toast feedback */}
        {toastNotif && (
          <div className="mt-3 p-2 bg-gray-900 dark:bg-slate-800 text-white rounded-xl text-xs text-center font-semibold border border-slate-700">
            {toastNotif}
          </div>
        )}

        <div className="mt-5 pt-3 border-t border-gray-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 rounded-xl font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
