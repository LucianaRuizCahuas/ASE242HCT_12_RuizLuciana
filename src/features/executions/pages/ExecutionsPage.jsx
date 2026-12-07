import { useLocalStorage } from '../../../shared/hooks/useLocalStorage'
import Card from '../../../shared/ui/Card'
import Notice from '../../../shared/ui/Notice'

const stateTone = (state = '') => state.includes('COMPLETADO') ? 'text-green-700 bg-green-50' : state.includes('BLOQUEADO') ? 'text-amber-700 bg-amber-50' : 'text-red-700 bg-red-50'

export default function ExecutionsPage() {
  const [lastRun] = useLocalStorage('ase245-last-run', null)
  if (!lastRun) return <Notice>Aún no hay ejecuciones iniciadas desde este navegador. Ve a Procesos para ejecutar una tarea.</Notice>
  const result = lastRun.result
  const stages = result && typeof result === 'object' && !Array.isArray(result) && !('estado' in result) && !('job' in result)
    ? Object.entries(result).map(([name, value]) => ({ name, ...(value ?? {}) }))
    : result ? [{ name: result.jobId ?? result.job ?? lastRun.action, ...result }] : []

  return <div className="space-y-5">
    <Card title={lastRun.action} subtitle={`${lastRun.dataset} · ${new Date(lastRun.finishedAt).toLocaleString('es-PE')}`}>
      {lastRun.error ? <p className="text-sm text-critical">{lastRun.error}</p> : stages.length ? <div className="space-y-3">{stages.map((stage, index) => <div key={`${stage.name}-${index}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4"><div><p className="font-medium">{stage.job ?? stage.name}</p><p className="mt-1 text-xs text-muted">{stage.jobId ?? stage.salida ?? 'Resultado del backend'}</p></div><span className={`rounded-full px-3 py-1 text-xs font-semibold ${stateTone(stage.estado)}`}>{stage.estado ?? 'RECIBIDO'}</span></div>)}</div> : <p className="text-sm text-muted">El backend no devolvió etapas para esta ejecución.</p>}
    </Card>
    {!lastRun.error && <Card title="Respuesta del backend" subtitle="JSON recibido directamente desde la API"><pre className="max-h-[520px] overflow-auto rounded-xl bg-slate-950 p-4 text-xs leading-5 text-slate-100">{JSON.stringify(result, null, 2)}</pre></Card>}
  </div>
}
