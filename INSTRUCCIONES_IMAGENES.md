# Instrucciones para configurar las imágenes del catálogo

## Paso 1: Copiar y renombrar las imágenes

1. **Ubicación de las imágenes originales**: 
   - Busca la carpeta `elementos` en tu proyecto
   - Ahí están las imágenes: `minorista y mayorista.pdf_pages-to-jpg-0001.jpg`, etc.

2. **Crear la carpeta de destino**:
   - Ve a `src/assets/catalog/` (ya existe)

3. **Copiar y renombrar las imágenes**:
   Copia cada imagen con un nombre más simple:
   ```
   minorista y mayorista.pdf_pages-to-jpg-0001.jpg → imagen1.jpg
   minorista y mayorista.pdf_pages-to-jpg-0002.jpg → imagen2.jpg
   minorista y mayorista.pdf_pages-to-jpg-0003.jpg → imagen3.jpg
   ... y así sucesivamente hasta imagen17.jpg
   ```

## Paso 2: Actualizar el código

Una vez que tengas las imágenes en `src/assets/catalog/`, actualiza el archivo `Book.jsx`:

1. **Importar las imágenes** (agrega al inicio del archivo):
```javascript
import imagen1 from '../assets/catalog/imagen1.jpg';
import imagen2 from '../assets/catalog/imagen2.jpg';
import imagen3 from '../assets/catalog/imagen3.jpg';
import imagen4 from '../assets/catalog/imagen4.jpg';
import imagen5 from '../assets/catalog/imagen5.jpg';
import imagen6 from '../assets/catalog/imagen6.jpg';
import imagen7 from '../assets/catalog/imagen7.jpg';
import imagen8 from '../assets/catalog/imagen8.jpg';
import imagen9 from '../assets/catalog/imagen9.jpg';
import imagen10 from '../assets/catalog/imagen10.jpg';
import imagen11 from '../assets/catalog/imagen11.jpg';
import imagen12 from '../assets/catalog/imagen12.jpg';
import imagen13 from '../assets/catalog/imagen13.jpg';
import imagen14 from '../assets/catalog/imagen14.jpg';
import imagen15 from '../assets/catalog/imagen15.jpg';
import imagen16 from '../assets/catalog/imagen16.jpg';
import imagen17 from '../assets/catalog/imagen17.jpg';
```

2. **Reemplazar el array catalogImages**:
```javascript
const catalogImages = [
  imagen1, imagen2, imagen3, imagen4, imagen5, imagen6, imagen7, imagen8,
  imagen9, imagen10, imagen11, imagen12, imagen13, imagen14, imagen15, imagen16, imagen17
];
```

## Paso 3: Agregar zonas clicables (opcional)

Puedes agregar áreas clicables en cualquier página editando el objeto `hotspots`:

```javascript
const hotspots = {
  0: [{ x: 10, y: 70, w: 30, h: 10, url: 'https://wa.me/5491176422033?text=Hola! Me interesa la portada' }],
  1: [{ x: 50, y: 50, w: 40, h: 20, url: 'https://tu-link.com/producto-1' }],
  // ... más hotspots
};
```

- `x, y`: posición en porcentaje (0-100)
- `w, h`: ancho y alto en porcentaje
- `url`: enlace al que redirige

## Notas importantes

- Las imágenes se cargan automáticamente en el orden que aparecen en el array
- El tamaño del flipbook se ajusta automáticamente al tamaño de la primera imagen
- Si una imagen no carga, el sistema usa un tamaño por defecto
- El botón de WhatsApp está configurado con el número placeholder 1176422033
