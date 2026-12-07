import { useCallback, useEffect, useState } from 'react'
import { RefreshCw, Table2, Database, CheckCircle2, XCircle, Rows3 } from 'lucide-react'
import Card from '../../../shared/ui/Card'
import Button from '../../../shared/ui/Button'
import Notice from '../../../shared/ui/Notice'
import { jobsApi } from '../../jobs/api/jobsApi'

const number = (value) => Number(value ?? 0).toLocaleString('es-PE')
const labels = { dimension: 'Periodo', descripcion: 'Descripción', n_registros: 'Registros', total_peso: 'Vacantes ofertadas', promedio_ponderado: 'Variación ponderada', porcentaje: 'Planificadas (%)', valor_maximo: 'Variación máxima' }

export default function DashboardPage() {
  const [data, setData] = useState({ summary: null, rows: [] })
  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState([])
  const refresh = useCallback(async () => {
    setLoading(true)
    const [summary, indicator] = await Promise.allSettled([jobsApi.summary(), jobsApi.indicator()])
    setData({ summary: summary.status === 'fulfilled' ? summary.value : null, rows: indicator.status === 'fulfilled' ? indicator.value : [] })
    setErrors([summary, indicator].filter((item) => item.status === 'rejected').map((item) => item.reason.message))
    setLoading(false)
  }, [])
  useEffect(() => { refresh() }, [refresh])
  const summary = data.summary ?? {}
  const metrics = [
    { label: 'Filas recibidas', value: number(summary.received), icon: Rows3 },
    { label: 'Filas aceptadas', value: number(summary.accepted), icon: CheckCircle2 },
    { label: 'Filas rechazadas', value: number(summary.rejected), icon: XCircle },
    { label: 'Filas Gold', value: number(summary.goldRows ?? data.rows.length), icon: Database },
  ]

  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="text-lg font-semibold">Planificación de vacantes</h2><p className="text-sm text-muted">Datos Gold publicados por el backend ASE245_12.</p></div>
      <Button variant="secondary" icon={RefreshCw} onClick={refresh} disabled={loading}>{loading ? 'Actualizando…' : 'Actualizar'}</Button>
    </div>
    {!loading && !summary.received && !data.rows.length && <Notice>{errors.length ? 'Todavía no hay un resumen publicado. Ejecuta primero el proceso de transformación.' : 'No hay datos disponibles todavía.'}</Notice>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(({ label, value, icon: Icon }) => <Card key={label} className="p-0"><div className="flex items-center justify-between p-5"><div><p className="text-sm text-muted">{label}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div><span className="rounded-xl bg-brand-50 p-3 text-brand-600"><Icon size={20} /></span></div></Card>)}</div>
    {summary.received != null && <div className="grid gap-4 sm:grid-cols-3">
      <Metric label="Rechazo del lote" value={`${(Number(summary.rejectedRatio ?? 0) * 100).toFixed(2)}%`} />
      <Metric label="Umbral configurado" value={`${(Number(summary.maxRejectedRatio ?? 0) * 100).toFixed(2)}%`} />
      <Metric label="Publicación Gold" value={summary.published ? 'Publicada' : 'Bloqueada'} />
    </div>}
    {errors.length > 0 && <p className="text-sm text-muted">Resumen y Gold aparecen después de una transformación completada.</p>}
    <Card title="Indicador Gold por periodo" subtitle="GOLD_PLANIFICACION_POR_PERIODO" flush>
      {loading ? <p className="px-5 py-8 text-sm text-muted">Consultando el backend…</p> : data.rows.length ? <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="border-y border-line bg-slate-50 text-xs uppercase text-muted"><tr>{Object.keys(data.rows[0]).map((key) => <th key={key} className="px-4 py-3 font-semibold">{labels[key.toLowerCase()] ?? key}</th>)}</tr></thead><tbody>{data.rows.map((row, index) => <tr key={`${row.dimension}-${index}`} className="border-b border-line last:border-0">{Object.entries(row).map(([key, value]) => <td key={key} className="px-4 py-3">{value ?? '—'}</td>)}</tr>)}</tbody></table></div> : <div className="px-5 py-8 text-sm text-muted"><Table2 size={18} className="mb-2 text-faint" />La tabla indicadora estará disponible cuando la puerta de calidad permita publicar Gold.</div>}
    </Card>
  </div>
}

function Metric({ label, value }) {
  return <Card><p className="text-sm text-muted">{label}</p><p className="mt-2 text-xl font-semibold">{value}</p></Card>
}
