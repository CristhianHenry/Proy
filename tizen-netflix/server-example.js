#!/usr/bin/env node

/**
 * Servidor HTTP simple para servir videos a la aplicación Tizen Netflix
 *
 * Uso:
 * 1. Instala Node.js si no lo tienes
 * 2. Coloca tus videos en la carpeta 'videos/'
 * 3. Ejecuta: node server-example.js
 * 4. Actualiza las URLs en data.js con: http://TU_IP:8000/videos/nombre.mp4
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8000;
const VIDEOS_DIR = path.join(__dirname, 'videos');

// Crear carpeta de videos si no existe
if (!fs.existsSync(VIDEOS_DIR)) {
    fs.mkdirSync(VIDEOS_DIR);
    console.log('📁 Carpeta "videos" creada. Coloca tus videos aquí.');
}

// MIME types para diferentes formatos
const MIME_TYPES = {
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mkv': 'video/x-matroska',
    '.avi': 'video/x-msvideo',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.json': 'application/json',
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript'
};

const server = http.createServer((req, res) => {
    // Parsear URL
    const parsedUrl = url.parse(req.url, true);
    let pathname = parsedUrl.pathname;

    // Remover el / inicial
    if (pathname === '/') {
        pathname = '/index.html';
    }

    // Construir ruta del archivo
    let filePath = path.join(__dirname, pathname);

    // Verificar si es una ruta de video
    if (pathname.startsWith('/videos/')) {
        filePath = path.join(VIDEOS_DIR, pathname.replace('/videos/', ''));
    }

    // Obtener estadísticas del archivo
    fs.stat(filePath, (err, stats) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 - Archivo no encontrado');
            console.log(`❌ 404: ${pathname}`);
            return;
        }

        // Obtener extensión y MIME type
        const ext = path.extname(filePath).toLowerCase();
        const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

        // Soporte para streaming de video con Range
        if (req.headers.range && mimeType.startsWith('video/')) {
            // Parsear rango
            const range = req.headers.range;
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
            const chunksize = (end - start) + 1;

            // Headers para streaming
            res.writeHead(206, {
                'Content-Range': `bytes ${start}-${end}/${stats.size}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunksize,
                'Content-Type': mimeType,
                'Access-Control-Allow-Origin': '*'
            });

            // Stream del archivo
            const stream = fs.createReadStream(filePath, { start, end });
            stream.pipe(res);

            console.log(`📹 Streaming: ${pathname} [${start}-${end}/${stats.size}]`);
        } else {
            // Servir archivo completo
            res.writeHead(200, {
                'Content-Type': mimeType,
                'Content-Length': stats.size,
                'Access-Control-Allow-Origin': '*'
            });

            const stream = fs.createReadStream(filePath);
            stream.pipe(res);

            console.log(`✓ Servido: ${pathname} (${stats.size} bytes)`);
        }
    });
});

// Obtener IP local
function getLocalIP() {
    const { networkInterfaces } = require('os');
    const nets = networkInterfaces();

    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return 'localhost';
}

server.listen(PORT, () => {
    const localIP = getLocalIP();

    console.log('\n╔════════════════════════════════════════╗');
    console.log('║   Servidor de Videos - Tizen Netflix  ║');
    console.log('╚════════════════════════════════════════╝\n');
    console.log(`🌐 Servidor ejecutándose en:`);
    console.log(`   - Local:   http://localhost:${PORT}`);
    console.log(`   - Red:     http://${localIP}:${PORT}\n`);
    console.log(`📁 Sirviendo archivos desde: ${__dirname}`);
    console.log(`🎬 Carpeta de videos: ${VIDEOS_DIR}\n`);
    console.log(`📝 En data.js, usa las URLs:`);
    console.log(`   video: 'http://${localIP}:${PORT}/videos/tu-video.mp4'\n`);
    console.log(`⏹  Presiona Ctrl+C para detener el servidor\n`);
});

// Manejo de errores
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Error: Puerto ${PORT} ya está en uso`);
        console.log('Intenta con otro puerto o cierra la aplicación que lo está usando');
    } else {
        console.error('❌ Error del servidor:', err);
    }
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\n⏹  Deteniendo servidor...');
    server.close(() => {
        console.log('✓ Servidor detenido');
        process.exit(0);
    });
});
