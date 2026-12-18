import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  ADMIN_EMAIL,
  REVIEW_CONSTRAINTS,
  type ReviewCategory,
  type ReviewClassLevel,
  type ReviewItem,
  type ReviewStatus,
} from '../types/reviews';

const REVIEWS_COLLECTION = 'reviews';
const ADMINS_COLLECTION = 'admins';

function toDate(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return null;
}

function mapReviewDoc(id: string, data: Record<string, unknown>): ReviewItem {
  return {
    id,
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
    authorName: typeof data.authorName === 'string' ? data.authorName : 'Élève',
    rating: typeof data.rating === 'number' ? data.rating : 5,
    category: (data.category as ReviewCategory) || 'avis',
    classLevel: (data.classLevel as ReviewClassLevel) || 'Autre',
    comment: typeof data.comment === 'string' ? data.comment : '',
    adjustments: typeof data.adjustments === 'string' ? data.adjustments : '',
    status: (data.status as ReviewStatus) || 'nouveau',
    isPublic: data.isPublic !== false,
    adminReply: typeof data.adminReply === 'string' ? data.adminReply : undefined,
    adminRepliedAt: toDate(data.adminRepliedAt),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

function sortByNewest(items: ReviewItem[]): ReviewItem[] {
  return items.sort((a, b) => {
    const tA = a.createdAt ? a.createdAt.getTime() : 0;
    const tB = b.createdAt ? b.createdAt.getTime() : 0;
    return tB - tA;
  });
}

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email === ADMIN_EMAIL) return true;

  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function listPublicReviews(maxCount = 80): Promise<ReviewItem[]> {
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      where('isPublic', '==', true),
      limit(maxCount)
    );
    const snapshot = await getDocs(q);
    return sortByNewest(
      snapshot.docs.map((d) => mapReviewDoc(d.id, d.data() as Record<string, unknown>))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export async function listMyReviews(uid: string, maxCount = 30): Promise<ReviewItem[]> {
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      where('authorUid', '==', uid),
      limit(maxCount)
    );
    const snapshot = await getDocs(q);
    return sortByNewest(
      snapshot.docs.map((d) => mapReviewDoc(d.id, d.data() as Record<string, unknown>))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export async function listAllReviewsForAdmin(maxCount = 100): Promise<ReviewItem[]> {
  try {
    const q = query(
      collection(db, REVIEWS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(maxCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) =>
      mapReviewDoc(d.id, d.data() as Record<string, unknown>)
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
  }
}

export interface ReviewFormPayload {
  authorName: string;
  rating: number;
  category: ReviewCategory;
  classLevel: ReviewClassLevel;
  comment: string;
  adjustments: string;
}

function sanitizeReviewPayload(payload: ReviewFormPayload) {
  const authorName = payload.authorName
    .trim()
    .slice(0, REVIEW_CONSTRAINTS.AUTHOR_NAME_MAX);
  const comment = payload.comment
    .trim()
    .slice(0, REVIEW_CONSTRAINTS.COMMENT_MAX);
  const adjustments = payload.adjustments
    .trim()
    .slice(0, REVIEW_CONSTRAINTS.ADJUSTMENTS_MAX);
  const rating = Math.min(5, Math.max(1, Math.round(payload.rating)));

  if (authorName.length < REVIEW_CONSTRAINTS.AUTHOR_NAME_MIN) {
    throw new Error('Veuillez indiquer un prénom ou pseudonyme.');
  }
  if (comment.length < REVIEW_CONSTRAINTS.COMMENT_MIN) {
    throw new Error('Veuillez écrire un avis d’au moins 3 caractères.');
  }

  return {
    authorName,
    rating,
    category: payload.category,
    classLevel: payload.classLevel,
    comment,
    adjustments,
  };
}

export async function submitReview(
  user: User,
  payload: ReviewFormPayload
): Promise<string> {
  const clean = sanitizeReviewPayload(payload);
  const newRef = doc(collection(db, REVIEWS_COLLECTION));

  try {
    await setDoc(newRef, {
      authorUid: user.uid,
      authorName: clean.authorName,
      rating: clean.rating,
      category: clean.category,
      classLevel: clean.classLevel,
      comment: clean.comment,
      adjustments: clean.adjustments,
      status: 'nouveau',
      isPublic: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${REVIEWS_COLLECTION}/${newRef.id}`);
  }
}

export async function updateOwnReview(
  reviewId: string,
  payload: ReviewFormPayload
): Promise<void> {
  const clean = sanitizeReviewPayload(payload);
  const path = `${REVIEWS_COLLECTION}/${reviewId}`;

  try {
    await updateDoc(doc(db, REVIEWS_COLLECTION, reviewId), {
      authorName: clean.authorName,
      rating: clean.rating,
      category: clean.category,
      classLevel: clean.classLevel,
      comment: clean.comment,
      adjustments: clean.adjustments,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export interface AdminUpdatePayload {
  adminReply: string;
  status: ReviewStatus;
  isPublic: boolean;
  hadExistingReply: boolean;
}

export async function adminUpdateReview(
  reviewId: string,
  payload: AdminUpdatePayload
): Promise<void> {
  const path = `${REVIEWS_COLLECTION}/${reviewId}`;
  const trimmedReply = payload.adminReply
    .trim()
    .slice(0, REVIEW_CONSTRAINTS.ADMIN_REPLY_MAX);

  const updates: Record<string, unknown> = {
    status: payload.status,
    isPublic: payload.isPublic,
    updatedAt: serverTimestamp(),
  };

  if (trimmedReply.length > 0) {
    updates.adminReply = trimmedReply;
    updates.adminRepliedAt = serverTimestamp();
  } else if (payload.hadExistingReply) {
    updates.adminReply = deleteField();
    updates.adminRepliedAt = deleteField();
  }

  try {
    await updateDoc(doc(db, REVIEWS_COLLECTION, reviewId), updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeReview(reviewId: string): Promise<void> {
  const path = `${REVIEWS_COLLECTION}/${reviewId}`;
  try {
    await deleteDoc(doc(db, REVIEWS_COLLECTION, reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
