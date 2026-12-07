import { request } from '../../../shared/api/http'

const params = (values) => new URLSearchParams(values).toString()

export const jobsApi = {
  analyze: (dataset = 'con-errores') => request(`/api/analisis?${params({ dataset })}`),
  transform: (dataset = 'con-errores', threshold = 0.1) =>
    request(`/api/jobs/transformacion?${params({ dataset, umbral: threshold })}`, { method: 'POST' }),
  loadOracle: () => request('/api/jobs/carga-oracle', { method: 'POST' }),
  readOracle: () => request('/api/jobs/lectura-oracle'),
  pipeline: (dataset = 'con-errores', threshold = 0.1) =>
    request(`/api/pipeline?${params({ dataset, umbral: threshold })}`, { method: 'POST' }),
  summary: () => request('/api/resumen'),
  indicator: () => request('/api/gold/PLANIFICACION_POR_PERIODO'),
}
