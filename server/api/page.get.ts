// Vienas puslapis (pages/[...slug].vue) ir straipsniai, jei jame yra jų sąrašas
export default defineEventHandler(async (event) => {
  const { path } = getQuery(event)
  const content = await readContent(event)
  const page = content.pages.find((p) => p.path === path)
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  return { ...page, articles: page.blocks.some((block) => block.type === 'straipsniai') ? articleCards(content) : [] }
})
