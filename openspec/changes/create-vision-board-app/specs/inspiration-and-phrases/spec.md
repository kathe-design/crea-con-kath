# Capacidad: Inspiración y Frases Motivadoras (`inspiration-and-phrases`)

## Requisitos AGREGADOS

### Requisito: Panel derecho — Imágenes de inspiración y Google API gratuita
El panel superior derecho **Imágenes de inspiración** DEBE incluir un buscador (`"Buscar imágenes (viajes, estudio...)"`), botón de configuración **`API`**, filtros por categoría (`Todas`, `Viajes`, `Estudio`, `Salud`, `Finanzas`, `Hogar`), botón **`Subir`** para imágenes locales y una cuadrícula de 3 columnas.

#### Escenario: Buscar imágenes reales con Google Custom Search API o respaldo gratuito
- **DADO** que el usuario escribe una consulta (por ejemplo, `"playa"` o `"oficina"`) y pulsa **Buscar**
- **CUANDO** hay credenciales de **Google Custom Search JSON API** configuradas (en `.env` o en el modal **API**)
- **ENTONCES** la aplicación consulta Google Imágenes (capa gratuita 100 búsquedas/día) y muestra los resultados
- **Y** si no hay clave configurada, utiliza **Wikimedia Commons** gratuitamente sin necesidad de API key.

#### Escenario: Colocar una imagen de inspiración en el tablero
- **CUANDO** el usuario hace clic en una miniatura de **Imágenes de inspiración** (o la arrastra a una celda)
- **ENTONCES** si se arrastra, rellena esa celda; si se hace clic, rellena la celda seleccionada o la siguiente celda vacía.

### Requisito: Panel izquierdo — Frases inspiradoras rápidas
La sección **4. Frases inspiradoras** del panel izquierdo DEBE mostrar tarjetas clicables con icono inicial y el botón **Ver más frases →**.

#### Escenario: Insertar una frase rápida
- **CUANDO** el usuario hace clic en una frase como *"Sueña en grande."*
- **ENTONCES** se añade una tira de frase con estilo al centro del lienzo.

### Requisito: Panel derecho — Frases para tu Vision Board
El panel inferior derecho **Frases para tu Vision Board** DEBE incluir pestañas por categoría (`Motivación`, `Estudio`, `Trabajo`, `Vida`), tiras pastel con icono lateral y el botón **Ver más frases →**.

#### Escenario: Cambiar categoría y abrir biblioteca de frases
- **DADO** que está activa la pestaña **Motivación**
- **CUANDO** el usuario cambia a **Estudio**, **Trabajo** o **Vida**, o abre **Ver más frases →**
- **ENTONCES** puede filtrar frases existentes o escribir una frase propia para agregarla al tablero.
