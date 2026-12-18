# Security Spec — Kaay Jang (Avis, Notes & Réponses Administratives)

## 1. Data Invariants
1. Un avis (`/reviews/{reviewId}`) ne peut être créé que par un utilisateur authentifié avec email vérifié (`request.auth != null && request.auth.token.email_verified == true`), avec `authorUid == request.auth.uid`.
2. Aucune donnée personnelle sensible (email, téléphone, adresse) n'est stockée dans `/reviews/{reviewId}`.
3. À la création d'un avis : `status` doit être `'nouveau'`, `isPublic` doit être `true`, les champs `adminReply` et `adminRepliedAt` sont interdits, et `createdAt == request.time && updatedAt == request.time`.
4. `rating` est strictement un entier entre `1` et `5` inclus.
5. `authorUid` et `createdAt` sont immuables après création.
6. Seul l'administrateur (`ibrahimakane2582447@gmail.com` avec `email_verified == true` ou présence dans `/admins/{uid}`) peut écrire `adminReply`, `adminRepliedAt`, modifier `status` (`nouveau` -> `lu` / `resolu`) ou modifier `isPublic`.
7. L'auteur peut modifier son propre avis uniquement tant que `status == 'nouveau'` et sans `adminReply`.
8. Tous les IDs respectent `^[a-zA-Z0-9_\-]+$` et longueur `<= 128`.
9. Tous les champs texte ont une contrainte stricte `.size()`.
10. La collection `/admins/{adminUid}` est interdite en écriture client et uniquement lisible par le propriétaire du document (`request.auth.uid == adminUid`).

## 2. "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing (create)**: `{ authorUid: "victim_uid", ... }` by attacker -> `PERMISSION_DENIED`.
2. **Self-Admin Reply (create)**: `{ adminReply: "Fake official reply", status: "resolu", ... }` by student -> `PERMISSION_DENIED`.
3. **Ghost / Shadow Field (create)**: `{ ..., isVerified: true }` -> `PERMISSION_DENIED`.
4. **Email Unverified Admin Spoof**: `auth.token.email == "ibrahimakane2582447@gmail.com"` with `email_verified: false` attempting reply -> `PERMISSION_DENIED`.
5. **Rating Out of Range**: `{ rating: 99 }` or `{ rating: 0 }` or `{ rating: "5" }` -> `PERMISSION_DENIED`.
6. **1MB Comment Poisoning**: `{ comment: "a".repeat(2000) }` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Creating `/reviews/bad$id!!` or 200-char ID -> `PERMISSION_DENIED`.
8. **Fake Client Timestamp**: `{ createdAt: new Date("2020-01-01") }` -> `PERMISSION_DENIED`.
9. **Owner Escalation (update)**: Student updates own review with `{ status: "resolu" }` or `{ adminReply: "ok" }` or `{ isPublic: false }` -> `PERMISSION_DENIED`.
10. **Owner Immutable Tamper**: Student changes `authorUid` or `createdAt` during update -> `PERMISSION_DENIED`.
11. **Edit After Admin Reply**: Student tries to modify `comment` once `adminReply` exists or `status != 'nouveau'` -> `PERMISSION_DENIED`.
12. **Hidden Review Scrape**: Non-admin queries or gets a document where `isPublic == false` and `authorUid != request.auth.uid` -> `PERMISSION_DENIED`.
