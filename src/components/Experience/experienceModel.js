import { experiencePage } from '../../constants/experiencedetails.js'

export const career = experiencePage.experiences
export const journey = [...career].reverse()

export function chapterProgress(id) {
  const index = journey.findIndex(experience => experience.id === id)
  return index < 0 ? 0 : index / (journey.length - 1)
}

export function journeyFrame(progress, width) {
  const value = Math.max(0, Math.min(1, progress))
  return {
    x: (value - 1) * width * (journey.length - 1),
    activeIndex: Math.round(value * (journey.length - 1)),
    carTravel: value * 40,
    wheelTurn: value * 1440,
    roadOffset: 0 - value * 1200,
  }
}

export const rainDrops = Array.from({ length: 56 }, (_, index) => ({
  left: (index * 37 + 13) % 101,
  delay: -(index * 0.173 % 3),
  duration: 1.1 + index % 9 * 0.19,
  width: 1.2 + index % 3 * 0.4,
  height: 4 + index % 4 * 1.5,
}))
