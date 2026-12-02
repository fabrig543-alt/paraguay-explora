
# Paraguay Explora

Aplicación móvil desarrollada con Ionic y Angular que permite explorar destinos turísticos del Paraguay, conocer información sobre ellos, descubrir lugares por categorías y guardar destinos favoritos.

## Autor

- Fabrizzio Giménez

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
- **Búsqueda:** permite buscar destinos.
- **Detalle:** consulta de información e imágenes de cada destino.
- **Categorías:** organización de destinos por categorías.
- **Favoritos:** permite guardar y consultar destinos favoritos.
- **Navegación:** tres pestañas principales: Destinos, Categorías y Favoritos.
- **Carga y errores:** indicadores de carga y mensajes cuando ocurre un error al obtener los datos.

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

Para sincronizar el proyecto con Android:

```bash
npx cap sync android
```

Para abrir el proyecto en Android Studio:

```bash
npx cap open android
```

## Repositorio

https://github.com/fabrig543-alt/paraguay-explora
