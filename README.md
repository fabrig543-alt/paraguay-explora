# Paraguay Explora

Aplicación móvil desarrollada con Ionic y Angular que permite explorar destinos turísticos del Paraguay, consultar información e imágenes, descubrir lugares por categorías y guardar destinos favoritos.

## Autor

- **Fabrizzio Giménez**

## Tecnologías utilizadas

- Ionic Framework
- Angular
- TypeScript
- Capacitor
- RxJS
- HTML y SCSS
- JSON

## Funcionalidades principales

- **Destinos:** visualización de destinos turísticos del Paraguay.
- **Búsqueda:** permite localizar destinos mediante un buscador.
- **Detalle:** consulta de información, ubicación y fotografías de cada destino.
- **Categorías:** organización de destinos por naturaleza, historia, aventura, ciudades y cultura.
- **Favoritos:** permite guardar y consultar destinos seleccionados.
- **Navegación:** tres pestañas principales: Destinos, Categorías y Favoritos.
- **Carga y errores:** indicadores de carga y mensajes cuando ocurre un error al obtener los datos.

## Capturas de pantalla

### 1. Destinos

Pantalla principal para explorar los destinos turísticos del Paraguay.

![Destinos](screenshots/destinos-principal.png)

Detalle y galería de un destino turístico.

![Detalle de destino](screenshots/destino-detalle-trinidad.png)

### 2. Categorías

Clasificación de los destinos según el tipo de experiencia.

![Categorías](screenshots/categorias-principal.png)

Ejemplo de filtrado por categoría.

![Destinos de naturaleza](screenshots/categorias-destinos-naturaleza.png)

### 3. Favoritos

Pantalla principal de destinos guardados.

![Favoritos](screenshots/favoritos-principal.png)

Listado de lugares favoritos.

![Listado de favoritos](screenshots/favoritos-listado.png)

## Fuente de datos

La aplicación utiliza un archivo JSON local:

`src/assets/data/destinos.json`

Los datos se consumen mediante un servicio de Angular.

## Estructura principal del proyecto

```text
src/
├── app/
│   ├── pages/
│   │   ├── tab1/
│   │   ├── tab2/
│   │   └── tab3/
│   ├── services/
│   └── tabs/
├── assets/
│   └── data/
│       └── destinos.json
└── environments/
```

## Instalación y ejecución

Instalar las dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
ionic serve
```

Generar la compilación web:

```bash
npm run build
```

## Android

Sincronizar el proyecto con Android:

```bash
npx cap sync android
```

Abrir el proyecto en Android Studio:

```bash
npx cap open android
```

## Descarga de la aplicación

La versión Android se encuentra disponible en GitHub Releases.

[Descargar Paraguay Explora v1.0.0 (APK)](https://github.com/fabrig543-alt/paraguay-explora/releases/tag/v1.0.0)

En la sección **Assets**, seleccionar el archivo `app-debug.apk`.

## Repositorio

[https://github.com/fabrig543-alt/paraguay-explora](https://github.com/fabrig543-alt/paraguay-explora)