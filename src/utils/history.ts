export function previousHistoryIndex(current: number | null, length: number) {
  if (length === 0) return null
  if (current === null) return length - 1
  return Math.max(0, current - 1)
}

export function nextHistoryIndex(current: number | null, length: number) {
  if (length === 0 || current === null) return null
  const next = current + 1
  return next >= length ? null : next
}

export function searchHistory(history: string[], query: string) {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return history.slice().reverse()
  return history.filter((item) => item.toLowerCase().includes(normalized)).reverse()
}
