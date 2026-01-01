// Catálogo de contenido
// Puedes personalizar con tus propias URLs de videos y imágenes

const contentCatalog = {
    continuarViendo: [
        {
            id: 1,
            title: 'Película de Acción 1',
            thumbnail: 'https://picsum.photos/300/170?random=1',
            video: '', // Coloca aquí la URL de tu video
            description: 'Una emocionante película de acción llena de adrenalina.',
            year: 2024,
            duration: '2h 15m',
            rating: '16+',
            progress: 45 // Porcentaje visto
        },
        {
            id: 2,
            title: 'Serie Drama Cap. 3',
            thumbnail: 'https://picsum.photos/300/170?random=2',
            video: '',
            description: 'Continúa la historia de este increíble drama.',
            year: 2024,
            duration: '45m',
            rating: '13+',
            progress: 30
        }
    ],

    tendencias: [
        {
            id: 3,
            title: 'Tendencia 1',
            thumbnail: 'https://picsum.photos/300/170?random=3',
            video: '',
            description: 'El contenido más popular del momento.',
            year: 2024,
            duration: '1h 45m',
            rating: '18+'
        },
        {
            id: 4,
            title: 'Tendencia 2',
            thumbnail: 'https://picsum.photos/300/170?random=4',
            video: '',
            description: 'No te pierdas esta increíble historia.',
            year: 2024,
            duration: '2h 10m',
            rating: '13+'
        },
        {
            id: 5,
            title: 'Tendencia 3',
            thumbnail: 'https://picsum.photos/300/170?random=5',
            video: '',
            description: 'Una experiencia cinematográfica única.',
            year: 2024,
            duration: '1h 30m',
            rating: '16+'
        },
        {
            id: 6,
            title: 'Tendencia 4',
            thumbnail: 'https://picsum.photos/300/170?random=6',
            video: '',
            description: 'Acción y aventura en cada escena.',
            year: 2023,
            duration: '2h 5m',
            rating: '16+'
        }
    ],

    peliculasPopulares: [
        {
            id: 7,
            title: 'Película Popular 1',
            thumbnail: 'https://picsum.photos/300/170?random=7',
            video: '',
            description: 'Una obra maestra del cine contemporáneo.',
            year: 2024,
            duration: '2h 20m',
            rating: '13+'
        },
        {
            id: 8,
            title: 'Película Popular 2',
            thumbnail: 'https://picsum.photos/300/170?random=8',
            video: '',
            description: 'Risas garantizadas de principio a fin.',
            year: 2023,
            duration: '1h 50m',
            rating: 'ATP'
        },
        {
            id: 9,
            title: 'Película Popular 3',
            thumbnail: 'https://picsum.photos/300/170?random=9',
            video: '',
            description: 'Terror que te mantendrá al borde del asiento.',
            year: 2024,
            duration: '1h 40m',
            rating: '18+'
        },
        {
            id: 10,
            title: 'Película Popular 4',
            thumbnail: 'https://picsum.photos/300/170?random=10',
            video: '',
            description: 'Romance y drama en esta conmovedora historia.',
            year: 2023,
            duration: '2h',
            rating: '13+'
        }
    ],

    seriesRecomendadas: [
        {
            id: 11,
            title: 'Serie Recomendada 1',
            thumbnail: 'https://picsum.photos/300/170?random=11',
            video: '',
            description: 'Una serie adictiva que no podrás dejar de ver.',
            year: 2024,
            duration: '8 episodios',
            rating: '16+'
        },
        {
            id: 12,
            title: 'Serie Recomendada 2',
            thumbnail: 'https://picsum.photos/300/170?random=12',
            video: '',
            description: 'Intriga y misterio en cada capítulo.',
            year: 2023,
            duration: '10 episodios',
            rating: '18+'
        },
        {
            id: 13,
            title: 'Serie Recomendada 3',
            thumbnail: 'https://picsum.photos/300/170?random=13',
            video: '',
            description: 'Ciencia ficción de primera clase.',
            year: 2024,
            duration: '12 episodios',
            rating: '13+'
        },
        {
            id: 14,
            title: 'Serie Recomendada 4',
            thumbnail: 'https://picsum.photos/300/170?random=14',
            video: '',
            description: 'Comedia que alegrará tus días.',
            year: 2024,
            duration: '6 episodios',
            rating: 'ATP'
        }
    ],

    documentales: [
        {
            id: 15,
            title: 'Documental de Naturaleza',
            thumbnail: 'https://picsum.photos/300/170?random=15',
            video: '',
            description: 'Explora los lugares más remotos del planeta.',
            year: 2024,
            duration: '1h 30m',
            rating: 'ATP'
        },
        {
            id: 16,
            title: 'Documental Histórico',
            thumbnail: 'https://picsum.photos/300/170?random=16',
            video: '',
            description: 'Conoce los eventos que cambiaron el mundo.',
            year: 2023,
            duration: '2h',
            rating: '13+'
        },
        {
            id: 17,
            title: 'Documental Científico',
            thumbnail: 'https://picsum.photos/300/170?random=17',
            video: '',
            description: 'Los misterios del universo revelados.',
            year: 2024,
            duration: '1h 45m',
            rating: 'ATP'
        },
        {
            id: 18,
            title: 'Documental Musical',
            thumbnail: 'https://picsum.photos/300/170?random=18',
            video: '',
            description: 'La historia de los grandes artistas musicales.',
            year: 2023,
            duration: '1h 55m',
            rating: '13+'
        }
    ]
};

// Contenido destacado para el hero banner
const heroContent = {
    title: 'El Gran Estreno',
    description: 'Una épica historia de aventura y valentía que te mantendrá al borde del asiento. No te pierdas el evento cinematográfico del año.',
    background: 'https://picsum.photos/1920/1080?random=100',
    video: '', // URL de tu video destacado
    year: 2024,
    duration: '2h 30m',
    rating: '16+'
};
