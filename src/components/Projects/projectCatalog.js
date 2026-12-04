import { projectsPage } from '../../constants/projectsdetails.js'

const presentation = {
  'mosaic-spaces': { image: 'mosaic.jpg', alt: 'The sunlit oak and cream interior from Mosaic Spaces', tags: ['frontend', 'creative', 'design'], scene: 'Warm light. Quiet movement.' },
  ronin: { image: 'ronin.webp', alt: 'RŌNIN temple architecture beneath a crimson moon', tags: ['frontend', 'creative', 'three-d', 'design'], scene: 'Crimson skies. A rising wind.' },
  clipsquad: { image: 'clipsquad.webp', alt: 'ClipSquad gamers celebrating together', tags: ['fullstack', 'design'] },
}

export const projectCatalog = projectsPage.projects.map(project => ({ ...project, ...presentation[project.slug] }))
export const mapleCrops = [[105, 22, 65, 62], [240, 40, 85, 66], [32, 110, 100, 100], [176, 130, 66, 65], [345, 127, 80, 64], [442, 178, 125, 70]]

export function projectForSlug(slug) {
  return slug ? projectCatalog.find(project => project.slug === slug) : projectCatalog[0]
}

export function projectsForCategory(category) {
  return category === 'all' ? projectCatalog : projectCatalog.filter(project => project.tags.includes(category))
}
