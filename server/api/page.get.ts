// Vieno puslapio blokai (pages/[...slug].vue)
export default defineEventHandler(async (event) => {
  const { path } = getQuery(event)
  const page = (await readContent(event)).pages.find((p) => p.path === path)
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  return page
})
