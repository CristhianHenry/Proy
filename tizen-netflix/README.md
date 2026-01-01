# Netflix Personal - Aplicación Tizen para Samsung Smart TV

Plataforma estilo Netflix desarrollada para Samsung Tizen OS de uso personal.

## Características

- Interfaz moderna tipo Netflix
- Navegación con control remoto Samsung
- Reproductor de video integrado
- Catálogo personalizable de contenido
- Sistema de "Mi Lista" para guardar favoritos
- Diseño responsive y optimizado para TV
- Soporte para múltiples categorías (Películas, Series, Documentales)

## Requisitos

- Samsung Smart TV con Tizen OS 6.0 o superior
- Tizen Studio 4.0+ (para desarrollo)
- Certificado de desarrollador Samsung (para instalación en TV)

## Estructura del Proyecto

```
tizen-netflix/
├── config.xml              # Configuración de la aplicación Tizen
├── index.html              # Página principal
├── icon.png                # Ícono de la aplicación
├── css/
│   └── style.css          # Estilos de la aplicación
├── js/
│   ├── app.js             # Lógica principal de la aplicación
│   ├── data.js            # Catálogo de contenido
│   ├── navigation.js      # Sistema de navegación para control remoto
│   └── player.js          # Reproductor de video
├── images/                 # Carpeta para imágenes
└── data/                   # Carpeta para datos adicionales
```

## Configuración

### 1. Personalizar el Catálogo de Contenido

Edita el archivo `js/data.js` para agregar tu propio contenido:

```javascript
{
    id: 1,
    title: 'Título de tu película',
    thumbnail: 'URL_de_la_miniatura.jpg',
    video: 'URL_de_tu_video.mp4',
    description: 'Descripción del contenido',
    year: 2024,
    duration: '2h 15m',
    rating: '13+'
}
```

**Importante**: Debes proporcionar las URLs reales de tus videos y miniaturas. Puedes usar:
- Videos locales en tu red (servidor HTTP local)
- Videos alojados en servicios de streaming personales
- URLs públicas de contenido que tengas permiso para usar

### 2. Formatos de Video Soportados

Tizen soporta los siguientes formatos:
- MP4 (H.264/AVC, H.265/HEVC)
- WebM
- MKV
- AVI

### 3. Configurar Servidor de Medios (Opcional)

Para servir videos desde tu computadora:

**Opción 1: Usar Python SimpleHTTPServer**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Opción 2: Usar Node.js http-server**
```bash
npm install -g http-server
http-server -p 8000
```

Luego actualiza las URLs en `data.js`:
```javascript
video: 'http://TU_IP_LOCAL:8000/videos/pelicula.mp4'
```

## Instalación en Samsung Smart TV

### Método 1: Usando Tizen Studio (Recomendado)

1. **Instalar Tizen Studio**
   - Descarga desde: https://developer.samsung.com/tizen/studio
   - Instala los paquetes necesarios para TV

2. **Configurar Certificado de Desarrollador**
   ```bash
   # En Tizen Studio, ve a:
   Tools > Certificate Manager > Create New Certificate
   ```

3. **Habilitar Modo Desarrollador en TV**
   - En tu Samsung TV, ve a Apps
   - Ingresa: 12345 (aparecerá el menú de desarrollador)
   - Activa "Developer Mode"
   - Ingresa la IP de tu computadora
   - Reinicia la TV

4. **Conectar y Desplegar**
   ```bash
   # Conectar a la TV
   sdb connect TU_TV_IP:26101

   # Verificar conexión
   sdb devices

   # Empaquetar aplicación
   tizen package -t wgt -s CERTIFICADO

   # Instalar en TV
   tizen install -n TizenNetflix.wgt -t TU_TV_ID
   ```

### Método 2: Usando Web Simulator

Para pruebas en navegador:
1. Abre `index.html` en Chrome/Firefox
2. Usa las teclas de flecha para navegar
3. Enter para seleccionar

## Uso de la Aplicación

### Navegación con Control Remoto

- **Flechas**: Navegar entre elementos
- **Enter/OK**: Seleccionar
- **Return/Back**: Volver atrás
- **Play/Pause**: Reproducir/Pausar video
- **Rewind/Forward**: Retroceder/Avanzar 10 segundos

### Categorías Disponibles

- **Inicio**: Muestra todo el contenido
- **Películas**: Filtro de películas
- **Series**: Filtro de series
- **Documentales**: Filtro de documentales
- **Mi Lista**: Contenido guardado como favorito

## Personalización Adicional

### Cambiar Colores

Edita `css/style.css`:

```css
/* Color principal (rojo Netflix) */
background-color: #e50914;

/* Cambiar por tu color preferido */
background-color: #tu-color;
```

### Modificar Logo

Edita `index.html` línea 7:

```html
<h1>TU NOMBRE</h1>
```

### Agregar Más Categorías

1. Edita `js/data.js` y agrega nueva categoría:
```javascript
miNuevaCategoria: [
    { /* tus items */ }
]
```

2. Agrega nueva fila en `index.html`
3. Actualiza la navegación en `js/app.js`

## Depuración

### Ver Logs en TV

```bash
# Conectar a TV
sdb connect TU_TV_IP:26101

# Ver logs
sdb dlog ConsoleMessage
```

### Inspector Web

1. En Chrome, ve a: `chrome://inspect`
2. Conecta tu TV
3. Inspecciona la aplicación

## Problemas Comunes

### Video no se reproduce

- Verifica que la URL del video sea accesible desde la TV
- Confirma que el formato sea compatible
- Revisa que no haya problemas de CORS si usas servidor externo

### Navegación no funciona

- Asegúrate de que los elementos tengan la clase `focusable`
- Verifica que Tizen TV Input Device API esté disponible

### Imágenes no cargan

- Usa URLs absolutas en lugar de relativas
- Verifica permisos en `config.xml`

## Recursos Adicionales

- [Documentación Tizen](https://developer.samsung.com/smarttv/develop/specifications/general-specifications.html)
- [Tizen Web API](https://developer.samsung.com/smarttv/develop/api-references/tizen-web-device-api-references.html)
- [Guía AVPlay](https://developer.samsung.com/smarttv/develop/guides/multimedia/media-playback.html)

## Licencia

Uso personal únicamente. Asegúrate de tener los derechos necesarios sobre el contenido que agregues.

## Notas de Seguridad

- Esta aplicación es solo para uso personal
- No distribuyas contenido con derechos de autor
- Usa solo contenido del cual tengas los derechos o permisos

## Soporte

Para reportar problemas o sugerencias, puedes:
- Revisar la documentación de Tizen
- Consultar foros de desarrolladores Samsung
- Modificar el código según tus necesidades

---

**Creado para uso personal en Samsung Tizen OS**
