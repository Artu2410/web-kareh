# INFORME DE CRECIMIENTO KAREH

**Fecha de auditoría:** 14/12/2026
**Período analizado:** 15/11/2026 – 13/12/2026 (límite de 30 días del plan de prueba de Windsor.ai; sin comparación con el período anterior ni interanual)
**Fuentes:** GA4 (propiedad 538736066, vía Windsor.ai), Google Business Profile (vía Windsor.ai), sitio publicado (rastreo propio de las 24 URLs del sitemap), repositorio local (rama `release/kareh-production`), búsqueda web puntual.
**Sin acceso:** Search Console, consultas/turnos reales, respuestas de ChatGPT/Gemini, PageSpeed (la cuota de la API estaba agotada).

> **Actualización 14/12/2026:** la acción 1 (opción A) ya está publicada. El commit `9ded9bb` vuelve a cargar GA4 directo y el deploy se promovió a mano en Vercel, porque no se asignó solo al dominio. Ya se verificó que kareh.com.ar sirve `gtag/js?id=G-FDLH4H45N5` sin GTM. Falta confirmarlo en GA4 → Tiempo real. Los datos del 02/12 al 14/12 no se pueden recuperar.

**Estado general: 🔴 CRÍTICO en medición.** Desde el 02/12/2026 el sitio no registra ningún dato en Analytics. Hoy no se puede saber cuántas visitas ni cuántos clics a WhatsApp genera la web.

---

## 1. Resumen ejecutivo

- **Problema principal: GA4 dejó de medir el 01/12/2026.** Ese día se publicó el commit `114bfc4` ("migrar GA4 a Google Tag Manager"). Desde entonces GA4 registra **0 sesiones y 0 eventos**. Mientras tanto, Google Business Profile siguió enviando visitas a la web (14 clics al sitio en el período, 7 de ellos después del 01/12), así que **hay visitas, pero no se miden**.
- **Causa verificada (dos fallas):**
  1. El contenedor GTM-MCN7XGMG publicado (versión 1) **no tiene ninguna etiqueta de GA4**: no aparece el ID G-FDLH4H45N5 ni ninguna etiqueta de Google. GTM se carga, pero no envía nada.
  2. `assets/js/analytics.js` envía `click_whatsapp`, `click_llamar` y `formulario_enviado` con `window.gtag(...)`. La migración eliminó `gtag`, así que el script sale sin enviar nada (`if (typeof window.gtag !== "function") return;`). **Los clics a WhatsApp también se perdieron**, aunque se arregle el contenedor.
- **Aunque se mida bien, GA4 no cuenta ninguna conversión:** `conversions = 0` en todo el período, a pesar de que hubo 9 eventos `click_whatsapp`. Esos eventos no están marcados como eventos clave.
- **El canal que más acciones genera es Google Maps/Business Profile, no la web:** 62 solicitudes de indicaciones, 14 clics al sitio y 5 llamadas en 29 días. La reputación es excelente (57 reseñas, 5,0).
- **No hay ningún dato de pacientes nuevos.** El KPI principal no puede medirse todavía. La web ya permite atribuir consultas: los enlaces de WhatsApp cargan el texto "…vengo de la web" y el servicio. Falta contarlas del lado de WhatsApp.

## 2. Google Analytics (GA4)

**Período con datos válidos: 15/11 – 01/12 (17 días).** Del 02/12 al 13/12 todo está en cero por la falla de medición.

| Fuente / medio | Sesiones | Comentario |
|---|---|---|
| google / organic | 30 | Canal principal |
| (direct) / (none) | 8 | |
| vercel.com / referral | 4 | Casi seguro tráfico interno (vistas previas de despliegues). Excluir. |
| chatgpt.com / ai-assistant | 3 | 25 y 26/11 |
| ig / social | 1 | |
| **Total** | **46** | ~42 sin el tráfico interno |

**Páginas de entrada (16/11–13/12):** inicio 30 · José C. Paz 4 · Hurlingham 3 · respiratoria 2 · piso pélvico 2 · traumatológica 1 · preguntas 1 · blog esguince 1. Las páginas de localidad ya captan entradas: 7 sesiones, la mayoría con interacción.

**Eventos (16/11–01/12):** `click_whatsapp` 9 · `click_turno` 4 · `click_llamar` 0 · `formulario_enviado` 0.
- Hipótesis, sin verificar: `click_turno` aparece siempre el mismo día que un `click_whatsapp` y el código actual ya no lo envía, así que probablemente venía de una versión anterior del script. Puede inflar los totales si se suman los dos.
- Tasa aproximada de clic a WhatsApp: 9 clics / ~42 sesiones ≈ **21%** de las sesiones. Es una muestra muy chica y no confirma mensajes enviados ni turnos.

**Limitación de medición, ya existente antes de la migración:** GA4/GTM se carga recién con la primera interacción (`pointerdown`/`keydown`). Quien entra y se va sin tocar la pantalla nunca queda contado. Por eso las sesiones están subestimadas y la tasa de rebote no es confiable. Es un costo aceptado a cambio de velocidad, pero hay que tenerlo en cuenta al leer las cifras.

## 3. Google Search Console

**Sin acceso.** Search Console no está conectado en Windsor.ai ni hay exportaciones. No se pueden analizar consultas, CTR, posiciones, indexación ni canibalización. Ver "Decisiones pendientes".

## 4. SEO técnico

Revisión de las 24 URLs del sitemap, hecha el 14/12/2026:

- ✅ Las 24 responden 200, con canonical propio, un solo H1, título y meta descripción. `robots.txt` está correcto y bloquea `/admin/`. HTTP y `www` redirigen con 308 a `https://kareh.com.ar/`.
- ✅ Schema JSON-LD en el inicio (4 bloques), en servicios (3) y en localidades, preguntas y blog (1). `llms.txt` publicado.
- ✅ **Coherencia comercial verificada:** respiratoria y piso pélvico figuran como "exclusivamente particular" en servicios, localidades, preguntas, blog, schema y llms.txt. No hay menciones a "neurología" ni a CUD.
- ⚠️ **`/servicios/rehabilitacion-postoperatoria/`**: el título y el H1 dicen "Rehabilitación **musculoesquelética** en Bella Vista". La URL, el menú y la búsqueda objetivo ("rehabilitación postoperatoria") no aparecen en el título. Es un desajuste con la intención de búsqueda. *Hipótesis:* resta relevancia para "rehabilitación postoperatoria Bella Vista". Se puede confirmar con Search Console.
- ⚠️ Las URLs sin barra final (p. ej. `/localidades/hurlingham`) responden 200 en vez de redirigir. GA4 registra las entradas sin barra, así que hay enlaces que apuntan a esa forma. El canonical lo mitiga. Prioridad baja.
- ⏳ Core Web Vitals: no se pudieron medir porque la cuota de la API de PageSpeed estaba agotada. Hay un `lh-report-after.json` local de una medición anterior.

## 5. Posicionamiento local

Google Business Profile, 15/11–13/12 (los ceros del 12 y 13/12 probablemente son demora de datos):

| Métrica | Total 29 días |
|---|---|
| Impresiones (Search + Maps) | 426 |
| Solicitudes de indicaciones | **62** |
| Clics al sitio web | 14 |
| Clics en llamar | 5 |

- Las **indicaciones son la acción dominante**: 4,4 veces más que los clics a la web. Muchos pacientes deciden directamente desde Maps.
- Entre el 05/12 y el 11/12 las impresiones bajaron (rango diario de 4 a 17, contra 11 a 29 en la segunda mitad de noviembre). **Es una hipótesis**, no una tendencia confirmada: puede ser estacional (diciembre) o demora de datos. Conviene revisarlo en la próxima auditoría.
- Cambios en el perfil de Google y plan de publicaciones: ver [perfil-google-plan-2026-12.md](perfil-google-plan-2026-12.md).
- Las páginas de localidad (San Miguel, Muñiz, José C. Paz, Hurlingham, Los Polvorines) tienen contenido propio y ya reciben entradas. No se recomienda crear más.

## 6. Inteligencia artificial

- **Hecho:** 3 sesiones con origen chatgpt.com (25–26/11). Algún asistente está enlazando a Kareh.
- **Sin evidencia de posición:** no hay acceso a ChatGPT, Gemini ni Perplexity para probar las consultas del brief. No se afirma que Kareh aparezca ni que no aparezca.
- **Búsqueda web puntual (motor no-Google, 14/12):** para "kinesiólogo Bella Vista" y "Kareh kinesiología Bella Vista" los resultados son directorios de Doctoralia (doctoraliar.com), segmentados por obra social (IOMA, Medifé, Medicus, AcaSalud, COMEI). Kareh no aparece en esos resultados. *Hipótesis:* los directorios son una fuente que los asistentes de IA citan y Kareh no tiene presencia ahí. Hay que verificarlo antes de actuar.

## 7. Reputación

- **57 reseñas, promedio 5,0** (dato total de Google Business Profile). Es el activo más fuerte del negocio.
- No se pudo medir la evolución mensual de reseñas porque el período disponible es de solo 30 días.
- Competidores: la búsqueda no devolvió centros verificables en Bella Vista. Solo aparecieron directorios y fichas de San Miguel sin datos completos. **No se informan competidores** para no atribuir servicios sin verificar.

## 8. Captación: dónde se pierden oportunidades

| Etapa | Dato | Estado |
|---|---|---|
| Impresiones Google (Business Profile) | 426 / 29 días | ✅ medido |
| Impresiones Google (orgánico web) | — | ❌ sin Search Console |
| Visitas al sitio | ~42 sesiones / 17 días | ⚠️ medido hasta el 01/12, después 0 |
| Clics WhatsApp | 9 / 17 días | ⚠️ medido hasta el 01/12, después 0 |
| Acciones Maps (indicaciones + llamadas) | 67 / 29 días | ✅ medido |
| Consultas recibidas | — | ❌ sin registro |
| Turnos solicitados / confirmados | — | ❌ sin registro |
| Pacientes nuevos | — | ❌ sin registro |
| Continuidad del tratamiento | — | ❌ sin registro |

**Diagnóstico:** hoy el cuello de botella no se puede ubicar porque el embudo está ciego en dos tramos: la web desde el 01/12 y todo lo que pasa después del clic. La línea de base del brief (34 usuarios, 28 sesiones orgánicas, 3 de ChatGPT) coincide con estos datos, **pero cubre solo ~17 días reales**, no 28.

## 9. Prioridades: las cinco acciones más importantes

| # | Acción | Problema / evidencia | Impacto | Prioridad | Dificultad | Tiempo | Cómo medir |
|---|---|---|---|---|---|---|---|
| 1 | **Restaurar la medición de GA4.** Opción A (recomendada): revertir `114bfc4` y volver a cargar `gtag` directo con G-FDLH4H45N5. Opción B: configurar GTM con una etiqueta de Google G-FDLH4H45N5 en todas las páginas y etiquetas de evento GA4, y cambiar `analytics.js` para que use `dataLayer.push`. | 0 sesiones desde el 02/12; contenedor GTM v1 sin etiquetas GA4; `analytics.js` depende de `gtag` | Recupera toda la medición | **Crítica** | A: baja / B: media | A: 15 min + deploy | Sesiones en GA4 → Tiempo real en menos de 5 min |
| 2 | **Marcar `click_whatsapp` y `click_llamar` como eventos clave en GA4** | `conversions = 0` con 9 clics a WhatsApp | Permite ver qué fuentes y páginas generan consultas | Alta | Baja | 5 min | Columna "Eventos clave" mayor que 0 |
| 3 | **Registrar cada consulta y turno de WhatsApp** con etiquetas de WhatsApp Business ("web", "Maps", "IG", "recomendación"; "turno confirmado") o una planilla semanal. Se pueden usar los mensajes "…vengo de la web" que ya carga el sitio. | No hay ningún dato de consultas, turnos ni pacientes nuevos | Hace medible el KPI principal (pacientes nuevos) | Alta | Baja | 2 min por día | Pacientes nuevos por semana y por canal |
| 4 | **Conectar Search Console** en Windsor.ai, o dar acceso, o exportar un CSV de los últimos 3 meses | Sin datos de consultas, CTR ni posiciones | Habilita toda la auditoría SEO con evidencia | Alta | Baja | 10 min | Informe de consultas en la próxima auditoría |
| 5 | **Alinear la página postoperatoria con su búsqueda objetivo:** título y H1 con "Rehabilitación postoperatoria en Bella Vista" (propuesta; requiere autorización) | El título y el H1 dicen "musculoesquelética" | Más relevancia para "rehabilitación postoperatoria" | Media | Baja | 15 min | Impresiones y posición de la consulta en Search Console, 4–6 semanas |

Fuera del top 5, prioridad baja: redirigir con 301 las URLs sin barra final; evaluar un perfil en Doctoralia (hipótesis GEO); repetir la medición de Core Web Vitals.

## 10. Evolución

Es la primera auditoría con este formato, así que no hay comparación previa. **Se toma como línea de base:** 15/11–01/12 con ~42 sesiones válidas, 30 orgánicas, 3 de ChatGPT y 9 clics a WhatsApp. Business Profile: 426 impresiones y 62 indicaciones en 29 días. 57 reseñas, 5,0.

## 11. Decisiones pendientes (requieren autorización)

1. **Arreglo de GA4:** ¿opción A (revertir a gtag directo) u opción B (configurar GTM)? Las dos implican commit + deploy, y la B además publicar una versión del contenedor GTM.
2. **Marcar eventos clave en GA4:** es un cambio de configuración de producción.
3. **Search Console:** conectarlo en Windsor.ai o enviar exportaciones.
4. **Plan de Windsor.ai:** la prueba solo da 30 días de historial. Sin ampliarla no hay comparaciones contra el período anterior ni interanuales.
5. **Título y H1 de la página postoperatoria:** cambio de contenido.
6. **⚠️ Conflicto en las reglas comerciales:** el brief nuevo dice "Atención pediátrica: exclusivamente respiratoria". La regla confirmada el 28/11/2026, y publicada en el sitio (commit `4e05499`), dice que otros tratamientos pediátricos se evalúan **caso por caso**. No se cambió nada. ¿Cuál vale?
