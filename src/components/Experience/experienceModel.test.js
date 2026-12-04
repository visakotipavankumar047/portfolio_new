import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { career, chapterProgress, journey, journeyFrame, rainDrops } from './experienceModel.js'

test('all four career checkpoints merge the detailed data without losing responsibilities', () => {
  assert.equal(career.length, 4)
  assert.equal(new Set(career.map(experience => experience.id)).size, 4)
  for (const experience of career) {
    for (const field of ['company', 'role', 'startDate', 'endDate', 'overview', 'projectName', 'projectDescription', 'quote']) {
      assert.ok(experience[field]?.length, `${experience.id} is missing ${field}`)
    }
    assert.ok(experience.responsibilities.length >= 3)
    assert.ok(experience.keyAreas.length >= 9)
  }
})

test('the driving journey runs from the earliest internship to the most recent role', () => {
  assert.deepEqual(journey.map(experience => experience.id), ['exp-004', 'exp-003', 'exp-002', 'exp-001'])
  assert.equal(chapterProgress(journey[0].id), 0)
  assert.equal(chapterProgress(journey.at(-1).id), 1)
  assert.equal(chapterProgress('missing'), 0)
  const progress = journey.map(experience => chapterProgress(experience.id))
  assert.ok(progress.every((value, index) => !index || value > progress[index - 1]))
})

test('horizontal scrolling brings every role to the center in chronological order', () => {
  for (const width of [320, 768, 1440]) {
    const distance = width * (journey.length - 1)
    journey.forEach((experience, index) => {
      const progress = index / (journey.length - 1)
      const frame = journeyFrame(progress, width)
      assert.equal(frame.activeIndex, index)
      const initialCardLeft = (journey.length - 1 - index) * width
      assert.ok(Math.abs(initialCardLeft + frame.x) < 0.00001, `${experience.id} did not reach the viewport`)
    })
    assert.equal(journeyFrame(0, width).x, -distance)
    assert.equal(journeyFrame(1, width).x, 0)
    assert.ok(journeyFrame(0.75, width).x > journeyFrame(0.25, width).x)
  }
})

test('car travel and wheel rotation are bounded and reverse when scrolling back', () => {
  const start = journeyFrame(0, 1000), end = journeyFrame(1, 1000)
  assert.equal(start.carTravel, 0)
  assert.equal(end.carTravel, 40)
  assert.equal(start.wheelTurn, 0)
  assert.equal(end.wheelTurn, 1440)
  assert.equal(end.roadOffset, -1200)
  assert.deepEqual(journeyFrame(-2, 1000), start)
  assert.deepEqual(journeyFrame(4, 1000), end)
  const earlier = journeyFrame(0.25, 1000), later = journeyFrame(0.75, 1000)
  assert.ok(later.carTravel > earlier.carTravel)
  assert.ok(later.wheelTurn > earlier.wheelTurn)
  assert.ok(later.roadOffset < earlier.roadOffset)
})

test('rain consists of small staggered drops with distinct positions and fall times', () => {
  assert.equal(rainDrops.length, 56)
  assert.ok(new Set(rainDrops.map(drop => drop.left)).size > 40)
  assert.ok(new Set(rainDrops.map(drop => drop.duration)).size > 4)
  for (const drop of rainDrops) {
    assert.ok(drop.left >= 0 && drop.left <= 100)
    assert.ok(drop.width > 0 && drop.width <= 2)
    assert.ok(drop.height >= 4 && drop.height < 10)
    assert.ok(drop.duration > 1 && drop.duration < 3)
    assert.ok(drop.delay <= 0)
  }
})

test('the palm artwork is a valid local PNG', () => {
  const image = readFileSync('public/images/vice-city/palm.png')
  assert.deepEqual([...image.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10])
  assert.ok(image.readUInt32BE(16) > 0)
  assert.ok(image.readUInt32BE(20) > 0)
})
