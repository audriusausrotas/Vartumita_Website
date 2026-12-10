// Svetainės tekstai puslapiams (useSiteContent). SSR metu kviečiama tiesiogiai, be HTTP.
export default defineEventHandler(async (event) => {
  setHeader(event, 'cache-control', 'no-store')
  return await readContent()
})
