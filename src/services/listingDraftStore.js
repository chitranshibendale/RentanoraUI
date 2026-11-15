/**
 * Holds an unsubmitted listing while a signed-out seller signs in or signs up.
 * Kept in memory on purpose: photos are File objects that cannot be stored in
 * sessionStorage, and sign-in and sign-up both happen without a page reload.
 */
let listingDraft = null;

export function saveListingDraft(draft) {
    listingDraft = draft;
}

export function getListingDraft() {
    return listingDraft;
}

export function clearListingDraft() {
    listingDraft = null;
}
