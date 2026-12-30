// Visam tinklapiui bendri laukai (useContent)
export default defineEventHandler(async (event) => (await readContent(event)).fields)
