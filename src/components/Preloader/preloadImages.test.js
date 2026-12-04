import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import { preloadImages } from './preloadImages.js'

const originalImage = globalThis.Image
let images

beforeEach(() => {
  images = []
  globalThis.Image = class {
    constructor() { images.push(this) }
    decode() { return Promise.resolve() }
  }
})
afterEach(() => {
  if (originalImage === undefined) delete globalThis.Image
  else globalThis.Image = originalImage
})

test('successful and failed images both advance progress and release the loader', async () => {
  const progress = []
  const controller = new AbortController()
  const ready = preloadImages(['/skyline.png', '/car.png'], {
    signal: controller.signal, onProgress: value => progress.push(value),
  })
  assert.equal(images[0].src, '/skyline.png')
  await images[0].onload()
  assert.deepEqual(progress, [0.5])
  images[1].onerror()
  await ready
  assert.deepEqual(progress, [0.5, 1])
  assert.ok(images.every(image => image.onload === null && image.onerror === null))
})

test('a failed decode cannot strand the loading screen', async () => {
  const controller = new AbortController()
  let progress = 0
  const ready = preloadImages(['/car.png'], { signal: controller.signal, onProgress: value => { progress = value } })
  images[0].decode = () => Promise.reject(new Error('decode failed'))
  await images[0].onload()
  await ready
  assert.equal(progress, 1)
})

test('unmounting cancels callbacks, including an in-flight decode', async () => {
  const controller = new AbortController()
  const progress = []
  const ready = preloadImages(['/car.png'], { signal: controller.signal, onProgress: value => progress.push(value) })
  let finishDecode
  images[0].decode = () => new Promise(resolve => { finishDecode = resolve })
  const loading = images[0].onload()
  controller.abort()
  await ready
  finishDecode()
  await loading
  assert.deepEqual(progress, [])
  assert.equal(images[0].onerror, null)
})

test('a stalled request releases the loader after ten seconds', async context => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const controller = new AbortController()
  const ready = preloadImages(['/stalled.png'], { signal: controller.signal, onProgress: () => {} })
  context.mock.timers.tick(10000)
  await ready
  assert.equal(images[0].onload, null)
  assert.equal(images[0].onerror, null)
})

test('an already cancelled load creates no image requests', async () => {
  const controller = new AbortController()
  controller.abort()
  await preloadImages(['/car.png'], { signal: controller.signal, onProgress: () => assert.fail('Unexpected update') })
  assert.equal(images.length, 0)
})
