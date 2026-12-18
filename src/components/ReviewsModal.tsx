import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  X,
  Star,
  Send,
  ShieldCheck,
  MessageSquare,
  CheckCircle2,
  Trash2,
  Eye,
  EyeOff,
  Edit3,
  LogIn,
  LogOut,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import {
  REVIEW_CATEGORIES,
  REVIEW_CLASS_LEVELS,
  REVIEW_CONSTRAINTS,
  REVIEW_STATUSES,
  type ReviewCategory,
  type ReviewClassLevel,
  type ReviewItem,
  type ReviewStatus,
} from '../types/reviews';
import {
  adminUpdateReview,
  listAllReviewsForAdmin,
  listMyReviews,
  listPublicReviews,
  removeReview,
  submitReview,
  updateOwnReview,
} from '../services/reviewsService';
import { signInWithGoogle, signOutUser } from '../firebase';

interface ReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  isAdmin: boolean;
  defaultClassLevel?: string;
  initialTab?: 'donner' | 'avis' | 'mes-avis' | 'admin';
  onShowToast?: (message: string) => void;
  onPendingAdminCountChange?: (count: number) => void;
}

type ModalTab = 'donner' | 'avis' | 'mes-avis' | 'admin';

function mapDefaultClassLevel(raw?: string): ReviewClassLevel {
  if (!raw) return 'Autre';
  if (REVIEW_CLASS_LEVELS.includes(raw as ReviewClassLevel)) {
    return raw as ReviewClassLevel;
  }
  return 'Autre';
}

function formatDate(date?: Date | null): string {
  if (!date) return 'À l’instant';
  try {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return '';
  }
}

function getCategoryLabel(cat: ReviewCategory): string {
  return REVIEW_CATEGORIES.find((c) => c.value === cat)?.shortLabel || 'Avis';
}

function getCategoryBadgeClass(cat: ReviewCategory): string {
  switch (cat) {
    case 'ajustement':
      return 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800';
    case 'suggestion':
      return 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    case 'bug':
      return 'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800';
    default:
      return 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
  }
}

function getStatusBadgeClass(status: ReviewStatus): string {
  switch (status) {
    case 'resolu':
      return 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
    case 'lu':
      return 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800';
    default:
      return 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800';
  }
}

function getStatusLabel(status: ReviewStatus): string {
  return REVIEW_STATUSES.find((s) => s.value === status)?.label || 'Nouveau';
}

function renderStars(count: number, sizeClass = 'w-3.5 h-3.5') {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${count} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${sizeClass} ${
            n <= count
              ? 'fill-amber-400 text-amber-400'
              : 'text-slate-300 dark:text-slate-600'
          }`}
        />
      ))}
    </span>
  );
}

export const ReviewsModal: React.FC<ReviewsModalProps> = ({
  isOpen,
  onClose,
  user,
  isAdmin,
  defaultClassLevel,
  initialTab = 'avis',
  onShowToast,
  onPendingAdminCountChange,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>(initialTab);
  const [publicReviews, setPublicReviews] = useState<ReviewItem[]>([]);
  const [myReviews, setMyReviews] = useState<ReviewItem[]>([]);
  const [adminReviews, setAdminReviews] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Form state (create / edit)
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState<ReviewCategory>('avis');
  const [classLevel, setClassLevel] = useState<ReviewClassLevel>(() =>
    mapDefaultClassLevel(defaultClassLevel)
  );
  const [authorName, setAuthorName] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [adjustments, setAdjustments] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  // Filters
  const [publicFilter, setPublicFilter] = useState<'all' | ReviewCategory>('all');
  const [adminStatusFilter, setAdminStatusFilter] = useState<'all' | ReviewStatus>('all');
  const [adminCategoryFilter, setAdminCategoryFilter] = useState<'all' | ReviewCategory>('all');

  // Admin inline reply drafts
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [savingAdminId, setSavingAdminId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(isAdmin && initialTab === 'admin' ? 'admin' : initialTab);
      setClassLevel(mapDefaultClassLevel(defaultClassLevel));
      setFormError(null);
      setFormSuccess(null);
    }
  }, [isOpen, initialTab, defaultClassLevel, isAdmin]);

  useEffect(() => {
    if (user && !authorName && !editingReviewId) {
      const firstName = user.displayName?.split(' ')[0]?.trim() || '';
      if (firstName) {
        setAuthorName(firstName.slice(0, REVIEW_CONSTRAINTS.AUTHOR_NAME_MAX));
      }
    }
  }, [user, authorName, editingReviewId]);

  const loadData = async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const pub = await listPublicReviews(80);
      setPublicReviews(pub);

      if (user) {
        const mine = await listMyReviews(user.uid, 30);
        setMyReviews(mine);
      } else {
        setMyReviews([]);
      }

      if (isAdmin) {
        const all = await listAllReviewsForAdmin(100);
        setAdminReviews(all);
        const drafts: Record<string, string> = {};
        all.forEach((r) => {
          drafts[r.id] = r.adminReply || '';
        });
        setReplyDrafts(drafts);
        const pending = all.filter((r) => r.status === 'nouveau' || !r.adminReply).length;
        onPendingAdminCountChange?.(pending);
      } else {
        setAdminReviews([]);
      }
    } catch {
      setLoadError(
        'Impossible de charger les avis pour le moment. Vérifiez votre connexion Internet.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      void loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, user?.uid, isAdmin]);

  const ratingStats = useMemo(() => {
    const count = publicReviews.length;
    if (count === 0) {
      return { avg: 0, count: 0, breakdown: [0, 0, 0, 0, 0] };
    }
    const breakdown = [0, 0, 0, 0, 0];
    let sum = 0;
    publicReviews.forEach((r) => {
      const idx = Math.min(5, Math.max(1, Math.round(r.rating))) - 1;
      breakdown[idx] += 1;
      sum += r.rating;
    });
    return {
      avg: sum / count,
      count,
      breakdown,
    };
  }, [publicReviews]);

  const filteredPublicReviews = useMemo(() => {
    if (publicFilter === 'all') return publicReviews;
    return publicReviews.filter((r) => r.category === publicFilter);
  }, [publicReviews, publicFilter]);

  const filteredAdminReviews = useMemo(() => {
    return adminReviews.filter((r) => {
      const matchStatus =
        adminStatusFilter === 'all' || r.status === adminStatusFilter;
      const matchCat =
        adminCategoryFilter === 'all' || r.category === adminCategoryFilter;
      return matchStatus && matchCat;
    });
  }, [adminReviews, adminStatusFilter, adminCategoryFilter]);

  const adminPendingCount = useMemo(() => {
    return adminReviews.filter((r) => r.status === 'nouveau' || !r.adminReply).length;
  }, [adminReviews]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setAuthLoading(true);
    setFormError(null);
    try {
      await signInWithGoogle();
      onShowToast?.('Connexion réussie.');
    } catch {
      setFormError('La connexion Google a été annulée ou n’a pas abouti.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setEditingReviewId(null);
      if (activeTab === 'admin' || activeTab === 'mes-avis') {
        setActiveTab('avis');
      }
      onShowToast?.('Vous êtes déconnecté.');
    } catch {
      setFormError('Impossible de vous déconnecter.');
    }
  };

  const resetForm = () => {
    setEditingReviewId(null);
    setRating(5);
    setCategory('avis');
    setClassLevel(mapDefaultClassLevel(defaultClassLevel));
    setComment('');
    setAdjustments('');
    setFormError(null);
  };

  const handleStartEdit = (review: ReviewItem) => {
    setEditingReviewId(review.id);
    setRating(review.rating);
    setCategory(review.category);
    setClassLevel(review.classLevel);
    setAuthorName(review.authorName);
    setComment(review.comment);
    setAdjustments(review.adjustments);
    setFormError(null);
    setFormSuccess(null);
    setActiveTab('donner');
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFormError(null);
    setFormSuccess(null);
    setIsSubmitting(true);

    try {
      if (editingReviewId) {
        await updateOwnReview(editingReviewId, {
          authorName,
          rating,
          category,
          classLevel,
          comment,
          adjustments,
        });
        setFormSuccess('Votre avis a bien été modifié.');
        onShowToast?.('Avis modifié avec succès.');
      } else {
        await submitReview(user, {
          authorName,
          rating,
          category,
          classLevel,
          comment,
          adjustments,
        });
        setFormSuccess(
          'Merci pour votre retour ! L’équipe Kaay Jang vous répondra bientôt ici.'
        );
        onShowToast?.('Merci ! Votre avis a été publié.');
      }
      resetForm();
      await loadData();
      setActiveTab('mes-avis');
    } catch (err) {
      if (err instanceof Error && !err.message.startsWith('{')) {
        setFormError(err.message);
      } else {
        setFormError(
          'Impossible d’enregistrer votre avis. Vérifiez vos champs et réessayez.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdminSave = async (
    review: ReviewItem,
    override?: { status?: ReviewStatus; isPublic?: boolean }
  ) => {
    setSavingAdminId(review.id);
    try {
      const nextReply = replyDrafts[review.id] ?? review.adminReply ?? '';
      const nextStatus: ReviewStatus =
        override?.status ??
        (nextReply.trim().length > 0 && review.status === 'nouveau'
          ? 'lu'
          : review.status);
      const nextIsPublic = override?.isPublic ?? review.isPublic;

      await adminUpdateReview(review.id, {
        adminReply: nextReply,
        status: nextStatus,
        isPublic: nextIsPublic,
        hadExistingReply: Boolean(review.adminReply),
      });

      onShowToast?.('Réponse administrative enregistrée.');
      await loadData();
    } catch {
      onShowToast?.('Erreur lors de l’enregistrement de la réponse.');
    } finally {
      setSavingAdminId(null);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    setSavingAdminId(reviewId);
    try {
      await removeReview(reviewId);
      setConfirmDeleteId(null);
      onShowToast?.('Avis supprimé.');
      await loadData();
    } catch {
      onShowToast?.('Impossible de supprimer cet avis.');
    } finally {
      setSavingAdminId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 sm:p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 max-h-[92vh] flex flex-col overflow-hidden text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            </div>
            <div className="min-w-0 text-left">
              <h2 className="font-black text-base sm:text-lg text-slate-900 dark:text-white truncate">
                Avis &amp; Notes Kaay Jang
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {ratingStats.count > 0
                  ? `${ratingStats.avg.toFixed(1).replace('.', ',')} / 5 · ${ratingStats.count} avis publiés`
                  : 'Donnez votre avis et aidez-nous à améliorer l’app'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="min-h-[36px] px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                title="Se déconnecter"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Déconnexion</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation tabs inside modal */}
        <div className="px-3 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto no-scrollbar shrink-0 bg-slate-50/70 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setActiveTab('avis')}
            className={`relative min-h-[44px] px-3 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'avis'
                ? 'text-blue-700 dark:text-blue-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Tous les avis ({publicReviews.length})</span>
            {activeTab === 'avis' && (
              <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-blue-700 dark:bg-blue-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('donner')}
            className={`relative min-h-[44px] px-3 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'donner'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>{editingReviewId ? 'Modifier mon avis' : 'Noter l’app'}</span>
            {activeTab === 'donner' && (
              <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-amber-500" />
            )}
          </button>

          {user && (
            <button
              type="button"
              onClick={() => setActiveTab('mes-avis')}
              className={`relative min-h-[44px] px-3 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'mes-avis'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mes avis ({myReviews.length})</span>
              {activeTab === 'mes-avis' && (
                <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-emerald-600" />
              )}
            </button>
          )}

          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className={`relative min-h-[44px] px-3 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'text-indigo-700 dark:text-indigo-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin</span>
              {adminPendingCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-extrabold rounded-md bg-rose-600 text-white tabular-nums">
                  {adminPendingCount}
                </span>
              )}
              {activeTab === 'admin' && (
                <span className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-indigo-600 dark:bg-indigo-400" />
              )}
            </button>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-left">
          {loadError && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-3 flex items-center justify-between gap-2 text-xs text-rose-800 dark:text-rose-200">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loadError}</span>
              </div>
              <button
                type="button"
                onClick={() => void loadData()}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-rose-200 dark:border-rose-700 font-bold cursor-pointer shrink-0"
              >
                Réessayer
              </button>
            </div>
          )}

          {/* TAB 1 : TOUS LES AVIS PUBLICS */}
          {activeTab === 'avis' && (
            <div className="space-y-4">
              {/* Summary card */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="sm:pr-4 sm:border-r border-slate-200 dark:border-slate-700 text-center sm:text-left shrink-0">
                  <div className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                    {ratingStats.count > 0
                      ? ratingStats.avg.toFixed(1).replace('.', ',')
                      : '—'}
                  </div>
                  <div className="mt-1 flex justify-center sm:justify-start">
                    {renderStars(Math.round(ratingStats.avg), 'w-4 h-4')}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    {ratingStats.count} avis
                  </p>
                </div>

                <div className="flex-1 space-y-1">
                  {[5, 4, 3, 2, 1].map((starVal) => {
                    const c = ratingStats.breakdown[starVal - 1];
                    const pct =
                      ratingStats.count > 0 ? Math.round((c / ratingStats.count) * 100) : 0;
                    return (
                      <div key={starVal} className="flex items-center gap-2 text-xs">
                        <span className="w-4 font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                          {starVal}
                        </span>
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                        <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-slate-500 dark:text-slate-400 tabular-nums">
                          {c}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('donner')}
                    className="w-full sm:w-auto min-h-[42px] px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                    <span>Donner mon avis</span>
                  </button>
                </div>
              </div>

              {/* Filter row */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => setPublicFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border whitespace-nowrap cursor-pointer ${
                    publicFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Tous
                </button>
                {REVIEW_CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setPublicFilter(cat.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border whitespace-nowrap cursor-pointer ${
                      publicFilter === cat.value
                        ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>

              {/* List */}
              {isLoading ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Chargement des avis...
                </div>
              ) : filteredPublicReviews.length === 0 ? (
                <div className="py-10 px-4 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    Aucun avis pour le moment.
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Soyez le premier à noter Kaay Jang et proposer vos améliorations.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredPublicReviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                              {review.authorName}
                            </span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                              {review.classLevel}
                            </span>
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${getCategoryBadgeClass(
                                review.category
                              )}`}
                            >
                              {getCategoryLabel(review.category)}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            {renderStars(review.rating)}
                            <span className="text-[11px] text-slate-400 dark:text-slate-500">
                              {formatDate(review.createdAt)}
                            </span>
                          </div>
                        </div>

                        {review.status === 'resolu' && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md border bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 shrink-0">
                            Résolu
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                        {review.comment}
                      </p>

                      {review.adjustments && (
                        <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900 p-2.5 text-xs text-amber-950 dark:text-amber-200">
                          <span className="font-extrabold block mb-0.5">
                            À ajuster / améliorer :
                          </span>
                          <span className="whitespace-pre-wrap">{review.adjustments}</span>
                        </div>
                      )}

                      {review.adminReply && (
                        <div className="rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 p-3 text-xs space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-extrabold text-blue-900 dark:text-blue-300 flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Réponse de l’équipe Kaay Jang
                            </span>
                            {review.adminRepliedAt && (
                              <span className="text-[11px] text-blue-700/70 dark:text-blue-300/70">
                                {formatDate(review.adminRepliedAt)}
                              </span>
                            )}
                          </div>
                          <p className="text-blue-950 dark:text-blue-100 leading-relaxed whitespace-pre-wrap">
                            {review.adminReply}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2 : DONNER SON AVIS / NOTER L'APPLICATION */}
          {activeTab === 'donner' && (
            <div className="space-y-4">
              {!user ? (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 mx-auto flex items-center justify-center">
                    <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      Connectez-vous pour publier votre avis
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-md mx-auto">
                      Votre adresse email reste privée et n’est jamais affichée aux autres élèves. Cela vous permet de retrouver la réponse de l’équipe Kaay Jang.
                    </p>
                  </div>
                  {formError && (
                    <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                      {formError}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={authLoading}
                    onClick={() => void handleSignIn()}
                    className="min-h-[44px] px-5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>
                      {authLoading ? 'Connexion...' : 'Continuer avec Google'}
                    </span>
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmitForm(e)} className="space-y-4">
                  {editingReviewId && (
                    <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 p-3 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-amber-900 dark:text-amber-200">
                        Modification de votre avis
                      </span>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="font-bold text-amber-800 dark:text-amber-300 underline cursor-pointer"
                      >
                        Annuler
                      </button>
                    </div>
                  )}

                  {/* Note par étoiles */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      Votre note sur 5
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
                            value <= rating
                              ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                          aria-label={`${value} étoile${value > 1 ? 's' : ''}`}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              value <= rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-sm font-black text-slate-700 dark:text-slate-200 ml-1 tabular-nums">
                        {rating} / 5
                      </span>
                    </div>
                  </div>

                  {/* Type de retour */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-2">
                      Type de message
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {REVIEW_CATEGORIES.map((cat) => (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => setCategory(cat.value)}
                          className={`min-h-[42px] px-3 rounded-xl border text-xs font-bold text-left cursor-pointer transition-colors ${
                            category === cat.value
                              ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 text-blue-900 dark:text-blue-200'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pseudonyme + Classe */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="review-author-name"
                        className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1"
                      >
                        Prénom ou pseudonyme (public)
                      </label>
                      <input
                        id="review-author-name"
                        type="text"
                        required
                        maxLength={REVIEW_CONSTRAINTS.AUTHOR_NAME_MAX}
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="Ex : Moussa, Fatou, Élève 3ème..."
                        className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="review-class-level"
                        className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1"
                      >
                        Votre classe
                      </label>
                      <select
                        id="review-class-level"
                        value={classLevel}
                        onChange={(e) => setClassLevel(e.target.value as ReviewClassLevel)}
                        className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
                      >
                        {REVIEW_CLASS_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Avis principal */}
                  <div>
                    <label
                      htmlFor="review-comment"
                      className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Votre avis sur Kaay Jang
                    </label>
                    <textarea
                      id="review-comment"
                      required
                      rows={3}
                      minLength={REVIEW_CONSTRAINTS.COMMENT_MIN}
                      maxLength={REVIEW_CONSTRAINTS.COMMENT_MAX}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Dites-nous ce que vous aimez ou ce que vous pensez de l’application..."
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 resize-y"
                    />
                    <div className="text-[11px] text-slate-400 text-right mt-0.5 tabular-nums">
                      {comment.length} / {REVIEW_CONSTRAINTS.COMMENT_MAX}
                    </div>
                  </div>

                  {/* Ce qu'on doit ajuster */}
                  <div>
                    <label
                      htmlFor="review-adjustments"
                      className="block text-xs font-extrabold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Ce qu’on doit ajuster ou ajouter (optionnel)
                    </label>
                    <textarea
                      id="review-adjustments"
                      rows={2}
                      maxLength={REVIEW_CONSTRAINTS.ADJUSTMENTS_MAX}
                      value={adjustments}
                      onChange={(e) => setAdjustments(e.target.value)}
                      placeholder="Ex : ajouter des exercices corrigés en Maths 3ème, corriger une leçon, améliorer un menu..."
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 resize-y"
                    />
                    <div className="text-[11px] text-slate-400 text-right mt-0.5 tabular-nums">
                      {adjustments.length} / {REVIEW_CONSTRAINTS.ADJUSTMENTS_MAX}
                    </div>
                  </div>

                  {formError && (
                    <div className="rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 p-3 text-xs font-bold text-rose-700 dark:text-rose-300">
                      {formError}
                    </div>
                  )}

                  {formSuccess && (
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-3 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      {formSuccess}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-black flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? 'Envoi en cours...'
                        : editingReviewId
                        ? 'Enregistrer les modifications'
                        : 'Publier mon avis'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 3 : MES AVIS */}
          {activeTab === 'mes-avis' && user && (
            <div className="space-y-3">
              {myReviews.length === 0 ? (
                <div className="py-10 px-4 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30 space-y-3">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    Vous n’avez pas encore publié d’avis.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('donner')}
                    className="min-h-[42px] px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold cursor-pointer"
                  >
                    Écrire mon premier avis
                  </button>
                </div>
              ) : (
                myReviews.map((review) => {
                  const canEdit = review.status === 'nouveau' && !review.adminReply;
                  return (
                    <article
                      key={review.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {renderStars(review.rating)}
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${getStatusBadgeClass(
                                review.status
                              )}`}
                            >
                              {getStatusLabel(review.status)}
                            </span>
                            {!review.isPublic && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                                Masqué par l’admin
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            {formatDate(review.createdAt)} · {getCategoryLabel(review.category)}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => handleStartEdit(review)}
                              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                              title="Modifier"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(review.id)}
                            className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 cursor-pointer"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
                        {review.comment}
                      </p>

                      {review.adjustments && (
                        <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900 p-2.5 text-xs text-amber-950 dark:text-amber-200">
                          <span className="font-extrabold block mb-0.5">
                            À ajuster :
                          </span>
                          <span className="whitespace-pre-wrap">{review.adjustments}</span>
                        </div>
                      )}

                      {review.adminReply ? (
                        <div className="rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 p-3 text-xs space-y-1">
                          <span className="font-extrabold text-blue-900 dark:text-blue-300 flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Réponse de l’équipe Kaay Jang
                          </span>
                          <p className="text-blue-950 dark:text-blue-100 whitespace-pre-wrap">
                            {review.adminReply}
                          </p>
                        </div>
                      ) : (
                        <p className="text-[11px] text-slate-400 italic">
                          En attente de réponse de l’administrateur.
                        </p>
                      )}

                      {confirmDeleteId === review.id && (
                        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-rose-800 dark:text-rose-200">
                            Supprimer définitivement ?
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
                            >
                              Annuler
                            </button>
                            <button
                              type="button"
                              disabled={savingAdminId === review.id}
                              onClick={() => void handleDeleteReview(review.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                            >
                              Supprimer
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 4 : ESPACE ADMINISTRATIF (VISIBLE UNIQUEMENT POUR L'ADMIN) */}
          {activeTab === 'admin' && isAdmin && (
            <div className="space-y-4">
              {/* KPI bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                    Total avis
                  </span>
                  <span className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                    {adminReviews.length}
                  </span>
                </div>
                <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 p-3">
                  <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 block">
                    À répondre
                  </span>
                  <span className="text-xl font-black text-amber-900 dark:text-amber-200 tabular-nums">
                    {adminPendingCount}
                  </span>
                </div>
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 p-3">
                  <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 block">
                    Résolus
                  </span>
                  <span className="text-xl font-black text-emerald-900 dark:text-emerald-200 tabular-nums">
                    {adminReviews.filter((r) => r.status === 'resolu').length}
                  </span>
                </div>
                <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 p-3">
                  <span className="text-[11px] font-bold text-blue-800 dark:text-blue-300 block">
                    Note moyenne
                  </span>
                  <span className="text-xl font-black text-blue-900 dark:text-blue-200 tabular-nums">
                    {adminReviews.length > 0
                      ? (
                          adminReviews.reduce((acc, r) => acc + r.rating, 0) /
                          adminReviews.length
                        )
                          .toFixed(1)
                          .replace('.', ',')
                      : '—'}
                  </span>
                </div>
              </div>

              {/* Admin filters + refresh */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={adminStatusFilter}
                    onChange={(e) =>
                      setAdminStatusFilter(e.target.value as 'all' | ReviewStatus)
                    }
                    aria-label="Filtrer par statut"
                    className="min-h-[40px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base text-slate-800 dark:text-slate-100 font-semibold"
                  >
                    <option value="all">Tous les statuts</option>
                    {REVIEW_STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>

                  <select
                    value={adminCategoryFilter}
                    onChange={(e) =>
                      setAdminCategoryFilter(e.target.value as 'all' | ReviewCategory)
                    }
                    aria-label="Filtrer par type"
                    className="min-h-[40px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base text-slate-800 dark:text-slate-100 font-semibold"
                  >
                    <option value="all">Tous les types</option>
                    {REVIEW_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.shortLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => void loadData()}
                  className="min-h-[40px] px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Actualiser</span>
                </button>
              </div>

              {/* Admin review cards with reply composer */}
              {filteredAdminReviews.length === 0 ? (
                <div className="py-10 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-500">
                  Aucun avis ne correspond à ce filtre.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredAdminReviews.map((review) => {
                    const draft = replyDrafts[review.id] ?? '';
                    const isSaving = savingAdminId === review.id;
                    return (
                      <article
                        key={review.id}
                        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-black text-sm text-slate-900 dark:text-white">
                                {review.authorName}
                              </span>
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                                {review.classLevel}
                              </span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${getCategoryBadgeClass(
                                  review.category
                                )}`}
                              >
                                {getCategoryLabel(review.category)}
                              </span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${getStatusBadgeClass(
                                  review.status
                                )}`}
                              >
                                {getStatusLabel(review.status)}
                              </span>
                              {!review.isPublic && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-white">
                                  Masqué
                                </span>
                              )}
                            </div>
                            <div className="mt-1 flex items-center gap-2">
                              {renderStars(review.rating)}
                              <span className="text-[11px] text-slate-400">
                                {formatDate(review.createdAt)}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() =>
                                void handleAdminSave(review, {
                                  isPublic: !review.isPublic,
                                })
                              }
                              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 cursor-pointer"
                              title={
                                review.isPublic ? 'Masquer au public' : 'Rendre visible'
                              }
                            >
                              {review.isPublic ? (
                                <Eye className="w-4 h-4" />
                              ) : (
                                <EyeOff className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => setConfirmDeleteId(review.id)}
                              className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 cursor-pointer"
                              title="Supprimer cet avis"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-slate-800 dark:text-slate-100 whitespace-pre-wrap">
                          {review.comment}
                        </p>

                        {review.adjustments && (
                          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 p-2.5 text-xs text-amber-950 dark:text-amber-200">
                            <span className="font-extrabold block mb-0.5">
                              Ajustement demandé :
                            </span>
                            <span className="whitespace-pre-wrap">{review.adjustments}</span>
                          </div>
                        )}

                        <div className="pt-2 border-t border-slate-100 dark:border-slate-700 space-y-2">
                          <label className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300 block">
                            Votre réponse administrative :
                          </label>
                          <textarea
                            rows={2}
                            maxLength={REVIEW_CONSTRAINTS.ADMIN_REPLY_MAX}
                            value={draft}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({
                                ...prev,
                                [review.id]: e.target.value,
                              }))
                            }
                            placeholder="Écrivez votre réponse officielle à l’élève..."
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-base text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600 resize-y"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              {REVIEW_STATUSES.map((st) => (
                                <button
                                  key={st.value}
                                  type="button"
                                  disabled={isSaving}
                                  onClick={() =>
                                    void handleAdminSave(review, { status: st.value })
                                  }
                                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                                    review.status === st.value
                                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                                  }`}
                                >
                                  {st.label}
                                </button>
                              ))}
                            </div>

                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => void handleAdminSave(review)}
                              className="min-h-[38px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>
                                {isSaving
                                  ? 'Enregistrement...'
                                  : review.adminReply
                                  ? 'Mettre à jour la réponse'
                                  : 'Publier la réponse'}
                              </span>
                            </button>
                          </div>
                        </div>

                        {confirmDeleteId === review.id && (
                          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-2.5 flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-rose-800 dark:text-rose-200">
                              Supprimer définitivement cet avis ?
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-bold cursor-pointer"
                              >
                                Annuler
                              </button>
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() => void handleDeleteReview(review.id)}
                                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold cursor-pointer"
                              >
                                Supprimer
                              </button>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
