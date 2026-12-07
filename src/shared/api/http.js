export async function request(path, options) {
  let response
  try {
    response = await fetch(path, options)
  } catch {
    throw new Error('No se pudo conectar con el backend. Verifique que esté encendido en el puerto 8080.')
  }
  if (!response.ok) {
    let detail = `Error ${response.status}`
    const text = await response.text().catch(() => '')
    if (text) {
      try {
        const body = JSON.parse(text)
        detail = body.detail ?? body.message ?? body.error ?? detail
      } catch {
        detail = text
      }
    }
    throw new Error(detail)
  }
  const type = response.headers.get('content-type') ?? ''
  if (response.status === 204) return null
  return type.includes('json') ? response.json() : response.text()
}
