# Carpeta de Videos

Coloca tus archivos de video aquí para servirlos con el servidor local.

## Estructura Recomendada

```
videos/
├── peliculas/
│   ├── accion/
│   ├── comedia/
│   └── drama/
├── series/
│   ├── serie1/
│   │   ├── temporada1/
│   │   └── temporada2/
│   └── serie2/
└── documentales/
```

## Formatos Soportados

- MP4 (H.264/AVC) - **Recomendado**
- MP4 (H.265/HEVC) - Para 4K
- WebM
- MKV
- AVI

## Recomendaciones

### Para 1080p (Full HD)
- Resolución: 1920x1080
- Codec: H.264
- Bitrate: 5-8 Mbps

### Para 4K (Ultra HD)
- Resolución: 3840x2160
- Codec: H.265/HEVC
- Bitrate: 10-15 Mbps

## Convertir Videos

Si tus videos no funcionan, conviértelos con FFmpeg:

```bash
# Convertir a MP4 compatible
ffmpeg -i input.mkv -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 128k output.mp4

# Para 4K
ffmpeg -i input.mkv -c:v libx265 -preset medium -crf 28 -c:a aac -b:a 192k output.mp4
```

## Uso

1. Coloca tus videos en esta carpeta
2. Inicia el servidor: `node server-example.js`
3. Actualiza `js/data.js` con las URLs:
   ```javascript
   video: 'http://TU_IP:8000/videos/tu-video.mp4'
   ```

## Nota

Los archivos de video son ignorados por git (ver `.gitignore`). Solo se hace commit de la estructura de carpetas.
