// Reproductor de video para Tizen

class VideoPlayer {
    constructor() {
        this.videoElement = document.getElementById('videoElement');
        this.playerContainer = document.getElementById('videoPlayer');
        this.controls = document.getElementById('videoControls');
        this.progressBar = document.getElementById('progressFilled');
        this.currentTimeDisplay = document.getElementById('currentTime');
        this.durationDisplay = document.getElementById('duration');
        this.videoTitle = document.getElementById('videoTitle');
        this.videoDescription = document.getElementById('videoDescription');

        this.currentContent = null;
        this.controlsTimeout = null;

        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Play/Pause button
        document.getElementById('playPauseBtn').addEventListener('click', () => {
            this.togglePlayPause();
        });

        // Rewind button
        document.getElementById('rewindBtn').addEventListener('click', () => {
            this.rewind();
        });

        // Forward button
        document.getElementById('forwardBtn').addEventListener('click', () => {
            this.forward();
        });

        // Back button
        document.getElementById('backBtn').addEventListener('click', () => {
            this.close();
        });

        // Video events
        this.videoElement.addEventListener('timeupdate', () => {
            this.updateProgress();
        });

        this.videoElement.addEventListener('loadedmetadata', () => {
            this.updateDuration();
        });

        this.videoElement.addEventListener('play', () => {
            document.getElementById('playPauseBtn').textContent = '⏸';
        });

        this.videoElement.addEventListener('pause', () => {
            document.getElementById('playPauseBtn').textContent = '▶';
        });

        this.videoElement.addEventListener('ended', () => {
            this.onVideoEnded();
        });

        // Show controls on mouse move or interaction
        this.playerContainer.addEventListener('mousemove', () => {
            this.showControls();
        });

        this.playerContainer.addEventListener('click', () => {
            this.showControls();
        });

        // Progress bar click
        const progressBarContainer = document.querySelector('.progress-bar');
        progressBarContainer.addEventListener('click', (e) => {
            this.seek(e);
        });
    }

    play(content) {
        this.currentContent = content;

        // Verificar si hay URL de video
        if (!content.video || content.video === '') {
            alert('No hay video disponible para este contenido. Por favor, configura la URL del video en data.js');
            return;
        }

        // Actualizar información del video
        this.videoTitle.textContent = content.title;
        this.videoDescription.textContent = content.description;

        // Cargar y reproducir video
        this.videoElement.src = content.video;
        this.videoElement.load();

        // Mostrar reproductor
        this.playerContainer.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Notificar al sistema de navegación
        if (window.tizenNavigation) {
            window.tizenNavigation.setVideoPlayingState(true);
        }

        // Reproducir cuando esté listo
        this.videoElement.play().catch(err => {
            console.error('Error playing video:', err);
            alert('Error al reproducir el video: ' + err.message);
        });

        // Mostrar controles inicialmente
        this.showControls();
    }

    togglePlayPause() {
        if (this.videoElement.paused) {
            this.videoElement.play();
        } else {
            this.videoElement.pause();
        }
        this.showControls();
    }

    rewind() {
        this.videoElement.currentTime = Math.max(0, this.videoElement.currentTime - 10);
        this.showControls();
    }

    forward() {
        this.videoElement.currentTime = Math.min(
            this.videoElement.duration,
            this.videoElement.currentTime + 10
        );
        this.showControls();
    }

    seek(e) {
        const progressBarContainer = e.currentTarget;
        const clickPosition = e.offsetX;
        const progressBarWidth = progressBarContainer.offsetWidth;
        const seekTime = (clickPosition / progressBarWidth) * this.videoElement.duration;

        this.videoElement.currentTime = seekTime;
        this.showControls();
    }

    updateProgress() {
        if (this.videoElement.duration) {
            const progress = (this.videoElement.currentTime / this.videoElement.duration) * 100;
            this.progressBar.style.width = progress + '%';
            this.currentTimeDisplay.textContent = this.formatTime(this.videoElement.currentTime);
        }
    }

    updateDuration() {
        this.durationDisplay.textContent = this.formatTime(this.videoElement.duration);
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '00:00';

        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    showControls() {
        this.controls.classList.add('visible');

        // Limpiar timeout anterior
        if (this.controlsTimeout) {
            clearTimeout(this.controlsTimeout);
        }

        // Ocultar controles después de 5 segundos
        this.controlsTimeout = setTimeout(() => {
            if (!this.videoElement.paused) {
                this.controls.classList.remove('visible');
            }
        }, 5000);
    }

    close() {
        // Pausar y resetear video
        this.videoElement.pause();
        this.videoElement.currentTime = 0;
        this.videoElement.src = '';

        // Ocultar reproductor
        this.playerContainer.style.display = 'none';
        document.body.style.overflow = 'auto';

        // Notificar al sistema de navegación
        if (window.tizenNavigation) {
            window.tizenNavigation.setVideoPlayingState(false);
        }

        this.currentContent = null;
    }

    onVideoEnded() {
        // Aquí puedes implementar lógica para reproducir el siguiente episodio
        // o mostrar recomendaciones
        console.log('Video ended');

        // Por ahora, simplemente mostramos los controles
        this.showControls();

        // Opcional: cerrar automáticamente después de unos segundos
        setTimeout(() => {
            this.close();
        }, 5000);
    }

    // Método para usar con Tizen AVPlay (API nativa de Samsung)
    useTizenAVPlay(content) {
        try {
            if (typeof webapis !== 'undefined' && webapis.avplay) {
                // Usar AVPlay nativo de Tizen para mejor rendimiento
                const avplay = webapis.avplay;

                avplay.open(content.video);
                avplay.setDisplayRect(0, 0, 1920, 1080);
                avplay.setListener({
                    onbufferingstart: () => {
                        console.log('Buffering started');
                    },
                    onbufferingprogress: (percent) => {
                        console.log('Buffering progress: ' + percent);
                    },
                    onbufferingcomplete: () => {
                        console.log('Buffering complete');
                    },
                    onstreamcompleted: () => {
                        console.log('Stream completed');
                        this.onVideoEnded();
                    },
                    onerror: (error) => {
                        console.error('AVPlay error:', error);
                    }
                });

                avplay.prepare();
                avplay.play();

                return true;
            }
        } catch (e) {
            console.log('AVPlay not available:', e);
        }

        return false;
    }
}

// Crear instancia global del reproductor
window.playerInstance = new VideoPlayer();
