import { ChartColumn, ListChecks, Play, ShieldCheck } from 'lucide-react'

export const NAVIGATION = [
  {
    group: 'Datos',
    items: [
      { to: '/dashboard', label: 'Resumen', description: 'Indicadores de planificación de vacantes', icon: ChartColumn },
      { to: '/calidad', label: 'Análisis de datos', description: 'Perfil del dataset usado por el backend', icon: ShieldCheck },
    ],
  },
  {
    group: 'Operación',
    items: [
      { to: '/jobs', label: 'Procesos', description: 'Ejecutar transformación, Oracle o pipeline', icon: Play },
      { to: '/ejecuciones', label: 'Último resultado', description: 'Respuesta del último proceso ejecutado', icon: ListChecks },
    ],
  },
]

export const PAGES = NAVIGATION.flatMap((section) => section.items)

export const SWAGGER_URL = 'http://localhost:8080/swagger-ui.html'
