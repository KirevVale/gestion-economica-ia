# ClaroCuenta — Prototipo de gestión económica con IA

Prototipo visual interactivo de una plataforma web dirigida a responsables de micronegocios y pequeñas actividades de comercio y servicios. Representa la experiencia de usuario planteada en el estudio de prefactibilidad.

## Funciones demostrativas

- Panel de resumen con ingresos, costos, gastos y balance.
- Registro de movimientos con tipo, categoría, fecha y monto.
- Historial con filtros y búsqueda.
- Vista de indicadores y distribución de costos y gastos.
- Asistente demostrativo que explica indicadores predefinidos.
- Alertas informativas basadas en datos de ejemplo.
- Comparación de plan gratuito y Premium (Bs 29/mes).
- Interfaz adaptable a escritorio y dispositivos móviles.

## Alcance y limitaciones

Este repositorio contiene un **prototipo demostrativo, no un sistema financiero operativo**. Los datos son ficticios. Los movimientos agregados se conservan solo en la memoria de la página y se pierden al recargarla.

No incluye autenticación, persistencia, backend, conexión con Supabase/PostgreSQL, API de Gemini, pagos reales ni exportación funcional. El asistente no utiliza un modelo de IA: responde con explicaciones predefinidas para simular la experiencia.

La lógica conceptual mantiene la separación propuesta en el proyecto: los indicadores deben calcularse mediante reglas deterministas de la aplicación; la IA se limita a explicar resultados ya calculados. El balance mostrado resta costos y gastos registrados a los ingresos, y no equivale necesariamente a utilidad contable ni a efectivo disponible.

Las cifras y fechas visibles son datos de demostración, no resultados financieros reales ni proyecciones comerciales.

## Publicar con GitHub Pages

1. Abre **Settings → Pages** en este repositorio.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera a que GitHub Pages termine la publicación.

La dirección esperada es: https://kirevvale.github.io/gestion-economica-ia/

## Archivos

- `index.html`: estructura y pantallas.
- `styles.css`: identidad visual y diseño responsive.
- `app.js`: navegación, datos de muestra e interacciones simuladas.

## Tecnologías

HTML, CSS y JavaScript sin framework ni dependencias de compilación. La tipografía se carga desde Google Fonts; si no hay conexión, se utilizan fuentes de reserva del sistema.
