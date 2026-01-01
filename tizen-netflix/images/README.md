# Carpeta de Imágenes

Coloca las miniaturas y fondos de tus contenidos aquí.

## Estructura Recomendada

```
images/
├── thumbnails/          # Miniaturas de contenido (300x170)
│   ├── peliculas/
│   ├── series/
│   └── documentales/
├── backgrounds/         # Fondos para hero banner (1920x1080)
└── icons/              # Íconos varios
```

## Formatos Soportados

- JPG/JPEG - **Recomendado para fotos**
- PNG - **Recomendado para transparencias**
- WebP - Menor tamaño
- SVG - Para íconos

## Dimensiones Recomendadas

### Miniaturas (Thumbnails)
- Resolución: 300x170 píxeles
- Proporción: 16:9
- Formato: JPG
- Calidad: 80-85%

### Fondos (Hero Banner)
- Resolución: 1920x1080 píxeles (Full HD)
- Proporción: 16:9
- Formato: JPG
- Calidad: 85-90%

### Íconos de Aplicación
- Resolución: 512x512 píxeles
- Formato: PNG o SVG

## Crear Miniaturas desde Videos

```bash
# Extraer un frame del video en el segundo 10
ffmpeg -i video.mp4 -ss 00:00:10 -vframes 1 -s 300x170 thumbnail.jpg

# Extraer frame para fondo (mejor calidad)
ffmpeg -i video.mp4 -ss 00:01:30 -vframes 1 -s 1920x1080 -q:v 2 background.jpg
```

## Optimizar Imágenes

```bash
# Reducir tamaño de JPG
ffmpeg -i input.jpg -q:v 3 output.jpg

# Convertir PNG a JPG (menor tamaño)
ffmpeg -i input.png -q:v 2 output.jpg
```

## Uso

1. Coloca tus imágenes en esta carpeta
2. Actualiza `js/data.js` con las URLs:
   ```javascript
   thumbnail: 'http://TU_IP:8000/images/thumbnails/mi-thumbnail.jpg'
   ```

## Servicios de Imágenes

También puedes usar servicios externos:

- **TMDB**: https://www.themoviedb.org/
- **Plex**: Usa las miniaturas de tu servidor Plex
- **Imgur**: Para alojar imágenes
- **Tu propio servidor**: Recomendado para uso personal

## Ejemplo

```javascript
// En data.js
{
    id: 1,
    title: 'Mi Película',
    thumbnail: 'http://192.168.1.100:8000/images/thumbnails/pelicula1.jpg',
    video: 'http://192.168.1.100:8000/videos/pelicula1.mp4',
    // ...
}
```
