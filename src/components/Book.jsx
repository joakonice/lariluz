import React, { useState, useEffect } from 'react'
import HTMLFlipBook from "react-pageflip";

// Importar el logo de Lariluz
import lariluzLogo from '../assets/lariluz_logo.png';

// Importar logos de redes sociales
import instagramLogo from '../assets/instagram.png';
import facebookLogo from '../assets/facebook.png';
import whatsappLogo from '../assets/whatsapp.png';

// Importar todas las imágenes del catálogo
import imagen1 from '../assets/catalog/imagen1.jpg';
import imagen2 from '../assets/catalog/imagen2.jpg';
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

function Book() {

  // 1) Lista de imágenes del catálogo Lariluz
  const catalogImages = [
    imagen1, imagen2, imagen4, imagen5, imagen6, imagen7, imagen8,
    imagen9, imagen10, imagen11, imagen12, imagen13, imagen14, imagen15, imagen16, imagen17
  ];

  // 2) Estados para el flipbook
  const [pageSize, setPageSize] = useState({ width: 368, height: 552 }); // 15% más grande que antes (320->368, 480->552)
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // 3) Limitador de scroll robusto
  useEffect(() => {
    const limitScroll = () => {
      const root = document.getElementById('root');
      if (root) {
        const maxScroll = root.scrollHeight - root.clientHeight;
        if (root.scrollTop > maxScroll) {
          root.scrollTop = maxScroll;
        }
      }
    };

    const handleScroll = (e) => {
      e.preventDefault();
      limitScroll();
    };

    const handleWheel = (e) => {
      const root = document.getElementById('root');
      if (root) {
        const maxScroll = root.scrollHeight - root.clientHeight;
        const currentScroll = root.scrollTop;
        
        if ((e.deltaY > 0 && currentScroll >= maxScroll) || 
            (e.deltaY < 0 && currentScroll <= 0)) {
          e.preventDefault();
        }
      }
    };

    // Agregar event listeners
    document.addEventListener('scroll', handleScroll, { passive: false });
    document.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      document.removeEventListener('scroll', handleScroll);
      document.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // 4) Cargar el tamaño de la primera imagen y ajustarlo para web
  useEffect(() => {
    if (catalogImages.length > 0) {
      const img = new Image();
      img.onload = () => {
        // Tamaño 15% más grande que antes
        const maxWidth = 368;  // Ancho máximo para web (320 + 15%)
        const maxHeight = 552; // Alto máximo para web (480 + 15%)
        
        // Calcular el tamaño proporcional
        let width = img.naturalWidth;
        let height = img.naturalHeight;
        
        // Si la imagen es más grande que nuestros límites, escalarla proporcionalmente
        if (width > maxWidth || height > maxHeight) {
          const widthRatio = maxWidth / width;
          const heightRatio = maxHeight / height;
          const ratio = Math.min(widthRatio, heightRatio);
          
          width = Math.floor(width * ratio);
          height = Math.floor(height * ratio);
        }
        
        setPageSize({ width, height });
        setImagesLoaded(true);
      };
      img.onerror = () => {
        console.log('Error cargando imagen, usando tamaño por defecto');
        setImagesLoaded(true);
      };
      img.src = catalogImages[0];
    }
  }, []);

  // 5) Si las imágenes no han cargado, mostrar mensaje
  if (!imagesLoaded) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div className="catalog-title">
          <h1>Lariluz</h1>
        </div>
        <div style={{ color: 'white', fontSize: '18px' }}>
          Cargando catálogo...
        </div>
      </div>
    );
  }

  // 3) Hotspots por página: zonas clicables para cada producto
  //    x, y: posición en porcentaje (0-100) desde la esquina superior izquierda
  //    w, h: ancho y alto en porcentaje
  //    producto: nombre del producto para el mensaje de WhatsApp
  const hotspots = {

    0: [],
    
    1: [],
 
    2: [
      { x: 63, y: 2, w: 35, h: 35, producto: 'Velón' },
      { x: 5, y: 33, w: 35, h: 35, producto: 'Espiral' },
      { x: 63, y: 65, w: 35, h: 35, producto: 'Vela Torneada' }
    ],
    
    3: [
      { x: 54, y: 2, w: 43, h: 43, producto: 'Mini-Espiral' },
      { x: 2, y: 58, w: 43, h: 40, producto: 'Mini-Velón' }
    ],
    
  
    4: [
      { x: 54, y: 2, w: 43, h: 43, producto: 'Buda' },
      { x: 2, y: 58, w: 43, h: 40, producto: 'Sol y Luna' }
    ],
  
    5: [
      { x: 63, y: 2, w: 35, h: 35, producto: 'Mariposa-Calavera' },
      { x: 5, y: 33, w: 35, h: 35, producto: 'Mariposa-Serpiente' },
      { x: 63, y: 65, w: 35, h: 35, producto: 'Mariposa-Memento' }
    ],
    

    6: [
      { x: 11.5, y: 2, w: 35, h: 27, producto: 'Cáctus' },
      { x: 10, y: 50, w: 35, h: 27, producto: 'Árbol Torneado' },
      { x: 56, y: 50, w: 35, h: 27, producto: 'Suculenta' },
      { x: 56, y: 2, w: 35, h: 27, producto: 'Peonia' }
    ],
    
 
    7: [
      { x: 57, y: 2, w: 41, h: 35, producto: 'Mini-Oso' },
      { x: 1, y: 33, w: 41, h: 35, producto: 'Jirafa' },
      { x: 57, y: 65, w: 41, h: 35, producto: 'Mini-León' }
    ],
    

    8: [
      { x: 11.5, y: 2, w: 35, h: 27, producto: 'Abrazo' },
      { x: 10, y: 50, w: 35, h: 27, producto: 'Medio Rostro' },
      { x: 56, y: 50, w: 35, h: 27, producto: 'Rostro Ovalado' },
      { x: 56, y: 2, w: 35, h: 27, producto: 'Rostro Cuadrado' }
    ],
    
    // Página 11 - Productos de arte (ahora índice 10)
    10: [
    ],
    
    // Página 12 - Más productos de arte (ahora índice 11)
    11: [
    ],
    
    // Páginas restantes (ajustar según el contenido real)
    12: [], 13: [], 14: [], 15: []
  };

  // Función para generar enlace de WhatsApp
  const generateWhatsAppLink = (producto) => {
    const message = `Hola! Me interesa el producto "${producto}" de Lariluz. ¿Podrías darme más información sobre precios y disponibilidad?`;
    return `https://wa.me/5491176422033?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      {/* Logo Lariluz arriba de la página */}
      <div className="catalog-title">
        <img src={lariluzLogo} alt="Lariluz" className="lariluz-logo" />
      </div>
      
      <HTMLFlipBook 
        width={pageSize.width} 
        height={pageSize.height}
        maxShadowOpacity={0.5}
        drawShadow={true}
        showCover={true}
        size='fixed'
        onFlip={(e) => {
          // Limitador de scroll específico para el flipbook
          setTimeout(() => {
            const root = document.getElementById('root');
            if (root) {
              const maxScroll = root.scrollHeight - root.clientHeight;
              if (root.scrollTop > maxScroll) {
                root.scrollTop = maxScroll;
              }
            }
          }, 100);
        }}
      >
        {catalogImages.map((src, idx) => (
          <div className="page" key={src}>
            <div className="page-content" style={{ padding: 0 }}>
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <img 
                  src={src} 
                  alt={`Lariluz página ${idx + 1}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} 
                />
                {(hotspots[idx] || []).map((h, i) => (
                  <a
                    key={i}
                    href={generateWhatsAppLink(h.producto)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hotspot"
                    style={{
                      position: 'absolute',
                      left: `${h.x}%`,
                      top: `${h.y}%`,
                      width: `${h.w}%`,
                      height: `${h.h}%`,
                      borderRadius: 6,
                      cursor: 'pointer',
                      // Comentado: muestra el área si quieres ajustar visualmente
                      // outline: '2px dashed rgba(255,255,255,0.6)'
                    }}
                    title={`Hacer clic para consultar sobre ${h.producto}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </HTMLFlipBook>

      {/* Footer con redes sociales */}
      <footer className="footer">
        <h3>Síguenos en nuestras redes</h3>
        <div className="social-links">
          <a 
            href="https://www.instagram.com/lariluz____/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link-logo"
            title="Instagram"
          >
            <img src={instagramLogo} alt="Instagram" className="social-logo" />
          </a>
          <a 
            href="https://www.facebook.com/lariluz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link-logo"
            title="Facebook"
          >
            <img src={facebookLogo} alt="Facebook" className="social-logo" />
          </a>
          <a 
            href="https://wa.me/5491176422033?text=Hola! Me interesa conocer más sobre los productos de Lariluz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link-logo"
            title="WhatsApp"
          >
            <img src={whatsappLogo} alt="WhatsApp" className="social-logo" />
          </a>
        </div>
      </footer>

    </>
  );
}

export default Book