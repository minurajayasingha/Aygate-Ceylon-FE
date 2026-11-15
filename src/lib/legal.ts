import { useSyncExternalStore } from 'react'

// Which legal popup is open. Kept outside the URL so opening it doesn't remount the page behind.
export type LegalDoc = 'terms' | 'privacy'

let open: LegalDoc | null = null
const listeners = new Set<() => void>()
const set = (doc: LegalDoc | null) => {
  open = doc
  listeners.forEach((l) => l())
}

export const openLegal = (doc: LegalDoc) => set(doc)
export const closeLegal = () => set(null)
export const useLegal = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => open,
  )
