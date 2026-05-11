export type EditorState = {
  value: string
  cursor: number
}

export type KeyAction =
  | 'line-start'
  | 'line-end'
  | 'kill-line'
  | 'kill-to-end'
  | 'delete-word-back'
  | 'newline'
  | 'history-prev'
  | 'history-next'
  | 'history-search'
  | 'clear-screen'
  | 'interrupt'
  | 'exit-hint'

export function getKeyAction(event: KeyboardEvent): KeyAction | null {
  if (event.ctrlKey && !event.metaKey && !event.altKey) {
    const key = event.key.toLowerCase()
    if (key === 'a') return 'line-start'
    if (key === 'e') return 'line-end'
    if (key === 'u') return 'kill-line'
    if (key === 'k') return 'kill-to-end'
    if (key === 'w') return 'delete-word-back'
    if (key === 'j') return 'newline'
    if (key === 'r') return 'history-search'
    if (key === 'l') return 'clear-screen'
    if (key === 'c') return 'interrupt'
    if (key === 'd') return 'exit-hint'
  }

  if (event.key === 'Enter' && event.shiftKey) return 'newline'
  if (event.key === 'ArrowUp') return 'history-prev'
  if (event.key === 'ArrowDown') return 'history-next'
  return null
}

export function applyEditorAction(state: EditorState, action: KeyAction): EditorState {
  if (action === 'line-start') return { ...state, cursor: 0 }
  if (action === 'line-end') return { ...state, cursor: state.value.length }
  if (action === 'kill-line') return { value: '', cursor: 0 }
  if (action === 'kill-to-end') return { value: state.value.slice(0, state.cursor), cursor: state.cursor }
  if (action === 'delete-word-back') return deletePreviousWord(state)
  if (action === 'newline') {
    return {
      value: `${state.value.slice(0, state.cursor)}\n${state.value.slice(state.cursor)}`,
      cursor: state.cursor + 1,
    }
  }
  return state
}

function deletePreviousWord(state: EditorState): EditorState {
  const beforeCursor = state.value.slice(0, state.cursor)
  const afterCursor = state.value.slice(state.cursor)
  const withoutTrailingWhitespace = beforeCursor.replace(/\s+$/, '')
  const wordStart = withoutTrailingWhitespace.search(/\S+$/)
  const cutIndex = wordStart === -1 ? 0 : wordStart
  return {
    value: beforeCursor.slice(0, cutIndex) + afterCursor,
    cursor: cutIndex,
  }
}
