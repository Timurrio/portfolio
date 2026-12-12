// Keeps a reference to every preloaded image so the browser holds on to the
// decoded bitmap, and so each src is only fetched once.
const cache = new Map<string, HTMLImageElement>()

export function preloadImages(srcs: string[]) {
  srcs.forEach((src) => {
    if (cache.has(src)) return
    const img = new Image()
    img.src = src
    cache.set(src, img)
    // Decode off the main thread so the <img> paints instantly when mounted.
    img.decode().catch(() => {
      // Failed load/decode: drop it so a later call can retry.
      cache.delete(src)
    })
  })
}

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void) => number
  cancelIdleCallback?: (id: number) => void
}

// Runs `cb` when the browser is idle (falls back to a timeout on Safari).
export function onIdle(cb: () => void): () => void {
  const w = window as IdleWindow
  if (w.requestIdleCallback && w.cancelIdleCallback) {
    const id = w.requestIdleCallback(cb)
    return () => w.cancelIdleCallback!(id)
  }
  const id = window.setTimeout(cb, 1500)
  return () => window.clearTimeout(id)
}
