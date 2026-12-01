// Each logical screen has one history entry. Returning through an on-screen
// button traverses the same entries as the browser's Back gesture.
const session = Math.random().toString(36).slice(2)
const screens = []
let depth = 0
let returning = false
history.replaceState({session, depth}, '')

export function screen(level, restore) {
  screens[level] = restore
  if (level === depth) return
  if (level < depth) {
    returning = true
    history.go(level - depth)
  } else {
    history.pushState({session, depth: level}, '')
    screens.length = level + 1
  }
  depth = level
}

window.addEventListener('popstate', event => {
  const entry = event.state
  if (entry?.session !== session) return
  const alreadyRendered = returning && entry.depth === depth
  returning = false
  depth = entry.depth
  if (!alreadyRendered) screens[depth]?.()
})
