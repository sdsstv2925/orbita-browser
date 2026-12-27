const engines = {
  Google: 'https://www.google.com/search?q=',
  'Яндекс': 'https://ya.ru/search/?text=',
  DuckDuckGo: 'https://duckduckgo.com/?q='
}
function web(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null
  } catch { return null }
}
function resolve(value, engine) {
  const input = value.trim()
  if (!input) return null
  if (/^https?:/i.test(input)) return web(input)
  if (/^(?:javascript|data|file|content|intent|blob|about):/i.test(input)) return null
  if (/^(localhost|127(?:\.\d+){3}|\[::1\])(:\d+)?([/?#]|$)/i.test(input))
    return web('http://' + input)
  if (/^[^\s/:@?#]+\.[^\s/:@?#]+(:\d+)?([/?#]|$)/.test(input))
    return web('https://' + input)
  if (/^[a-z][\w+.-]*:/i.test(input)) return null
  return (Object.hasOwn(engines, engine) ? engines[engine] : engines.Google) + encodeURIComponent(input)
}
if (typeof module !== "undefined") module.exports = { engines, resolve, web }
