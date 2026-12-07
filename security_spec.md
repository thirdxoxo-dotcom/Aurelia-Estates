# Security Specification — Aurelia Estates Firestore Rules

## 1. Data Invariants
1. **No Self-Privilege Escalation**: A newly registered user in `/users/{userId}` may only register with `role == 'client'` (unless verified as the bootstrapped admin email `thirdxoxo@gmail.com` with `email_verified == true`), and users cannot modify their own `role` field. Only an Admin can update roles or write `/admins/{adminId}` and `/agents/{agentId}`.
2. **PII Isolation**: `/users/{userId}` (containing `email`) and `/newsletterSubscribers/{subscriberId}` are strictly readable only by the document owner or verified Admins (`isAdmin()`). Public agent details reside in `/agents/{agentId}` without private emails.
3. **Property Ownership & RBAC**: Only verified Agents (`isAgent()`) or Admins (`isAdmin()`) may create property listings, and only the listing's `agentId` or an Admin may update or delete it. `agentId` and `createdAt` are immutable after creation.
4. **Inquiry & Conversation Scoped Access**: Inquiries (`/inquiries/{inquiryId}`) and conversations (`/conversations/{conversationId}`) may only be read or listed when `resource.data.clientId == request.auth.uid || resource.data.agentId == request.auth.uid || isAdmin()`.
5. **Master Gate on Chat Messages**: Subcollection `/conversations/{conversationId}/messages/{messageId}` performs a `get()` on the parent `/conversations/{conversationId}` document to verify the caller is currently `clientId`, `agentId`, or Admin, and requires `senderId == request.auth.uid`.
6. **Terminal State Locking**: Once an inquiry reaches `status == 'closed'`, non-admin users cannot reopen or modify it.
7. **Server Timestamps & Strict Keys**: All `createdAt` and `updatedAt` timestamps must match `request.time`. All documents enforce `keys().hasAll(...)` and `keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update.

## 2. Dirty Dozen Adversarial Payloads (Must All Fail with PERMISSION_DENIED)
1. **Self-Admin Escalation**: Client creates `/users/{uid}` with `{ role: "admin" }` -> DENIED.
2. **Role Mutation Shadow Update**: Client updates `/users/{uid}` adding `{ role: "agent" }` -> DENIED.
3. **Ghost Field Injection on Property**: Agent creates `/properties/{id}` with extra field `{ isFeaturedOverride: true }` -> DENIED.
4. **Email Spoofing Admin Bypass**: Unverified token (`email_verified: false`) with email `thirdxoxo@gmail.com` attempts admin read on `/newsletterSubscribers` -> DENIED.
5. **PII Blanket Read**: Signed-in User B calls `get(/users/userA)` -> DENIED.
6. **Newsletter Scraping**: Signed-in non-admin calls `list(/newsletterSubscribers)` -> DENIED.
7. **Unscoped Inquiry List**: Signed-in Client B calls `list(/inquiries)` without scoping to own `clientId` -> DENIED.
8. **Spoofed Inquiry Client ID**: Client A creates `/inquiries/{id}` with `{ clientId: "userB" }` -> DENIED.
9. **Closed Inquiry Tampering**: Agent or Client attempts to update `/inquiries/{id}` after `status == "closed"` -> DENIED.
10. **Forged Timestamp**: User creates `/properties/{id}` with client-supplied `createdAt` not equal to `request.time` -> DENIED.
11. **Chat Impersonation**: User C writes to `/conversations/{convId}/messages/{msgId}` where User C is neither `clientId` nor `agentId` -> DENIED.
12. **Resource Exhaustion / ID Poisoning**: User attempts to write a 200-char invalid document ID or 5KB title string -> DENIED.
