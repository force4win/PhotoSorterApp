# Photo Sorter Desktop App

## Descripción
Esta aplicación de escritorio te permite organizar y visualizar colecciones de imágenes de forma local. Puedes cargar imágenes desde cualquier carpeta de tu sistema, reordenarlas mediante arrastrar y soltar, guardar el nuevo orden (lo que renombra los archivos), y ver las imágenes en un modal a pantalla completa. Para optimizar el rendimiento, la aplicación genera y utiliza miniaturas automáticamente.

## Características
- Aplicación de escritorio multiplataforma (Windows, macOS, Linux) construida con Electron.
- Carga de imágenes desde una ruta de directorio especificada en tu sistema de archivos local.
- Ordenamiento de imágenes mediante arrastrar y soltar (Drag and Drop).
- Guardado del orden de las imágenes (renombra los archivos con prefijos numéricos).
- Generación y limpieza automática de miniaturas para un rendimiento óptimo.
- Visualización de imágenes en un modal a pantalla completa al hacer doble clic.
- Cierre del modal con el botón 'x' o la tecla `Escape`.
- Alternar el tamaño de la imagen dentro del modal (tamaño original vs. pantalla completa manteniendo proporciones) haciendo clic en la imagen.
- Checkbox para mostrar/ocultar los nombres de los archivos de imagen.

## Prerrequisitos
Antes de ejecutar o construir la aplicación, asegúrate de tener instalado lo siguiente:
- [Node.js](https://nodejs.org/) (incluye npm)

Además, necesitarás instalar los paquetes `sharp`, `electron` y `electron-builder`. Navega hasta el directorio `PhotoSorterApp` en tu terminal y ejecuta:
```bash
npm install sharp electron electron-builder --save-dev
```
*(Nota: `electron` y `electron-builder` deben instalarse como dependencias de desarrollo (`--save-dev`). `sharp` ya está como dependencia normal.)*

## Instalación
1. Clona este repositorio o descarga los archivos del proyecto.
2. Navega hasta el directorio `PhotoSorterApp` en tu terminal:
   ```bash
   cd D:\WORKSPACE\WORKSPACE_PORTFOLIO\ORGANIZADOR_IMAGENES\PhotoSorterApp
   ```
3. Instala las dependencias del proyecto (incluyendo las de Electron y `sharp` si no lo hiciste en los prerrequisitos):
   ```bash
   npm install
   ```

## Ejecución de la Aplicación
### Modo Desarrollo
Para ejecutar la aplicación en modo desarrollo (con las herramientas de desarrollo de Electron disponibles):
1. Desde el directorio `PhotoSorterApp` en tu terminal, inicia la aplicación Electron:
   ```bash
   npm start
   ```
2. Se abrirá una ventana de la aplicación de escritorio.

### Construir un Ejecutable
Para crear un ejecutable independiente de la aplicación para tu sistema operativo:
1. Desde el directorio `PhotoSorterApp` en tu terminal, ejecuta el comando de construcción:
   ```bash
   npm run build
   ```
2. Los ejecutables se generarán en la carpeta `dist` dentro de tu directorio `PhotoSorterApp`.

## Modo de Uso
1.  **Cargar Imágenes:**
    *   En el campo de texto, ingresa la **ruta absoluta** a la carpeta que contiene tus imágenes (ej. `D:\MisFotos\Vacaciones` en Windows, o `/home/usuario/Imágenes` en Linux/macOS).
    *   Haz clic en el botón "Cargar Imágenes". El servidor interno de la aplicación generará miniaturas automáticamente (y las limpiará si es necesario) para un rendimiento óptimo.
2.  **Ordenar Imágenes:**
    *   Arrastra y suelta las miniaturas en la galería para cambiar su orden.
3.  **Guardar Orden:**
    *   Una vez que estés satisfecho con el orden, haz clic en el botón "Guardar Orden". Esto renombrará tus archivos de imagen en la carpeta original con prefijos numéricos (ej. `01_imagen.jpg`, `02_otra_imagen.jpg`) para reflejar el nuevo orden.
4.  **Mostrar/Ocultar Nombres:**
    *   Usa el checkbox "Mostrar Nombres" para alternar la visibilidad de los nombres de los archivos debajo de cada miniatura.
5.  **Ver Imagen en Pantalla Completa:**
    *   Haz doble clic en cualquier miniatura para abrir la imagen en un modal a pantalla completa.
    *   Dentro del modal, puedes hacer clic en la imagen para alternar entre su tamaño original (ajustado a la ventana) y un tamaño que ocupa todo el espacio disponible manteniendo las proporciones.
    *   Para cerrar el modal, haz clic en la 'x' en la esquina superior derecha o presiona la tecla `Escape`.

## Notas Importantes
-   Asegúrate de proporcionar siempre la **ruta absoluta** a tu carpeta de imágenes en el campo de entrada.
-   Si realizas cambios en el código (`main.js`, `server.js`, `public/script.js`, `public/style.css`, `public/index.html`), deberás **reiniciar la aplicación Electron** (cerrar la ventana y ejecutar `npm start` de nuevo) para que los cambios surtan efecto.
-   Para depurar problemas, puedes abrir las herramientas de desarrollo de Electron (generalmente `Ctrl+Shift+I` o `F12` en la ventana de la aplicación).