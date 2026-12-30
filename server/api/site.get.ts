// Visam tinklapiui bendri laukai (useContent) ir privatumo politikos adresas („“ – puslapis paslėptas)
export default defineEventHandler(async (event) => {
  const { fields, pages } = await readContent(event)
  return { ...fields, privacy: pages.find((page) => page.id === 'privatumo-politika' && !page.off)?.path ?? '' }
})
