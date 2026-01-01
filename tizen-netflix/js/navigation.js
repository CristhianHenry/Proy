// Sistema de navegación para control remoto de Samsung Tizen

class TizenNavigation {
    constructor() {
        this.currentFocusIndex = 0;
        this.focusableElements = [];
        this.isVideoPlaying = false;
        this.isModalOpen = false;
        this.init();
    }

    init() {
        // Registrar teclas del control remoto
        this.registerKeys();

        // Actualizar elementos enfocables
        this.updateFocusableElements();

        // Establecer foco inicial
        this.setInitialFocus();

        // Escuchar eventos de teclado
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));

        // Actualizar elementos enfocables cuando cambie el contenido
        this.observeContentChanges();
    }

    registerKeys() {
        // Registrar teclas del control remoto Tizen
        try {
            tizen.tvinputdevice.registerKey('MediaPlay');
            tizen.tvinputdevice.registerKey('MediaPause');
            tizen.tvinputdevice.registerKey('MediaPlayPause');
            tizen.tvinputdevice.registerKey('MediaRewind');
            tizen.tvinputdevice.registerKey('MediaFastForward');
            tizen.tvinputdevice.registerKey('MediaStop');
        } catch (e) {
            console.log('Tizen keys not available (running in browser?)');
        }
    }

    updateFocusableElements() {
        // Obtener todos los elementos enfocables visibles
        this.focusableElements = Array.from(
            document.querySelectorAll('.focusable')
        ).filter(el => {
            const style = window.getComputedStyle(el);
            return style.display !== 'none' && style.visibility !== 'hidden';
        });
    }

    setInitialFocus() {
        if (this.focusableElements.length > 0) {
            this.currentFocusIndex = 0;
            this.focusableElements[0].focus();
        }
    }

    handleKeyPress(e) {
        const keyCode = e.keyCode;

        console.log('Key pressed:', keyCode);

        // Prevenir comportamiento por defecto para teclas de navegación
        if ([37, 38, 39, 40, 13, 461, 10252].includes(keyCode)) {
            e.preventDefault();
        }

        // Si el video está reproduciéndose, manejar controles de video
        if (this.isVideoPlaying) {
            this.handleVideoKeys(keyCode);
            return;
        }

        switch(keyCode) {
            case 37: // Flecha izquierda
                this.navigateLeft();
                break;
            case 38: // Flecha arriba
                this.navigateUp();
                break;
            case 39: // Flecha derecha
                this.navigateRight();
                break;
            case 40: // Flecha abajo
                this.navigateDown();
                break;
            case 13: // Enter / OK
                this.handleSelect();
                break;
            case 10009: // Return / Back
            case 461: // Back
                this.handleBack();
                break;
            case 415: // MediaPlay
            case 10252: // MediaPlayPause
                this.handlePlayPause();
                break;
        }
    }

    handleVideoKeys(keyCode) {
        switch(keyCode) {
            case 37: // Izquierda - Retroceder
                this.navigateLeft();
                break;
            case 39: // Derecha - Avanzar
                this.navigateRight();
                break;
            case 38: // Arriba - Mostrar controles
            case 40: // Abajo - Mostrar controles
                this.showVideoControls();
                break;
            case 13: // Enter - Play/Pause
            case 415: // MediaPlay
            case 10252: // MediaPlayPause
                this.handlePlayPause();
                break;
            case 10009: // Return
            case 461: // Back
                this.handleBack();
                break;
            case 412: // MediaRewind
                if (window.playerInstance) {
                    window.playerInstance.rewind();
                }
                break;
            case 417: // MediaFastForward
                if (window.playerInstance) {
                    window.playerInstance.forward();
                }
                break;
        }
    }

    navigateLeft() {
        if (this.isVideoPlaying && window.playerInstance) {
            // En el reproductor, retroceder
            window.playerInstance.rewind();
            return;
        }

        // Navegar al elemento anterior
        this.updateFocusableElements();
        if (this.focusableElements.length > 0) {
            this.currentFocusIndex = (this.currentFocusIndex - 1 + this.focusableElements.length) % this.focusableElements.length;
            this.focusableElements[this.currentFocusIndex].focus();
            this.scrollIntoViewIfNeeded(this.focusableElements[this.currentFocusIndex]);
        }
    }

    navigateRight() {
        if (this.isVideoPlaying && window.playerInstance) {
            // En el reproductor, avanzar
            window.playerInstance.forward();
            return;
        }

        // Navegar al siguiente elemento
        this.updateFocusableElements();
        if (this.focusableElements.length > 0) {
            this.currentFocusIndex = (this.currentFocusIndex + 1) % this.focusableElements.length;
            this.focusableElements[this.currentFocusIndex].focus();
            this.scrollIntoViewIfNeeded(this.focusableElements[this.currentFocusIndex]);
        }
    }

    navigateUp() {
        this.updateFocusableElements();
        const currentElement = this.focusableElements[this.currentFocusIndex];
        const currentRect = currentElement.getBoundingClientRect();

        // Buscar el elemento más cercano arriba
        let closestElement = null;
        let closestDistance = Infinity;

        this.focusableElements.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            if (rect.bottom <= currentRect.top) {
                const distance = currentRect.top - rect.bottom + Math.abs(rect.left - currentRect.left);
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestElement = index;
                }
            }
        });

        if (closestElement !== null) {
            this.currentFocusIndex = closestElement;
            this.focusableElements[this.currentFocusIndex].focus();
            this.scrollIntoViewIfNeeded(this.focusableElements[this.currentFocusIndex]);
        }
    }

    navigateDown() {
        this.updateFocusableElements();
        const currentElement = this.focusableElements[this.currentFocusIndex];
        const currentRect = currentElement.getBoundingClientRect();

        // Buscar el elemento más cercano abajo
        let closestElement = null;
        let closestDistance = Infinity;

        this.focusableElements.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            if (rect.top >= currentRect.bottom) {
                const distance = rect.top - currentRect.bottom + Math.abs(rect.left - currentRect.left);
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestElement = index;
                }
            }
        });

        if (closestElement !== null) {
            this.currentFocusIndex = closestElement;
            this.focusableElements[this.currentFocusIndex].focus();
            this.scrollIntoViewIfNeeded(this.focusableElements[this.currentFocusIndex]);
        }
    }

    handleSelect() {
        const currentElement = this.focusableElements[this.currentFocusIndex];
        if (currentElement) {
            currentElement.click();
        }
    }

    handleBack() {
        if (this.isVideoPlaying) {
            // Cerrar reproductor
            if (window.playerInstance) {
                window.playerInstance.close();
            }
            this.isVideoPlaying = false;
        } else if (this.isModalOpen) {
            // Cerrar modal
            document.getElementById('modalClose').click();
            this.isModalOpen = false;
        } else {
            // Salir de la aplicación
            try {
                tizen.application.getCurrentApplication().exit();
            } catch (e) {
                console.log('No se puede salir (running in browser?)');
            }
        }
    }

    handlePlayPause() {
        if (this.isVideoPlaying && window.playerInstance) {
            window.playerInstance.togglePlayPause();
        }
    }

    showVideoControls() {
        const controls = document.getElementById('videoControls');
        if (controls) {
            controls.classList.add('visible');
            setTimeout(() => {
                controls.classList.remove('visible');
            }, 5000);
        }
    }

    scrollIntoViewIfNeeded(element) {
        const elementRect = element.getBoundingClientRect();
        const isVisible = (
            elementRect.top >= 0 &&
            elementRect.left >= 0 &&
            elementRect.bottom <= window.innerHeight &&
            elementRect.right <= window.innerWidth
        );

        if (!isVisible) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
                inline: 'center'
            });
        }
    }

    observeContentChanges() {
        const observer = new MutationObserver(() => {
            this.updateFocusableElements();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    }

    setVideoPlayingState(isPlaying) {
        this.isVideoPlaying = isPlaying;
        if (isPlaying) {
            this.updateFocusableElements();
        }
    }

    setModalState(isOpen) {
        this.isModalOpen = isOpen;
        if (isOpen) {
            this.updateFocusableElements();
            // Enfocar el primer elemento del modal
            setTimeout(() => {
                const modalElements = document.querySelectorAll('.modal .focusable');
                if (modalElements.length > 0) {
                    modalElements[0].focus();
                }
            }, 100);
        }
    }
}

// Instancia global de navegación
window.tizenNavigation = new TizenNavigation();
