# Canopy View · HTML + Canvas

Descarga [index.html](index.html) con **Download raw file** y ábrelo en un navegador. El archivo incluye una demo simulada y no hace peticiones de red.

1. Selecciona pH y mueve el deslizador hasta las 17:00 UTC del 16 de diciembre de 2026 para inspeccionar el pico de 8.50.
2. Cambia a conductividad o temperatura sin perder el instante seleccionado.
3. Usa **Abrir JSON** para cargar tu [historial](#datos). Vuelve con **Demo**.

La distancia horizontal representa tiempo real. La línea se corta si pasan más de 450 segundos entre lecturas. El eje vertical se ajusta al rango de cada variable; las alturas no son comparables entre variables. Límite de importación: 5 MB, 50 000 registros.

Prueba lógica sin navegador: `node test.mjs`. Prueba opcional de interfaz en un entorno Python con Playwright y Chromium instalados: `python test.py`.
## Datos

[sample.json](sample.json) contiene datos **simulados**, no mediciones de Hidroponia Pro. Una estación por archivo, cada cinco minutos. Cada objeto incluye:

- time: segundos Unix UTC enteros no negativos, sin repetir y en orden para el análisis.
- ph: número entre 0 y 14.
- ec: conductividad en mS/cm, no negativa.
- temp: temperatura del agua en °C.

Los umbrales son ilustrativos: no son instrucciones para controlar equipos ni diagnosticar cultivos.


## Licencia

[MIT](LICENSE)

## Resumen por variable

El tablero calcula mínimo, media aritmética y máximo al importar. Cada lectura pesa lo mismo, sin interpolar pausas. El deslizador anuncia fecha UTC, variable y valor. Si eliges otra fuente mientras se lee un archivo, prevalece la última selección.
