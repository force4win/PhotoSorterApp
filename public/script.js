document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('gallery');
    const saveOrderBtn = document.getElementById('save-order-btn');
    const pathInput = document.getElementById('path-input');
    const loadImagesBtn = document.getElementById('load-images-btn');
    const toggleNamesCheckbox = document.getElementById('toggle-names');
    const browseFolderBtn = document.getElementById('browse-folder-btn'); // New reference

    // Referencias a elementos del modal
    const imageModal = document.getElementById('image-modal');
    const fullImage = document.getElementById('full-image');
    const closeButton = document.querySelector('.close-button');

    // Función para cargar las imágenes en la galería
    async function loadImages(directoryPath) {
        try {
            const response = await fetch(`http://localhost:3000/api/images?dir=${encodeURIComponent(directoryPath)}`);
            if (!response.ok) {
                throw new Error('No se pudieron cargar las imágenes.');
            }
            const imageFiles = await response.json();

            gallery.innerHTML = ''; // Limpiar la galería antes de agregar nuevas imágenes

            imageFiles.forEach(imageData => {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                // Usar thumbnailUrl para la vista de galería
                item.style.backgroundImage = `url('${imageData.thumbnailUrl}')`;
                // Guardar el nombre del archivo y la URL completa para el modal
                item.dataset.filename = imageData.filename;
                item.dataset.fullImageUrl = imageData.fullImageUrl; // Guardar la URL completa para el modal

                const filenameDisplay = document.createElement('div');
                filenameDisplay.className = 'image-filename';
                filenameDisplay.textContent = imageData.filename;
                item.appendChild(filenameDisplay);

                gallery.appendChild(item);

                // Event listener para doble clic en la imagen
                item.addEventListener('dblclick', () => {
                    fullImage.src = item.dataset.fullImageUrl;
                    imageModal.style.display = 'flex'; // Mostrar el modal
                });
            });
            // Aplicar el estado inicial del checkbox después de cargar las imágenes
            if (!toggleNamesCheckbox.checked) {
                gallery.classList.add('hide-filenames');
            } else {
                gallery.classList.remove('hide-filenames');
            }

        } catch (error) {
            console.error('Error:', error);
            gallery.innerHTML = '<p>Error al cargar las imágenes. Asegúrate de que el servidor está funcionando y la ruta es correcta.</p>';
        }
    }

    // Inicializa SortableJS para permitir arrastrar y soltar
    new Sortable(gallery, {
        animation: 150, // Animación suave al mover elementos
        ghostClass: 'sortable-ghost' // Clase CSS para el elemento "fantasma" que se arrastra
    });

    // Event listener para el botón de cargar imágenes
    loadImagesBtn.addEventListener('click', () => {
        const directoryPath = pathInput.value;
        if (directoryPath) {
            loadImages(directoryPath);
        }
    });

    // Event listener for the browse folder button
    browseFolderBtn.addEventListener('click', async () => {
        const selectedPath = await window.electronAPI.selectFolder();
        if (selectedPath) {
            pathInput.value = selectedPath;
        }
    });

    // Event listener para el checkbox de mostrar/ocultar nombres
    toggleNamesCheckbox.addEventListener('change', () => {
        if (!toggleNamesCheckbox.checked) {
            gallery.classList.add('hide-filenames');
        } else {
            gallery.classList.remove('hide-filenames');
        }
    });

    // Event listeners para el modal
    closeButton.addEventListener('click', () => {
        imageModal.style.display = 'none';
        fullImage.classList.remove('modal-content-fullscreen'); // Reset size when closing
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && imageModal.style.display === 'flex') {
            imageModal.style.display = 'none';
            fullImage.classList.remove('modal-content-fullscreen'); // Reset size when closing
        }
    });

    fullImage.addEventListener('click', () => {
        fullImage.classList.toggle('modal-content-fullscreen');
    });

    // Event listener para el botón de guardar
    saveOrderBtn.addEventListener('click', async () => {
        const items = gallery.querySelectorAll('.gallery-item');
        const orderedFiles = Array.from(items).map(item => item.dataset.filename);
        const directoryPath = pathInput.value;

        if (!directoryPath) {
            alert('Por favor, ingresa una ruta a la carpeta de imágenes antes de guardar.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/save-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ orderedFiles, directoryPath }),
            });

            const result = await response.json();

            if (result.success) {
                alert('¡Orden guardado con éxito!');
                loadImages(directoryPath); // Recargar la galería para mostrar los nuevos nombres
            } else {
                throw new Error(result.error || 'Error desconocido al guardar el orden.');
            }
        } catch (error) {
            console.error('Error al guardar:', error);
            alert(`Error al guardar el orden: ${error.message}`);
        }
    });
});
