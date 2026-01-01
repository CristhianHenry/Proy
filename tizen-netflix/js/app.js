// Aplicación principal

class NetflixApp {
    constructor() {
        this.currentCategory = 'inicio';
        this.currentContent = null;
        this.myList = [];

        this.init();
    }

    init() {
        // Cargar lista personal desde localStorage
        this.loadMyList();

        // Configurar hero banner
        this.setupHeroBanner();

        // Cargar contenido en las filas
        this.loadContent();

        // Configurar event listeners
        this.setupEventListeners();

        // Efecto de scroll en header
        this.setupHeaderScroll();

        console.log('Netflix App inicializada');
    }

    setupHeroBanner() {
        const banner = document.getElementById('heroBanner');
        const title = banner.querySelector('.hero-title');
        const description = banner.querySelector('.hero-description');

        // Configurar con contenido destacado
        title.textContent = heroContent.title;
        description.textContent = heroContent.description;
        banner.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url('${heroContent.background}')`;

        // Botón de reproducir
        const playBtn = banner.querySelector('[data-action="play"]');
        playBtn.addEventListener('click', () => {
            if (window.playerInstance) {
                window.playerInstance.play(heroContent);
            }
        });

        // Botón de información
        const infoBtn = banner.querySelector('[data-action="info"]');
        infoBtn.addEventListener('click', () => {
            this.showContentModal(heroContent);
        });
    }

    loadContent() {
        // Cargar "Continuar viendo"
        this.renderContentRow('continuar-viendo', contentCatalog.continuarViendo, true);

        // Cargar "Tendencias"
        this.renderContentRow('tendencias', contentCatalog.tendencias);

        // Cargar "Películas populares"
        this.renderContentRow('peliculas-populares', contentCatalog.peliculasPopulares);

        // Cargar "Series recomendadas"
        this.renderContentRow('series-recomendadas', contentCatalog.seriesRecomendadas);

        // Cargar "Documentales"
        this.renderContentRow('documentales', contentCatalog.documentales);
    }

    renderContentRow(containerId, items, showProgress = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';

        items.forEach(item => {
            const itemElement = this.createContentItem(item, showProgress);
            container.appendChild(itemElement);
        });
    }

    createContentItem(item, showProgress = false) {
        const div = document.createElement('div');
        div.className = 'content-item focusable';
        div.style.backgroundImage = `url('${item.thumbnail}')`;
        div.tabIndex = 0;

        // Agregar overlay con información
        const overlay = document.createElement('div');
        overlay.className = 'content-item-overlay';

        const title = document.createElement('div');
        title.className = 'item-title';
        title.textContent = item.title;

        const info = document.createElement('div');
        info.className = 'item-info';
        info.textContent = `${item.year} • ${item.duration}`;

        overlay.appendChild(title);
        overlay.appendChild(info);

        // Barra de progreso si es necesario
        if (showProgress && item.progress) {
            const progressBar = document.createElement('div');
            progressBar.style.cssText = `
                width: 100%;
                height: 4px;
                background: rgba(255,255,255,0.3);
                margin-top: 5px;
                border-radius: 2px;
                overflow: hidden;
            `;

            const progressFill = document.createElement('div');
            progressFill.style.cssText = `
                width: ${item.progress}%;
                height: 100%;
                background: #e50914;
            `;

            progressBar.appendChild(progressFill);
            overlay.appendChild(progressBar);
        }

        div.appendChild(overlay);

        // Event listener
        div.addEventListener('click', () => {
            this.showContentModal(item);
        });

        return div;
    }

    showContentModal(content) {
        this.currentContent = content;

        const modal = document.getElementById('contentModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalYear = document.getElementById('modalYear');
        const modalDuration = document.getElementById('modalDuration');
        const modalRating = document.getElementById('modalRating');
        const modalDescription = document.getElementById('modalDescription');

        modalTitle.textContent = content.title;
        modalYear.textContent = content.year;
        modalDuration.textContent = content.duration;
        modalRating.textContent = content.rating;
        modalDescription.textContent = content.description;

        modal.style.display = 'flex';

        // Notificar al sistema de navegación
        if (window.tizenNavigation) {
            window.tizenNavigation.setModalState(true);
        }

        // Actualizar botón "Mi lista"
        this.updateMyListButton(content);
    }

    closeModal() {
        const modal = document.getElementById('contentModal');
        modal.style.display = 'none';

        // Notificar al sistema de navegación
        if (window.tizenNavigation) {
            window.tizenNavigation.setModalState(false);
        }
    }

    updateMyListButton(content) {
        const btn = document.getElementById('modalAddListBtn');
        const isInList = this.myList.some(item => item.id === content.id);

        if (isInList) {
            btn.innerHTML = '<span class="btn-icon">✓</span> En mi lista';
        } else {
            btn.innerHTML = '<span class="btn-icon">+</span> Mi lista';
        }
    }

    addToMyList(content) {
        const index = this.myList.findIndex(item => item.id === content.id);

        if (index === -1) {
            // Agregar a la lista
            this.myList.push(content);
        } else {
            // Quitar de la lista
            this.myList.splice(index, 1);
        }

        this.saveMyList();
        this.updateMyListButton(content);

        // Actualizar la vista si estamos en "Mi Lista"
        if (this.currentCategory === 'mi-lista') {
            this.showMyList();
        }
    }

    saveMyList() {
        try {
            localStorage.setItem('netflix_my_list', JSON.stringify(this.myList));
        } catch (e) {
            console.error('Error saving my list:', e);
        }
    }

    loadMyList() {
        try {
            const saved = localStorage.getItem('netflix_my_list');
            if (saved) {
                this.myList = JSON.parse(saved);
            }
        } catch (e) {
            console.error('Error loading my list:', e);
            this.myList = [];
        }
    }

    showMyList() {
        // Ocultar todas las filas de contenido
        const rows = document.querySelectorAll('.content-row');
        rows.forEach(row => {
            row.style.display = 'none';
        });

        // Mostrar o crear fila de "Mi Lista"
        let myListRow = document.querySelector('.content-row[data-category="mi-lista-actual"]');

        if (!myListRow) {
            myListRow = document.createElement('div');
            myListRow.className = 'content-row';
            myListRow.setAttribute('data-category', 'mi-lista-actual');

            const title = document.createElement('h3');
            title.className = 'row-title';
            title.textContent = 'Mi Lista';

            const items = document.createElement('div');
            items.className = 'row-items';
            items.id = 'mi-lista-items';

            myListRow.appendChild(title);
            myListRow.appendChild(items);

            document.getElementById('contentArea').appendChild(myListRow);
        }

        myListRow.style.display = 'block';

        // Renderizar contenido
        this.renderContentRow('mi-lista-items', this.myList);

        if (this.myList.length === 0) {
            const items = document.getElementById('mi-lista-items');
            items.innerHTML = '<p style="color: #aaa; padding: 20px;">No tienes contenido en tu lista</p>';
        }
    }

    showCategory(category) {
        this.currentCategory = category;

        const rows = document.querySelectorAll('.content-row');

        if (category === 'inicio') {
            // Mostrar todas las categorías
            rows.forEach(row => {
                row.style.display = 'block';
            });
        } else if (category === 'mi-lista') {
            this.showMyList();
        } else {
            // Filtrar por categoría
            rows.forEach(row => {
                const rowCategory = row.getAttribute('data-category');
                if (rowCategory === category || rowCategory === 'continuar') {
                    row.style.display = 'block';
                } else {
                    row.style.display = 'none';
                }
            });
        }

        // Actualizar navegación activa
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeNav = document.querySelector(`[data-category="${category}"]`);
        if (activeNav) {
            activeNav.classList.add('active');
        }
    }

    setupEventListeners() {
        // Navegación
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const category = item.getAttribute('data-category');
                this.showCategory(category);
            });
        });

        // Botón cerrar modal
        document.getElementById('modalClose').addEventListener('click', () => {
            this.closeModal();
        });

        // Botón reproducir en modal
        document.getElementById('modalPlayBtn').addEventListener('click', () => {
            if (this.currentContent && window.playerInstance) {
                this.closeModal();
                window.playerInstance.play(this.currentContent);
            }
        });

        // Botón agregar a lista
        document.getElementById('modalAddListBtn').addEventListener('click', () => {
            if (this.currentContent) {
                this.addToMyList(this.currentContent);
            }
        });
    }

    setupHeaderScroll() {
        const header = document.querySelector('.header');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.netflixApp = new NetflixApp();
});

// Para Tizen, también escuchar el evento tizenhwkey
window.addEventListener('tizenhwkey', (e) => {
    if (e.keyName === 'back') {
        if (window.tizenNavigation) {
            window.tizenNavigation.handleBack();
        }
    }
});
