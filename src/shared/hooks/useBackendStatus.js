import { usePolling } from './usePolling'

const CHECK_EVERY_MS = 10000

export function useBackendStatus() {
  const { data, error } = usePolling(() => fetch('/api/resumen').then(() => true), CHECK_EVERY_MS)
  return Boolean(data) && !error
}
