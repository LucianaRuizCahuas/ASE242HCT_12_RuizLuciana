import { useState } from 'react'
import { Activity, Database, FileSearch, Play, Sparkles } from 'lucide-react'
import Card from '../../../shared/ui/Card'
import Button from '../../../shared/ui/Button'
import Notice from '../../../shared/ui/Notice'
import { useLocalStorage } from '../../../shared/hooks/useLocalStorage'
import { jobsApi } from '../api/jobsApi'

const actions = [
  { id: 'analyze', title: 'Analizar dataset', description: 'Perfila columnas, valores vacíos y posibles anomalías.', icon: FileSearch },
  { id: 'transform', title: 'Transformar datos', description: 'Ejecuta Bronze → Silver → Gold y la puerta de calidad.', icon: Sparkles },
  { id: 'loadOracle', title: 'Cargar en Oracle', description: 'Carga las tablas Silver y Gold generadas.', icon: Database },
  { id: 'readOracle', title: 'Leer de Oracle', description: 'Lee las tablas cargadas y genera el reporte de verificación.', icon: Activity },
  { id: 'pipeline', title: 'Ejecutar pipeline completo', description: 'Ejecuta análisis, transformación, carga y lectura en orden.', icon: Play, primary: true },
]

export default function JobsPage() {
  const [dataset, setDataset] = useState('con-errores')
  const [threshold, setThreshold] = useState('0.10')
  const [running, setRunning] = useState('')
  const [error, setError] = useState('')
  const [lastRun, setLastRun] = useLocalStorage('ase245-last-run', null)

  async function execute(action) {
    setRunning(action.id)
    setError('')
    try {
      const result = await jobsApi[action.id](dataset, Number(threshold))
      setLastRun({ action: action.title, dataset, finishedAt: new Date().toISOString(), result })
    } catch (problem) {
      const failed = { action: action.title, dataset, finishedAt: new Date().toISOString(), error: problem.message }
      setLastRun(failed)
      setError(problem.message)
    } finally {
      setRunning('')
    }
  }

  return <div className="space-y-6">
    <Card title="Parámetros" subtitle="Se envían a los endpoints del backend ASE245_12.">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Dataset
          <select value={dataset} onChange={(event) => setDataset(event.target.value)} className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal outline-none focus:border-brand-500">
            <option value="con-errores">con-errores (evaluación)</option><option value="limpio">limpio</option>
          </select>
        </label>
        <label className="block text-sm font-medium">Umbral de rechazo
          <input type="number" min="0" max="1" step="0.01" value={threshold} onChange={(event) => setThreshold(event.target.value)} className="mt-1.5 w-full rounded-lg border border-line px-3 py-2 text-sm font-normal outline-none focus:border-brand-500" />
        </label>
      </div>
    </Card>
    {error && <Notice tone="error">{error}</Notice>}
    <div className="grid gap-4 lg:grid-cols-2">{actions.map((action) => {
      const Icon = action.icon
      return <Card key={action.id} className={action.primary ? 'border-brand-200 bg-brand-50/40' : ''}>
        <div className="flex items-start gap-4"><span className="rounded-xl bg-white p-3 text-brand-600 shadow-sm"><Icon size={20} /></span><div className="min-w-0 flex-1"><h2 className="font-semibold">{action.title}</h2><p className="mt-1 min-h-10 text-sm text-muted">{action.description}</p><Button className="mt-4" variant={action.primary ? 'primary' : 'secondary'} onClick={() => execute(action)} disabled={Boolean(running)}>{running === action.id ? 'Ejecutando…' : 'Ejecutar'}</Button></div></div>
      </Card>
    })}</div>
    {lastRun && <Card title="Respuesta más reciente" subtitle={`${lastRun.action} · ${new Date(lastRun.finishedAt).toLocaleString('es-PE')}`}>
      {lastRun.error ? <p className="text-sm text-critical">{lastRun.error}</p> : <pre className="max-h-[420px] overflow-auto rounded-xl bg-slate-950 p-4 text-xs leading-5 text-slate-100">{JSON.stringify(lastRun.result, null, 2)}</pre>}
    </Card>}
  </div>
}
