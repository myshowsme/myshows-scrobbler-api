// Docus прописывает иконку `/favicon.ico` без учёта baseURL, и на Pages браузер получает
// 404 с корня домена. Свою иконку с базовым путём подключает nuxt.config, этот тег лишний.
export default defineNuxtPlugin(() => {
  const head = injectHead()

  head.hooks.hook('tags:resolve', (context) => {
    context.tags = context.tags.filter((tag) => {
      return !(tag.tag === 'link' && tag.props.rel === 'icon' && tag.props.href === '/favicon.ico')
    })
  })
})
