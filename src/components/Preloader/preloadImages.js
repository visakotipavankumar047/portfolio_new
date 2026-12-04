export function preloadImages(sources, { signal, onProgress }) {
  return new Promise(resolve => {
    if (signal.aborted || sources.length === 0) {
      resolve()
      return
    }

    let completed = 0
    let finished = false
    const images = sources.map(() => new Image())
    const timeout = setTimeout(finish, 10000)

    function finish() {
      if (finished) return
      finished = true
      clearTimeout(timeout)
      signal.removeEventListener('abort', finish)
      images.forEach(image => { image.onload = null; image.onerror = null })
      resolve()
    }

    function settle() {
      if (finished) return
      completed += 1
      onProgress(completed / sources.length)
      if (completed === sources.length) finish()
    }

    signal.addEventListener('abort', finish, { once: true })
    images.forEach((image, index) => {
      image.onload = async () => {
        image.onload = null
        image.onerror = null
        // Decode before revealing so large artwork doesn't flash in afterwards.
        try { await image.decode() } catch { /* A failed decode must not block entry. */ }
        settle()
      }
      image.onerror = () => {
        image.onload = null
        image.onerror = null
        settle()
      }
      image.src = sources[index]
    })
  })
}
