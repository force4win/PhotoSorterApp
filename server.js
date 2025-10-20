const express = require('express');
const path = require('path');
const fs = require('fs');
const fsPromises = require('fs/promises'); // Import fs/promises for async operations
const sharp = require('sharp'); // Import sharp

const app = express();
const port = 3000;
const imagesDir = path.join(__dirname, 'images');

// Function to ensure the thumbnails directory exists
async function ensureThumbnailDirectory(imageDirPath) {
    const thumbnailDirPath = path.join(imageDirPath, 'thumbnails');
    try {
        await fsPromises.access(thumbnailDirPath);
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log(`Creating thumbnails directory: ${thumbnailDirPath}`);
            await fsPromises.mkdir(thumbnailDirPath, { recursive: true });
        } else {
            console.error(`Error accessing or creating thumbnail directory: ${error}`);
            throw error;
        }
    }
}

// Middleware para parsear JSON que envía el frontend
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));
// Servir las imágenes desde la carpeta 'images'
app.use('/images', express.static(imagesDir));

// Endpoint de API para obtener la lista de imágenes
app.get('/api/images', async (req, res) => {
    const dirPath = req.query.dir;
    if (!dirPath) {
        return res.status(400).json({ error: 'La ruta del directorio es obligatoria.' });
    }

    try {
        await ensureThumbnailDirectory(dirPath);
        const thumbnailDirPath = path.join(dirPath, 'thumbnails');

        const files = await fsPromises.readdir(dirPath);
        const imageFiles = files.filter(file => /\.(jpg|jpeg|png|gif)$/i.test(file));

        // Cleanup orphaned thumbnails
        try {
            const existingThumbnails = await fsPromises.readdir(thumbnailDirPath);
            const fullImageFilenames = new Set(imageFiles);

            await Promise.all(existingThumbnails.map(async thumbFile => {
                if (!fullImageFilenames.has(thumbFile)) {
                    const orphanedThumbnailPath = path.join(thumbnailDirPath, thumbFile);
                    console.log(`Deleting orphaned thumbnail: ${orphanedThumbnailPath}`);
                    await fsPromises.unlink(orphanedThumbnailPath);
                }
            }));
        } catch (cleanupError) {
            console.warn('Could not perform thumbnail cleanup (e.g., directory not found yet):', cleanupError.message);
        }

        console.log('Received dirPath:', dirPath);
        console.log('Found imageFiles:', imageFiles);

        imageFiles.sort((a, b) => {
            const numA = parseInt(a.match(/^(\d+)/)?.[1] || '0', 10);
            const numB = parseInt(b.match(/^(\d+)/)?.[1] || '0', 10);
            return numA - numB;
        });

        const imagesData = await Promise.all(imageFiles.map(async file => {
            const fullImagePath = path.join(dirPath, file);
            const thumbnailPath = path.join(thumbnailDirPath, file);

            // Check if thumbnail exists, if not, generate it
            try {
                await fsPromises.access(thumbnailPath);
            } catch (error) {
                if (error.code === 'ENOENT') {
                    console.log(`Generating thumbnail for: ${file}`);
                    await sharp(fullImagePath)
                        .resize(300, 300, { fit: sharp.fit.inside, withoutEnlargement: true })
                        .toFile(thumbnailPath);
                } else {
                    console.error(`Error accessing thumbnail for ${file}:`, error);
                }
            }

            const fullImageUrl = `http://localhost:3000/api/image?dir=${encodeURIComponent(dirPath)}&filename=${encodeURIComponent(file)}&t=${new Date().getTime()}`;
            const thumbnailUrl = `http://localhost:3000/api/image?dir=${encodeURIComponent(thumbnailDirPath)}&filename=${encodeURIComponent(file)}&t=${new Date().getTime()}`;
            return { filename: file, fullImageUrl, thumbnailUrl };
        }));

        res.json(imagesData);
    } catch (err) {
        console.error('Error al procesar imágenes:', err);
        return res.status(500).json({ error: 'No se pudieron procesar las imágenes.' });
    }
});

// Endpoint para servir una imagen específica
app.get('/api/image', (req, res) => {
    const { dir, filename } = req.query;
    if (!dir || !filename) {
        console.error('[/api/image] Faltan los parámetros de directorio o nombre de archivo.');
        return res.status(400).json({ error: 'Faltan los parámetros de directorio o nombre de archivo.' });
    }

    const imagePath = path.join(dir, filename);
    console.log('[/api/image] Attempting to serve image from path:', imagePath);

    // Validar que la ruta de la imagen esté dentro de una carpeta permitida si es necesario
    // Por simplicidad, aquí se confía en la ruta, pero en producción se necesita más seguridad.

    fs.access(imagePath, fs.constants.F_OK, (err) => {
        if (err) {
            console.error('[/api/image] Error accessing image at path:', imagePath, 'Error:', err);
            return res.status(404).send('Imagen no encontrada.');
        }
        res.sendFile(imagePath);
    });
});


// Endpoint para guardar el nuevo orden
app.post('/api/save-order', (req, res) => {
    const { orderedFiles, directoryPath } = req.body;

    if (!orderedFiles || !Array.isArray(orderedFiles) || !directoryPath) {
        return res.status(400).json({ error: 'La lista de archivos o la ruta del directorio es inválida.' });
    }

    const tempOperations = [];
    const finalOperations = [];

    orderedFiles.forEach((file, index) => {
        const oldPath = path.join(directoryPath, file);
        const tempName = `${Date.now()}_${index}_${file}`;
        const tempPath = path.join(directoryPath, tempName);
        tempOperations.push({ old: oldPath, new: tempPath, finalName: file });
    });

    tempOperations.forEach((op, index) => {
        const cleanName = op.finalName.replace(/^\d+_/,'');
        const finalName = `${String(index + 1).padStart(2, '0')}_${cleanName}`;
        const finalPath = path.join(directoryPath, finalName);
        finalOperations.push({ old: op.new, new: finalPath });
    });

  // Función para ejecutar una lista de operaciones de renombrado en serie
  const executeRenames = (operations, onComplete) => {
    const next = () => {
      if (operations.length === 0) {
        if (onComplete) onComplete();
        return;
      }
      const op = operations.shift();
      fs.rename(op.old, op.new, (err) => {
        if (err) {
          // Si el archivo no existe, puede que ya se haya procesado, continuamos
          if (err.code === 'ENOENT') {
            next();
            return;
          }
          console.error(`Error al renombrar ${op.old} a ${op.new}:`, err);
          // Detener en caso de otro error
          return res.status(500).json({ error: 'Ocurrió un error al renombrar los archivos.' });
        }
        next();
      });
    };
    next();
  };

  // Ejecutar primero los renombrados a temporal, y luego a final
  executeRenames(tempOperations, () => {
    executeRenames(finalOperations, () => {
      res.json({ success: true, message: 'Orden guardado correctamente.' });
    });
  });
});


// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
