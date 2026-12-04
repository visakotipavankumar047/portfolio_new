import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { test } from 'node:test'
import { constrainCamera, districtCamera, routePath, skillDistricts, technologyAssets } from './skillsModel.js'

test('all 26 skill entries have local, valid logo or discipline artwork', () => {
  assert.equal(skillDistricts.reduce((count, district) => count + district.technologies.length, 0), 26)
  assert.ok(skillDistricts.find(district => district.id === 'design').technologies.includes('Sketch'))
  for (const district of skillDistricts) {
    for (const technology of district.technologies) {
      const asset = technologyAssets[technology]
      assert.ok(asset, `Missing logo definition for ${technology}`)
      const path = `public/images/skills/${asset.file}`
      assert.ok(existsSync(path), `Missing image: ${path}`)
      const content = readFileSync(path)
      if (asset.file.endsWith('.svg')) assert.match(content.toString(), /<svg/)
      else assert.equal(content.subarray(1, 4).toString(), 'PNG')
    }
  }
})

test('waypoints end at their skill markers and stay inside the map', () => {
  assert.equal(skillDistricts.length, 5)
  for (const district of skillDistricts) {
    assert.ok(district.x > 0 && district.x < 100 && district.y > 0 && district.y < 100)
    const [endX, endY] = district.route.at(-1)
    assert.ok(Math.abs(endX / 10 - district.x) < 0.01)
    assert.ok(Math.abs(endY / 6.67 - district.y) < 0.01)
    for (const [x, y] of district.route) assert.ok(x >= 0 && x <= 1000 && y >= 0 && y <= 667)
    assert.match(routePath(district.route), /^M[\d.,]+ L/)
  }
})

test('a fully zoomed-out map cannot be dragged away from the viewport', () => {
  const camera = constrainCamera({ scale: 0.5, x: 800, y: -600 }, 800, 600)
  assert.equal(camera.scale, 1)
  assert.ok(camera.x === 0 && camera.y === 0)
})

test('zoom and pan are bounded at all supported viewport sizes', () => {
  for (const [width, height] of [[360, 448], [850, 704], [1400, 900]]) {
    for (const scale of [1, 1.4, 2, 7]) {
      const camera = constrainCamera({ scale, x: 10000, y: -10000 }, width, height)
      assert.ok(camera.scale >= 1 && camera.scale <= 2.5)
      assert.ok(Math.abs(camera.x) <= width * (camera.scale - 1) / 2)
      assert.ok(Math.abs(camera.y) <= height * (camera.scale - 1) / 2)
      for (const district of skillDistricts) {
        const focus = districtCamera(district, width, height, scale)
        const markerX = width / 2 + (district.x / 100 - 0.5) * width * focus.scale + focus.x
        const markerY = height / 2 + (district.y / 100 - 0.5) * height * focus.scale + focus.y
        assert.ok(markerX >= 0 && markerX <= width, `Marker left viewport: ${district.id}`)
        assert.ok(markerY >= 0 && markerY <= height, `Marker left viewport: ${district.id}`)
      }
    }
  }
})
