# Guía de Hotspots (Zonas Clicables) - Lariluz

## 📍 Cómo funcionan los hotspots

Los hotspots son zonas invisibles clicables sobre las imágenes del catálogo. Cuando un usuario hace clic en un producto, se abre WhatsApp con un mensaje personalizado.

## 🎯 Productos configurados

### Página 2 (índice 1)
- **Buda**: Posición 15%, 25% - Tamaño 35% x 15%
- **Sol y Luna**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 3 (índice 2)
- **Cáctus**: Posición 15%, 25% - Tamaño 35% x 15%
- **Peonia**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 4 (índice 3)
- **Árbol Torneado**: Posición 15%, 25% - Tamaño 35% x 15%
- **Suculenta**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 5 (índice 4)
- **Mariposa-Calavera**: Posición 15%, 25% - Tamaño 35% x 15%
- **Mariposa-Serpiente**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 6 (índice 5)
- **Mariposa-Memento**: Posición 15%, 25% - Tamaño 35% x 15%
- **Mini-Oso**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 7 (índice 6)
- **Jirafa**: Posición 15%, 25% - Tamaño 35% x 15%
- **Mini-León**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 8 (índice 7)
- **Velón**: Posición 15%, 25% - Tamaño 35% x 15%
- **Espiral**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 9 (índice 8)
- **Vela Torneada**: Posición 15%, 25% - Tamaño 35% x 15%
- **Mini-Espiral**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 10 (índice 9)
- **Mini-Velón**: Posición 15%, 25% - Tamaño 35% x 15%

### Página 11 (índice 10)
- **Abrazo**: Posición 15%, 25% - Tamaño 35% x 15%
- **Rostro Cuadrado**: Posición 50%, 25% - Tamaño 35% x 15%

### Página 12 (índice 11)
- **Medio Rostro**: Posición 15%, 25% - Tamaño 35% x 15%
- **Rostro Ovalado**: Posición 50%, 25% - Tamaño 35% x 15%

## ⚙️ Cómo ajustar las posiciones

Para ajustar las posiciones de los hotspots, edita el archivo `src/components/Book.jsx`:

```javascript
const hotspots = {
  // Página X (índice Y)
  Y: [
    { x: 15, y: 25, w: 35, h: 15, producto: 'Nombre del Producto' }
  ]
};
```

### Parámetros:
- **x**: Posición horizontal desde la izquierda (0-100%)
- **y**: Posición vertical desde arriba (0-100%)
- **w**: Ancho de la zona clicable (0-100%)
- **h**: Alto de la zona clicable (0-100%)
- **producto**: Nombre del producto para el mensaje de WhatsApp

## 🔧 Para mostrar las zonas visualmente (debug)

Descomenta esta línea en el código:
```javascript
// outline: '2px dashed rgba(255,255,255,0.6)'
```

Esto mostrará bordes blancos alrededor de cada zona clicable.

## 📱 Mensaje de WhatsApp

Cada producto genera un mensaje personalizado:
```
Hola! Me interesa el producto "[NOMBRE]" de Lariluz. ¿Podrías darme más información sobre precios y disponibilidad?
```

## 📞 Número de WhatsApp

Actualmente configurado: **5491176422033**

Para cambiar el número, edita la función `generateWhatsAppLink` en `Book.jsx`.

## 🎨 Estilos visuales

Los hotspots tienen:
- Fondo verde transparente al hacer hover
- Borde verde
- Efecto de escala al pasar el mouse
- Cursor pointer
- Tooltip con el nombre del producto
