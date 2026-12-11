# CareerPilot Firestore Security Specification

## 1. Data Invariants
1. **Strict Owner Isolation (PII & Progress)**: A student document under `/users/{userId}` and every subcollection under `/users/{userId}/*` may only be read (`get`), created, or updated by the authenticated user whose `request.auth.uid == userId` (with read-only admin access restricted to verified admins; users cannot read, update, or delete another user's profile).
2. **No Self-Assigned Roles**: Client writes to `/users/{userId}` cannot include `role`, `isAdmin`, or any unapproved shadow field (`keys().hasOnly(...)`). Admin privileges are verified solely from `/admins/{uid}` or the bootstrapped admin email (`mkrishnan0708@gmail.com`) with `email_verified == true`.
3. **Master Gate Sync**: Every subcollection under `/users/{userId}` (`topicProgress`, `projectProgress`, `learningPreferences`, `studyLogs`) verifies that the parent `/users/{userId}` document exists and its `uid` equals `request.auth.uid`.
4. **Immutable Ownership & Timestamps**: `uid` and `createdAt` cannot be modified after creation. All `createdAt` / `updatedAt` fields must equal `request.time`.
5. **Bounded Strings & Arrays**: Every document ID matches `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), every string has explicit `.size()` bounds, and every array has explicit `.size()` bounds plus element type checks.
6. **Terminal/Admin Control**: `curriculumReviews/{domainId}` may only be created, updated, or deleted by verified admins, and read only by authenticated users (`get` / `list` bounded to published status for students).

## 2. Dirty Dozen Adversarial Payloads (Must Return `PERMISSION_DENIED`)
1. **Shadow Field Injection on Profile Create**: `{ uid, fullName, email, activeDomainId, weeklyStudyTargetHours, createdAt, updatedAt, isAdmin: true }` -> Rejected by `hasOnly(...)`.
2. **Identity Spoofing on Profile Create**: `{ uid: "other-user", ... }` under `/users/attacker` -> Rejected by `data.uid == request.auth.uid && data.uid == userId`.
3. **Unauthenticated Profile Read**: Request without `request.auth` attempting `get(/users/{uid})` -> Rejected by `isOwner(userId)` and `isAdmin()`.
4. **Blanket Cross-User Profile Read**: User A requesting `get(/users/userB)` -> Rejected by `isOwner(userId)`.
5. **Cross-User List Query**: User A attempting `list` on `/users` or `/users/userB/topicProgress` -> Rejected (`allow list: if false` on `/users`, owner-gated on subcollections).
6. **Client Timestamp Forgery**: Creating `/users/{uid}` with `createdAt: "2020-01-01T00:00:00Z"` instead of `serverTimestamp()` -> Rejected by `incoming().createdAt == request.time`.
7. **Immutable Field Mutation**: Updating `/users/{uid}` changing `createdAt` or `uid` -> Rejected by `incoming().uid == existing().uid && incoming().createdAt == existing().createdAt`.
8. **ID Poisoning**: Writing `/users/{uid}/topicProgress/invalid$id!withspaces` -> Rejected by `isValidId(topicId)`.
9. **Denial of Wallet Oversized String**: Writing `fullName` of 500 characters -> Rejected by `data.fullName.size() <= 100`.
10. **Array Type Poisoning**: Writing `interests: [12345]` -> Rejected by `data.interests[0] is string`.
11. **Non-Admin Curriculum Mutation**: Regular student attempting to write `/curriculumReviews/full-stack-web` -> Rejected by `isAdmin()`.
12. **Admin Email Spoof without Verification**: Attacker with unverified `mkrishnan0708@gmail.com` token attempting admin write -> Rejected by `request.auth.token.email_verified == true`.
