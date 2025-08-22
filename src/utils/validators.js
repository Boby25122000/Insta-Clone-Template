export function isNonEmpty(s) { return !!s && s.trim().length > 0 }
export function isUsername(s) { return /^[a-zA-Z0-9_]{3,16}$/.test(s || '') }
export function isStrongPassword(s) { return (s || '').length >= 4 }