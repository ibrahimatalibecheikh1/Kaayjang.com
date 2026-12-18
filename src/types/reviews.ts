export type ReviewCategory = 'avis' | 'ajustement' | 'suggestion' | 'bug';
export type ReviewStatus = 'nouveau' | 'lu' | 'resolu';
export type ReviewClassLevel =
  | '6ème'
  | '5ème'
  | '4ème'
  | '3ème'
  | 'Seconde'
  | 'Première'
  | 'Terminale'
  | 'Parent / Prof'
  | 'Autre';

export const ADMIN_EMAIL = 'ibrahimakane2582447@gmail.com';

export const REVIEW_CONSTRAINTS = {
  AUTHOR_NAME_MIN: 1,
  AUTHOR_NAME_MAX: 60,
  COMMENT_MIN: 3,
  COMMENT_MAX: 1000,
  ADJUSTMENTS_MAX: 600,
  ADMIN_REPLY_MAX: 1000,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
} as const;

export const REVIEW_CATEGORIES: { value: ReviewCategory; label: string; shortLabel: string }[] = [
  { value: 'avis', label: 'Avis général', shortLabel: 'Avis' },
  { value: 'ajustement', label: 'Ce qu’on doit ajuster', shortLabel: 'À ajuster' },
  { value: 'suggestion', label: 'Suggestion / Idée', shortLabel: 'Idée' },
  { value: 'bug', label: 'Signaler un problème', shortLabel: 'Problème' },
];

export const REVIEW_CLASS_LEVELS: ReviewClassLevel[] = [
  '6ème',
  '5ème',
  '4ème',
  '3ème',
  'Seconde',
  'Première',
  'Terminale',
  'Parent / Prof',
  'Autre',
];

export const REVIEW_STATUSES: { value: ReviewStatus; label: string }[] = [
  { value: 'nouveau', label: 'Nouveau' },
  { value: 'lu', label: 'Lu' },
  { value: 'resolu', label: 'Résolu' },
];

export interface ReviewItem {
  id: string;
  authorUid: string;
  authorName: string;
  rating: number;
  category: ReviewCategory;
  classLevel: ReviewClassLevel;
  comment: string;
  adjustments: string;
  status: ReviewStatus;
  isPublic: boolean;
  adminReply?: string;
  adminRepliedAt?: Date | null;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}
