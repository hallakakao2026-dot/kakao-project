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

// Safari owns the outer edge. Just inside it, provide the same gesture for
// embedded browsers that deliver touches to the page.
let swipe
document.addEventListener('touchstart', event => {
  swipe = null
  const touch = event.touches[0]
  if (!depth || returning || event.touches.length !== 1 || touch.clientX > 54) return
  if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return
  swipe = {x: touch.clientX, y: touch.clientY, depth, claimed: false}
}, {passive: true})

document.addEventListener('touchmove', event => {
  if (!swipe) return
  const touch = event.touches[0]
  const dx = touch.clientX - swipe.x
  const dy = Math.abs(touch.clientY - swipe.y)
  if (event.touches.length !== 1 || !event.cancelable || dy > Math.max(12, dx * 0.6) || dx < -8) {
    swipe = null
  } else if (dx > 10) {
    event.preventDefault()
    swipe.claimed = true
  }
}, {passive: false})

document.addEventListener('touchcancel', () => { swipe = null })
document.addEventListener('touchend', event => {
  const start = swipe
  swipe = null
  if (!start?.claimed || start.depth !== depth || returning || !event.cancelable) return
  const touch = event.changedTouches[0]
  if (touch.clientX - start.x < 64 || Math.abs(touch.clientY - start.y) > (touch.clientX - start.x) * 0.6) return
  event.preventDefault()
  history.back()
}, {passive: false})
