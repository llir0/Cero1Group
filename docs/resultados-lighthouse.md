# Resultados de Lighthouse

Medido el 31 de diciembre de 2026 con Lighthouse 13.9.1, perfil móvil (4G lenta y procesador simulados), sobre el resultado de `npm run build` servido localmente con compresión gzip. Una medición por sitio, con las animaciones incluidas.

| Sitio | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT | Peso inicial |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| demo-base | 97 | 100 | 100 | 100 | 1.1 s | 0 | 190 ms | 76 KiB |
| demo-restaurante | 99 | 100 | 100 | 100 | 1.3 s | 0 | 120 ms | 82 KiB |
| cero1group | 100 | 100 | 100 | 100 | 1.2 s | 0 | 90 ms | 223 KiB |

Metas: Rendimiento 95+, el resto 100, LCP menor a 2.5 s, CLS menor a 0.1 y peso menor a 500 KB.

**Las dos demos usan ilustraciones de muestra, que pesan poco.** Con fotos reales el peso y el LCP suben: mide otra vez cada sitio antes de entregarlo.

Lighthouse no mide INP en una carga simple; TBT es la aproximación. El INP real se ve en PageSpeed Insights cuando el sitio ya tiene visitas.

## Cómo repetirlo

En una terminal:

```powershell
$env:SITE_CLIENT = "demo-restaurante"; npm run build; npm run preview
```

En otra, con Chrome instalado:

```powershell
npx lighthouse http://localhost:4321 --view
```

Lighthouse usa el perfil móvil por defecto. Para un sitio publicado, usa <https://pagespeed.web.dev>.
