# Frontend ASE245_12 · Planificación de vacantes

Frontend React conectado a la API Spring Boot del proyecto `ASE245_12_LucianaRuiz_Hackaton`.

## Iniciar

1. Inicia el backend desde `C:\Users\LAB_27\ASE245_12_LucianaRuiz_Hackaton` con `java -jar backend-api/target/ASE245_12_Hackaton.jar`.
2. En esta carpeta, instala dependencias con `npm install` si aún no existe `node_modules`.
3. Ejecuta `npm run dev` y abre la dirección local que indique Vite.

El proxy de Vite envía las llamadas `/api` al backend en `http://localhost:8080`. Para usar otro host o puerto, crea `.env.local` junto a `package.json` y configura:

```env
VITE_API_PROXY_TARGET=http://localhost:8080
```

Reinicia Vite después de cambiar esa variable.

## Pantallas y API

- **Resumen:** `GET /api/resumen` y `GET /api/gold/PLANIFICACION_POR_PERIODO`.
- **Análisis de datos:** `GET /api/analisis?dataset=con-errores`.
- **Procesos:** transformación, carga a Oracle, lectura de Oracle y pipeline completo.
- **Último resultado:** muestra la respuesta de la última ejecución iniciada desde este navegador.

El dataset predeterminado es `con-errores` y el umbral inicial es `0.10`. Swagger está disponible en `http://localhost:8080/swagger-ui.html`.
