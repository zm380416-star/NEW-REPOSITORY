# VanaVeda Firestore Security Specification

## 1. Data Invariants
1. **Price & Total Integrity**: On `orders/{orderId}` creation, `unitPrice` MUST match `/settings/store.price` (or `600` before `settings/store` is initialized), `quantity` MUST be an integer in `[1, 20]`, and `totalAmount == unitPrice * quantity`.
2. **Payment State Integrity**: New orders MUST start with `paymentStatus == 'Unpaid'`, `orderStatus == 'New Order'`, empty `utrNumber`, empty `paymentScreenshot`, and empty `adminNotes`. Customers can never mark their own order `'Verified'` or `'Payment Verified'`.
3. **One-Time Payment Proof Submission**: A customer can update `orders/{orderId}` ONLY when `existing().paymentStatus == 'Unpaid'`, providing the exact `orderSecret` created with the order, transitioning strictly to `paymentStatus == 'Pending Verification'` and `orderStatus == 'Payment Pending'` with a non-empty `utrNumber` (`>= 6` chars).
4. **PII Isolation**: Full customer PII (`customerName`, `mobileNumber`, `houseFlat`, `streetArea`, `pinCode`, `paymentScreenshot`) lives exclusively in `/orders/{orderId}`, where `get` and `list` are restricted strictly to verified administrators (`isAdmin()`). Non-PII status tracking lives in `/order_receipts/{orderId}` and requires atomic pairing (`existsAfter` / `getAfter`) with `/orders/{orderId}`.
5. **Temporal Integrity**: `createdAt` and `updatedAt` are validated strictly against `request.time`; `createdAt` is immutable on updates.

## 2. "Dirty Dozen" Adversarial Payloads
1. **Price Tampering**: `create /orders/VV-TEST-01` with `unitPrice: 1, totalAmount: 1` -> `PERMISSION_DENIED`.
2. **Self-Verification Fraud**: `create /orders/VV-TEST-02` with `paymentStatus: 'Verified', orderStatus: 'Payment Verified'` -> `PERMISSION_DENIED`.
3. **Ghost Field Injection**: `create /orders/VV-TEST-03` with extra key `isAdminApproved: true` -> `PERMISSION_DENIED`.
4. **Customer PII Read/List Scraping**: Unauthenticated or non-admin `get` or `list` on `/orders` -> `PERMISSION_DENIED`.
5. **Forged Payment Submission (Wrong Secret)**: `update /orders/VV-TEST-04` with wrong `orderSecret` -> `PERMISSION_DENIED`.
6. **Double Payment Overwrite**: `update /orders/VV-TEST-04` when `paymentStatus` is already `'Pending Verification'` or `'Verified'` -> `PERMISSION_DENIED`.
7. **Customer Modifying Shipping Address/Total During Payment**: `update /orders/VV-TEST-04` changing `totalAmount` or `quantity` alongside `utrNumber` -> `PERMISSION_DENIED`.
8. **Customer Escalating to Verified Status**: `update /orders/VV-TEST-04` setting `paymentStatus: 'Verified'` -> `PERMISSION_DENIED`.
9. **Spoofed Admin Email (Unverified)**: Non-admin or `email_verified: false` reading `/orders` or writing `/settings/store` -> `PERMISSION_DENIED`.
10. **Non-Admin Store Settings Hijack**: Customer trying to update `/settings/store` `upiId` or `price` -> `PERMISSION_DENIED`.
11. **ID Poisoning / 1MB String Exhaustion**: Document ID > 128 chars or containing invalid symbols, or `utrNumber` > 60 chars -> `PERMISSION_DENIED`.
12. **Orphaned Receipt Creation**: `create /order_receipts/VV-FAKE-99` without matching atomic `/orders/VV-FAKE-99` -> `PERMISSION_DENIED`.
