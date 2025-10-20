# Photo Sorter App

## Descripción
Esta aplicación web permite organizar y visualizar colecciones de imágenes. Puedes cargar imágenes desde una carpeta local, reordenarlas mediante arrastrar y soltar, guardar el nuevo orden (lo que renombra los archivos), y ver las imágenes en un modal a pantalla completa. Para optimizar el rendimiento, la aplicación genera y utiliza miniaturas automáticamente.

## Características
- Carga de imágenes desde una ruta de directorio especificada.
- Ordenamiento de imágenes mediante arrastrar y soltar (Drag and Drop).
- Guardado del orden de las imágenes (renombra los archivos con prefijos numéricos).
- Generación y limpieza automática de miniaturas para un rendimiento óptimo.
- Visualización de imágenes en un modal a pantalla completa al hacer doble clic.
- Cierre del modal con el botón 'x' o la tecla `Escape`.
- Alternar el tamaño de la imagen dentro del modal (tamaño original vs. pantalla completa manteniendo proporciones) haciendo clic en la imagen.
- Checkbox para mostrar/ocultar los nombres de los archivos de imagen.

## Prerrequisitos
Antes de ejecutar la aplicación, asegúrate de tener instalado lo siguiente:
- [Node.js](https://nodejs.org/) (incluye npm)

Además, necesitarás instalar el paquete `sharp` para el procesamiento de imágenes. Navega hasta el directorio `PhotoSorterApp` en tu terminal y ejecuta:
```bash
npm install sharp
```

## Instalación
1. Clona este repositorio o descarga los archivos del proyecto.
2. Navega hasta el directorio `PhotoSorterApp` en tu terminal:
   ```bash
   cd D:\WORKSPACE\WORKSPACE_PORTFOLIO\ORGANIZADOR_IMAGENES\PhotoSorterApp
   ```
3. Instala las dependencias de Node.js:
   ```bash
   npm install
   ```
4. Instala el paquete `sharp` (si no lo hiciste en los prerrequisitos):
   ```bash
   npm install sharp
   ```

## Ejecución de la Aplicación
1. Desde el directorio `PhotoSorterApp` en tu terminal, inicia el servidor Node.js:
   ```bash
   node server.js
   ```
2. Verás un mensaje en la consola indicando que el servidor está escuchando. Por defecto, la aplicación se ejecuta en el puerto `3000`.
   ```
   Servidor escuchando en http://localhost:3000
   ```
3. Abre tu navegador web y navega a la siguiente dirección:
   [http://localhost:3000](http://localhost:3000)

## Modo de Uso
1.  **Cargar Imágenes:**
    *   En el campo de texto, ingresa la **ruta absoluta** a la carpeta que contiene tus imágenes (ej. `D:\MisFotos\Vacaciones`).
    *   Haz clic en el botón "Cargar Imágenes". El servidor generará miniaturas automáticamente (y las limpiará si es necesario) para un rendimiento óptimo.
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
-   Si realizas cambios en el código del backend (`server.js`), deberás **reiniciar el servidor Node.js** para que los cambios surtan efecto.
-   Si realizas cambios en el código del frontend (`public/script.js`, `public/style.css`, `public/index.html`), es posible que necesites realizar un **refresco forzado** en tu navegador (`Ctrl + Shift + R` o `Ctrl + F5` en Windows/Linux, `Cmd + Shift + R` en Mac) para ver los cambios, debido a la caché del navegador.
