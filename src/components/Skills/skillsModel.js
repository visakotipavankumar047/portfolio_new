import { skills } from '../../constants/skills.js'

export const technologyAssets = {
  React: { file: 'react.svg' },
  'Next.js': { file: 'nextjs.svg' },
  TypeScript: { file: 'typescript.svg' },
  JavaScript: { file: 'javascript.svg' },
  'Tailwind CSS': { file: 'tailwindcss.svg' },
  'Three.js': { file: 'threejs.svg' },
  GSAP: { file: 'gsap.svg' },
  Figma: { file: 'figma.svg' },
  Sketch: { file: 'sketch.png' },
  'UI/UX Design': { file: 'uiux.svg', concept: true },
  Prototyping: { file: 'prototyping.svg', concept: true },
  'Design Systems': { file: 'designsystems.svg', concept: true },
  'Node.js': { file: 'nodejs.svg' },
  'Spring Boot': { file: 'springboot.svg' },
  FastAPI: { file: 'fastapi.svg' },
  PostgreSQL: { file: 'postgresql.svg' },
  MongoDB: { file: 'mongodb.svg' },
  Python: { file: 'python.svg' },
  'Machine Learning': { file: 'machinelearning.svg', concept: true },
  'Generative AI': { file: 'generativeai.svg', concept: true },
  LLMs: { file: 'llms.svg', concept: true },
  RAG: { file: 'rag.svg', concept: true },
  'Prompt Engineering': { file: 'promptengineering.svg', concept: true },
  'React Native': { file: 'react.svg' },
  Swift: { file: 'swift.svg' },
  SwiftUI: { file: 'swiftui.png' },
}

const regions = {
  frontend: {
    name: 'Frontend coast', x: 66, y: 60,
    description: 'Responsive interfaces, interactive websites, and motion that brings a screen to life.',
    route: [[402, 344], [464, 355], [530, 367], [550, 383], [595, 384], [660, 400.2]],
  },
  design: {
    name: 'Design quarter', x: 79, y: 36,
    description: 'From the first wireframe to a coherent design system. Interfaces shaped around the people using them.',
    route: [[402, 344], [397, 240], [470, 210], [575, 220], [654, 197], [718, 190], [790, 240.12]],
  },
  backend: {
    name: 'Backend port', x: 46, y: 41,
    description: 'APIs, application services, and databases that connect the experience behind the interface.',
    route: [[402, 344], [397, 295], [403, 270], [440, 271], [460, 273.47]],
  },
  ai: {
    name: 'Intelligence wetlands', x: 31, y: 24,
    description: 'Machine learning, generative systems, and language models turned into useful application experiences.',
    route: [[402, 344], [397, 240], [391, 200], [358, 163], [310, 160.08]],
  },
  mobile: {
    name: 'Mobile keys', x: 41, y: 83,
    description: 'Cross-platform experiences with React Native and native Apple interfaces with Swift and SwiftUI.',
    route: [[402, 344], [379, 372], [376, 421], [365, 467], [352, 502], [354, 532], [410, 553.61]],
  },
}

export const skillDistricts = skills.map(skill => ({ ...skill, ...regions[skill.id] }))

export function routePath(points) {
  return points.map(([x, y], index) => `${index ? 'L' : 'M'}${x},${y}`).join(' ')
}

export function constrainCamera(camera, width, height) {
  const scale = Math.min(2.5, Math.max(1, camera.scale))
  const maxX = Math.max(0, width) * (scale - 1) / 2
  const maxY = Math.max(0, height) * (scale - 1) / 2
  return { scale, x: Math.max(-maxX, Math.min(maxX, camera.x)), y: Math.max(-maxY, Math.min(maxY, camera.y)) }
}

export function districtCamera(district, width, height, scale = 1.4) {
  return constrainCamera({ scale, x: (0.5 - district.x / 100) * width * scale, y: (0.5 - district.y / 100) * height * scale }, width, height)
}
