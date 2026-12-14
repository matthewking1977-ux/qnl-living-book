/**
 * Header and book search open Concept 1's results page, so both concepts show search the
 * way the bid describes it: two labelled groups ("On qnl.qa" and "In the collections"),
 * each ranked by its own engine, never one merged list.
 */
export const RESULTS_ORIGIN = 'https://qnl-search-first.vercel.app'

export const resultsAction = (lang: 'en' | 'ar') => `${RESULTS_ORIGIN}${lang === 'ar' ? '/ar' : ''}/search`

/** Filter chips → Concept 1's type filter (each opens its own group). */
export const FILTER_TYPE: Record<string, string> = {
  filterBooks: 'books',
  filterResearch: 'research',
  filterEvents: 'events',
  filterHeritage: 'heritage',
}

/** Stop an empty search from submitting. */
export const requireQuery = (e: { currentTarget: HTMLFormElement; preventDefault(): void }) => {
  const q = (e.currentTarget.elements.namedItem('q') as HTMLInputElement | null)?.value.trim()
  if (!q) e.preventDefault()
}
