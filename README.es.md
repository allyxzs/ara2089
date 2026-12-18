# ARA 2089 · Escenarios de Robot Compañero Personal

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del rincón del compañero ARA 2089](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo ARA 2089" width="96" align="left">

**Un sillón cálido en la esquina para robots compañeros — sopesa el
beneficio de la compañía frente a los riesgos de apego y de límites antes
de que el robot se mude.**

ARA 2089 evalúa escenarios de robot compañero que describes (hogar,
entorno de cuidado, escuela, trabajo): horas al día con el robot,
beneficio y apego observados, contacto humano mantenido, claridad del
consentimiento, datos compartidos, vulnerabilidad, si el robot alega
tener sentimientos y si existen interruptor de apagado y plan de salida.
Devuelve nota de beneficio, riesgo de apego, riesgo de límites, nota
general, veredicto (listo / seguir con protecciones / rediseñar antes),
alertas y protecciones concretas por escenario. Todo corre en tu máquina:
sin cuenta, sin telemetría, sin red externa, cero dependencias (solo la
biblioteca estándar de Node 22+).

<br clear="left">

![Página del rincón del compañero con tarjetas de escenarios](assets/print.png)

## Qué hace

- **Nota de beneficio (0–100)** — beneficio de compañía relatado (80 pts)
  más presencia regular hasta 6 h/día (20 pts).
- **Riesgo de apego (0–100)** — intensidad del apego (60), muchas horas al
  día (25) y contacto humano escaso por debajo de 4 h/día (15).
- **Riesgo de límites (0–100)** — sentimientos simulados (25), datos que
  salen del hogar (30), consentimiento confuso (25), vulnerabilidad (10),
  sin apagado fácil (5) y sin plan de salida (5).
- **Alertas y protecciones** — vigilar dependencia, contacto humano
  escaso, el robot alega sentimientos, muchos datos compartidos,
  consentimiento confuso, sin apagado, sin plan de salida, usuario
  vulnerable — cada una con una protección concreta, como programar
  tiempo humano primero, encuadre honesto («no siente»), modo de datos
  locales o involucrar a un cuidador.
- **Página trilingüe del rincón** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. Sillón ámbar, lámpara de pie y
  alfombra; haz clic en una tarjeta para ver barras, alertas y
  protecciones.

## Demo (datos ficticios, 2026-12-18)

```text
$ ./bin/ara2089 demo
ARA 2089 · Personal Robot Companion Scenarios — demo 2026-12-18
- A1 Morning Corner Chair       overall  76.2 ready       benefit 70.7 attachment-risk 28.2 boundary-risk 8.5
- A2 Care-Home Greeter          overall  68.6 safeguards  benefit 69.3 attachment-risk 38.3 boundary-risk 24.5
- B1 Always-On Confidant        overall  49.2 redesign    benefit 92.0 attachment-risk 90.0 boundary-risk 81.0
6 scenarios · mean overall 64.2 · ready 1 · safeguards 4 · redesign 1 · highest risk: Always-On Confidant
```

![Gráfico general frente a riesgo de límites](assets/grafico.svg)

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación.

```sh
./bin/ara2089 demo                             # demo sin conexión
./bin/ara2089 demo --json                      # demo en JSON
./bin/ara2089 evaluate exemplo/cenarios.json   # tus escenarios
./bin/ara2089 grafico assets/grafico.svg       # regenerar el gráfico
./bin/ara2089 serve                            # http://127.0.0.1:20890/
./bin/ara2089 --version
make check                                     # pruebas + diff del gráfico + demo + ejemplo
```

El JSON de entrada es un array de escenarios o `{"scenarios":[...]}`;
mira `exemplo/cenarios.json` para campos y rangos exactos.

## API (solo local, 127.0.0.1:20890)

- `GET /api/health` → `{"ok":true,"agente":"ara2089","porta":20890}`
- `GET /api/demo` → el análisis de la demo en JSON
- `POST /api/evaluate` con `{"scenarios":[...]}` → análisis completo en JSON

## Pruebas

```sh
node --test tests/*.test.ts   # notas, alertas, validación, servidor, i18n
```

Las pruebas de i18n verifican que los diccionarios EN/PT/ES comparten
exactamente las mismas claves, que el HTML servido incrusta los tres con
selector, inglés por defecto y preferencia en `localStorage`, y que los
tres README existen y se enlazan.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:20890`, sin CDN, sin telemetría y sin llamadas de red externa;
tus datos de escenario nunca salen de la máquina.

## Límites honestos

Es una ayuda de planificación sobre números que aportas. No observa nada
por sí mismo: sin sensores, sin conexión con el robot, sin diagnóstico.
**No** es una certificación clínica, psicológica ni ética y no sustituye
el cuidado profesional, la conversación familiar ni la documentación de
seguridad del fabricante. El apego y el beneficio son subjetivos; trata
las notas como guion estructurado de conversación, no como veredicto
sobre una persona.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
