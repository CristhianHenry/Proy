# Inicio Rápido - Netflix Personal para Tizen

## Opción 1: Prueba en Navegador Web (Más Rápido)

1. **Configurar contenido de prueba**
   ```bash
   cd tizen-netflix
   ```

2. **Abrir en navegador**
   - Abre `index.html` directamente en Chrome o Firefox
   - Usa las flechas del teclado para navegar
   - Enter para seleccionar

3. **Probar navegación**
   - ↑↓←→ : Navegar
   - Enter: Seleccionar
   - ESC: Volver

## Opción 2: Servidor Local con Videos Propios

1. **Preparar videos**
   ```bash
   # Copia tus videos a la carpeta videos/
   cp /ruta/a/tus/videos/*.mp4 tizen-netflix/videos/
   ```

2. **Iniciar servidor**
   ```bash
   cd tizen-netflix
   node server-example.js
   ```

3. **Obtener tu IP local**
   ```bash
   # Linux/Mac
   ip addr show | grep "inet "
   # o
   ifconfig | grep "inet "

   # Windows
   ipconfig
   ```

4. **Actualizar catálogo**
   - Edita `js/data.js`
   - Busca `video: ''`
   - Reemplaza con: `video: 'http://TU_IP:8000/videos/tu-video.mp4'`

5. **Abrir aplicación**
   - Navega a `http://localhost:8000`

## Opción 3: Instalar en Samsung TV

### Requisitos Previos

1. **Habilitar Modo Desarrollador en TV**
   - Abre la app "Apps" en tu TV
   - Ingresa: `12345` (código secreto)
   - Activa "Developer Mode"
   - Ingresa IP de tu computadora
   - Reinicia TV

2. **Instalar Tizen Studio**
   - Descarga: https://developer.samsung.com/tizen
   - Instala el paquete TV Extensions

### Instalación

```bash
# 1. Conectar a TV
sdb connect IP_DE_TU_TV:26101

# 2. Verificar conexión
sdb devices

# 3. Instalar aplicación
cd tizen-netflix
tizen build-web
tizen package -t wgt
tizen install -n TizenNetflix.wgt
```

## Configuración Rápida de Contenido

### Método Simple: Editar data.js

```javascript
// js/data.js - Ejemplo básico

const contentCatalog = {
    peliculasPopulares: [
        {
            id: 1,
            title: 'Mi Película',
            thumbnail: 'http://TU_IP:8000/images/thumb1.jpg',
            video: 'http://TU_IP:8000/videos/pelicula1.mp4',
            description: 'Gran película de acción',
            year: 2024,
            duration: '2h 15m',
            rating: '13+'
        }
    ]
};
```

## Solución Rápida de Problemas

### Video no se reproduce
```bash
# Verifica que el video sea accesible
curl -I http://TU_IP:8000/videos/tu-video.mp4

# Debe devolver: HTTP/1.1 200 OK
```

### No puedo conectar a la TV
```bash
# Reinicia el servicio sdb
sdb kill-server
sdb start-server
sdb connect IP_DE_TU_TV:26101
```

### Imágenes no cargan
- Usa URLs completas (http://...), no relativas
- Verifica que las imágenes sean accesibles desde la red
- Formatos soportados: JPG, PNG, SVG

## Siguiente Paso

Una vez que todo funciona:

1. ✅ Agrega tus propios videos a `data.js`
2. ✅ Personaliza los colores en `css/style.css`
3. ✅ Cambia el logo en `index.html`
4. ✅ Organiza tus videos en categorías

## Recursos de Video

### Convertir videos al formato correcto
```bash
# Usar FFmpeg para convertir a MP4 compatible
ffmpeg -i input.mkv -c:v libx264 -c:a aac -b:v 5M output.mp4

# Para 4K
ffmpeg -i input.mkv -c:v libx265 -c:a aac -b:v 10M output.mp4
```

### Crear miniaturas
```bash
# Extraer frame del video en el segundo 10
ffmpeg -i video.mp4 -ss 00:00:10 -vframes 1 -s 300x170 thumb.jpg
```

## Scripts Útiles

### Inicio rápido del servidor
```bash
#!/bin/bash
# start.sh
cd tizen-netflix
echo "Iniciando servidor en puerto 8000..."
node server-example.js
```

### Empaquetar para TV
```bash
#!/bin/bash
# deploy.sh
cd tizen-netflix
tizen build-web
tizen package -t wgt
echo "Paquete creado en: .buildResult"
```

## Ayuda Rápida

**Navegación con Control Remoto:**
- Flechas: Moverse entre elementos
- Enter/OK: Seleccionar
- Return: Volver
- Play/Pause: Reproducir/Pausar

**Atajos de Teclado (en navegador):**
- Flechas: Navegación
- Enter: Seleccionar
- Escape: Volver
- Espacio: Play/Pause

---

**¿Necesitas más ayuda?** Consulta el `README.md` completo para documentación detallada.
