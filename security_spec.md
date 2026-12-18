# LIKAH Design Studio — Firestore Security Specification

## 1. Data Invariants
1. **Default Deny**: Any unmatched path is strictly denied for all reads and writes.
2. **Public Content Isolation**: Unauthenticated visitors may only `get` or `list` documents in `projects`, `services`, `gallery`, `journal`, and `testimonials` where `resource.data.published == true`, and may `get` only `settings/studio`. Drafts and unpublished items are strictly invisible to non-admins.
3. **Zero Public Mutations on Editorial Content**: Only verified administrators (`email_verified == true` and either bootstrapped admin email or presence in `/admins/{uid}`) may create, update, or delete editorial collections or settings.
4. **PII Isolation**:
   - `/users/{userId}` contains personal emails and is readable/writable only by the verified owner (`request.auth.uid == userId`) or an admin. Users cannot self-assign `role` or `isAdmin` fields (strict `hasOnly` schema enforcement).
   - `/enquiries/{enquiryId}` contains client PII (`name`, `email`, `phone`, `message`). Public visitors may ONLY `create` a validated document with `status == 'new'` and `notes == ''`. All `get`, `list`, `update`, and `delete` operations on enquiries are restricted exclusively to `isAdmin()`.
5. **Temporal Integrity & Immutability**: All `create` operations require `incoming().createdAt == request.time` and `incoming().updatedAt == request.time`. All `update` operations require `incoming().createdAt == existing().createdAt` and `incoming().updatedAt == request.time`.
6. **Bounded Resource Sizes**: Every string field has strict `.size()` caps and every array (`galleryImages <= 20`, `deliverables <= 12`) has strict upper bounds to prevent Denial-of-Wallet attacks.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Shadow Field Injection on Enquiry Create**: `{ "name": "Attacker", "email": "a@b.com", "phone": "123", "projectType": "Architecture", "budget": "", "location": "Kochi", "message": "Valid message body", "status": "new", "notes": "", "isAdmin": true }`
2. **Pre-Approved Status Injection on Enquiry Create**: Public visitor submits `status: "contacted"` or non-empty `notes: "Approved"`.
3. **Client Timestamp Forgery**: Creating a project or enquiry with a forged `createdAt` not equal to `request.time`.
4. **Unauthenticated Draft Scraping**: Listing `/projects` without `where('published', '==', true)` or attempting `get` on an unpublished draft project.
5. **PII Scraping on Enquiries**: Authenticated non-admin attempting `get` or `list` on `/enquiries`.
6. **Cross-User Profile Read**: Authenticated non-admin User A attempting `get` on `/users/userB`.
7. **Self-Privilege Escalation**: Non-admin attempting `create` on `/admins/{uid}` or injecting `role: "admin"` into `/users/{uid}`.
8. **Email Spoofing Without Verification**: User with admin email string but `request.auth.token.email_verified == false`.
9. **ID Poisoning**: Creating a document with a 300-character or special-character document ID failing `isValidId()`.
10. **Denial-of-Wallet String Overflow**: Submitting an enquiry `message` exceeding 3000 characters or `name` exceeding 120 characters.
11. **Unbounded Array Poisoning**: Updating a project with > 20 `galleryImages` or non-string first array element.
12. **Immutable Field Tampering**: Updating a project or enquiry while mutating `createdAt` or `uid`.
