import { useCallback, useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import Button from '../../../shared/ui/Button'
import Card from '../../../shared/ui/Card'
import Notice from '../../../shared/ui/Notice'
import { jobsApi } from '../../jobs/api/jobsApi'

export default function QualityPage() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try { setProfile(await jobsApi.analyze()) } catch (problem) { setError(problem.message) } finally { setLoading(false) }
  }, [])
  useEffect(() => { refresh() }, [refresh])
  const report = profile?.result ?? profile
  const tables = report?.tablas ?? {}

  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-semibold">Perfil de calidad del dataset</h2><p className="text-sm text-muted">El backend analiza con-errores y devuelve métricas por columna.</p></div><Button icon={RefreshCw} variant="secondary" disabled={loading} onClick={refresh}>{loading ? 'Analizando…' : 'Volver a analizar'}</Button></div>
    {error && <Notice tone="error">{error}</Notice>}
    {loading && <p className="py-12 text-center text-sm text-muted">Solicitando el análisis a Spark…</p>}
    {!loading && profile && <>
      <div className="grid gap-4 sm:grid-cols-3"><Stat label="Dataset" value={report.dataset ?? 'Planificación de vacantes'} /><Stat label="Archivo" value={Object.keys(tables)[0] ?? '—'} /><Stat label="Filas" value={Object.values(tables)[0]?.filas?.toLocaleString('es-PE') ?? '—'} /></div>
      {Object.entries(tables).map(([file, table]) => <Card key={file} title={file} subtitle={`${table.filas ?? 0} filas analizadas`} flush>
        <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-y border-line bg-slate-50 text-xs uppercase text-muted"><tr><th className="px-4 py-3">Columna</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Nulos</th><th className="px-4 py-3">Vacíos/espacios</th><th className="px-4 py-3">Distintos</th><th className="px-4 py-3">Alertas</th></tr></thead><tbody>{Object.entries(table.columnas ?? {}).map(([name, column]) => <tr key={name} className="border-b border-line last:border-0"><td className="px-4 py-3 font-medium">{name}</td><td className="px-4 py-3">{column.tipo ?? '—'}</td><td className="px-4 py-3">{column.nulos ?? 0}</td><td className="px-4 py-3">{column.vacios_o_espacios ?? 0}</td><td className="px-4 py-3">{column.distintos ?? '—'}</td><td className="px-4 py-3">{alerts(column)}</td></tr>)}</tbody></table></div>
      </Card>)}
    </>}
  </div>
}

function alerts(column) {
  const count = ['formato_invalido', 'fuera_de_rango_iqr', 'duplicados', 'con_espacios_extra'].reduce((sum, key) => sum + Number(column[key] ?? 0), 0)
  return count ? count.toLocaleString('es-PE') : '0'
}

function Stat({ label, value }) {
  return <Card><p className="text-sm text-muted">{label}</p><p className="mt-2 break-words text-lg font-semibold">{value}</p></Card>
}
