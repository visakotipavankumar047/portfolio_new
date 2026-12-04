import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { projectsPage } from '../../constants/projectsdetails.js'
import { projectCatalog, projectForSlug, projectsForCategory } from './projectCatalog.js'

test('every archive project resolves to complete case-study data and local artwork', () => {
  assert.equal(projectCatalog.length, 3)
  for (const project of projectCatalog) {
    assert.equal(projectForSlug(project.slug), project)
    assert.equal(project.detailsUrl, `/projects/${project.slug}`)
    assert.equal(new URL(project.liveUrl).protocol, 'https:')
    assert.ok(existsSync(`public/images/projects/${project.image}`))
    for (const field of ['overview', 'objective', 'challenge', 'solution', 'outcome', 'designPhilosophy']) {
      assert.ok(project[field]?.length, `${project.slug} is missing ${field}`)
    }
    assert.ok(project.features.length)
    assert.ok(Object.values(project.technicalStack).every(stack => stack.length))
  }
  assert.ok(existsSync('public/images/projects/maple-leaves.webp'))
})

test('the archive defaults to its first project and unknown routes remain missing', () => {
  assert.equal(projectForSlug(), projectCatalog[0])
  assert.equal(projectForSlug('missing-project'), undefined)
})

test('ClipSquad retains its scene and complete platform modules in the shared archive', () => {
  const project = projectForSlug('clipsquad')
  assert.ok(project.scene.length)
  assert.ok(project.problem.length)
  assert.equal(project.platformModules.length, 4)
  assert.ok(project.platformModules.every(module => module.title && module.features.length))
  assert.equal(projectCatalog.filter(item => item.slug === 'clipsquad').length, 1)
})

test('all published filters produce selectable projects and respect the requested category', () => {
  assert.deepEqual(projectsForCategory('all'), projectCatalog)
  for (const category of projectsPage.categories.filter(category => category.id !== 'all')) {
    const matches = projectsForCategory(category.id)
    assert.ok(matches.length, `Empty category: ${category.id}`)
    assert.ok(matches.every(project => project.tags.includes(category.id)))
  }
  assert.deepEqual(projectsForCategory('three-d').map(project => project.slug), ['ronin'])
  assert.deepEqual(projectsForCategory('fullstack').map(project => project.slug), ['clipsquad'])
  assert.deepEqual(projectsForCategory('missing-category'), [])
})
