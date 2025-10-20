// Base de datos de animes 
const animes = [
    {
        id: 1,
        title: "Solo Leveling: Season 2",
        year: 2025,
        genre: "shonen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/soloLeveling.webp",
        studio: "A-1 Pictures",
        episodes: 24,
        synopsis: "Sung Jin-Woo se enfrenta a nuevos enemigos y desafíos como el Cazador más poderoso del mundo.",
        review: "Una de las adaptaciones más esperadas. La animación mejora y la historia se vuelve más intensa.",
        comments: []
    },
    {
        id: 2,
        title: "Chainsaw Man: Reze Arc",
        year: 2025,
        genre: "seinen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/chainsawman.jpg",
        studio: "MAPPA",
        episodes: 1,
        synopsis: "Denji enfrenta a Reze en un arco lleno de acción, tragedia y emociones.",
        review: "Brutal, emocional y visualmente impactante. Una obra madura y fiel al manga.",
        comments: []
    },
    {
        id: 3,
        title: "The Apothecary Diaries: Temporada 2",
        year: 2025,
        genre: "drama",
        rating: "⭐⭐⭐⭐",
        poster: "img/2.webp",
        studio: "Toho Animation / OLM",
        episodes: 24,
        synopsis: "Mao Mao sigue resolviendo misterios en la corte imperial, rodeada de intriga y veneno.",
        review: "Una serie inteligente, con gran desarrollo de personajes y ambientación histórica impecable.",
        comments: []
    },
    {
        id: 4,
        title: "Frieren: Beyond Journey’s End",
        year: 2023,
        genre: "shonen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/3.jpg",
        studio: "Madhouse",
        episodes: 28,
        synopsis: "Frieren, una elfa inmortal, emprende un viaje introspectivo tras la muerte de sus antiguos compañeros.",
        review: "Profunda y emocional. Una reflexión hermosa sobre el tiempo, la memoria y la humanidad.",
        comments: []
    },
    {
        id: 5,
        title: "Dandadan",
        year: 2024,
        genre: "shonen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/Dandadan.webp",
        studio: "Science SARU",
        episodes: 12,
        synopsis: "Okarun y Momo enfrentan lo sobrenatural entre alienígenas, fantasmas y romance adolescente.",
        review: "Un cóctel de humor, acción y locura visual. Divertido y muy original.",
        comments: []
    },
    {
        id: 6,
        title: "Gachiakuta",
        year: 2025,
        genre: "seinen",
        rating: "⭐⭐⭐⭐⭐⭐⭐",
        poster: "img/12.jpg",
        studio: "Bones",
        episodes: 12,
        synopsis: "Rudo, un marginado, busca justicia en un mundo corrupto lleno de criaturas nacidas de la basura.",
        review: "Crudo y con estilo visual potente. Ideal para los fans del arte dinámico y las historias oscuras.",
        comments: []
    },
    {
        id: 7,
        title: "Attack on Titan: The Final Season Part 4",
        year: 2023,
        genre: "seinen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/13.jpg",
        studio: "MAPPA",
        episodes: 2,
        synopsis: "El desenlace de la batalla entre la humanidad y los titanes llega con una conclusión epica.",
        review: "Impactante cierre. Filosófico, emotivo y devastador. Uno de los mejores finales del anime moderno.",
        comments: []
    },
    {
        id: 8,
        title: "Demon Slayer: Kimetsu no Yaiba",
        year: 2019,
        genre: "shonen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/14.jpg",
        studio: "ufotable",
        episodes: 26,
        synopsis: "Tanjiro Kamado busca vengar a su familia y salvar a su hermana de una maldición demoníaca.",
        review: "Animación sublime, historia emotiva y peleas coreografiadas con maestría. Un clásico moderno.",
        comments: []
    },
    {
        id: 9,
        title: "Jujutsu Kaisen",
        year: 2020,
        genre: "shonen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/8.jpg",
        studio: "MAPPA",
        episodes: 24,
        synopsis: "Yuji Itadori se une a la escuela de hechicería para luchar contra maldiciones.",
        review: "Rápido, brutal y emocional. Destaca por su animación y personajes carismáticos.",
        comments: []
    },
    {
        id: 10,
        title: "Spy x Family",
        year: 2022,
        genre: "shoujo",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/5.jpg",
        studio: "Wit Studio / CloverWorks",
        episodes: 25,
        synopsis: "Un espía, una asesina y una niña telepata fingen ser una familia perfecta.",
        review: "Encantadora y divertida. Combina acción, humor y ternura de manera magistral.",
        comments: []
    },
    {
        id: 11,
        title: "Your Name",
        year: 2016,
        genre: "shoujo",
        rating: "⭐⭐⭐⭐",
        poster: "img/6.jpg",
        studio: "CoMix Wave Films",
        episodes: 1,
        synopsis: "Dos adolescentes que intercambian cuerpos descubren un lazo que trasciende el tiempo y el destino.",
        review: "Visualmente espectacular y profundamente emotiva. Una obra maestra del cine moderno.",
        comments: []
    },
    {
        id: 12,
        title: "Fullmetal Alchemist: Brotherhood",
        year: 2009,
        genre: "shonen",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/7.jpg",
        studio: "Bones",
        episodes: 64,
        synopsis: "Los hermanos Elric buscan restaurar sus cuerpos tras un fallido intento de alquimia prohibida.",
        review: "Perfecto balance entre acción, filosofía y emoción. Un clásico imprescindible.",
        comments: []
    },
    {
        id: 13,
        title: "Vivy: Fluorite Eye’s Song",
        year: 2021,
        genre: "seinen",
        rating: "⭐⭐⭐⭐⭐⭐⭐⭐⭐",
        poster: "img/15.jpg",
        studio: "Wit Studio",
        episodes: 13,
        synopsis: "Una inteligencia artificial cantante lucha por detener una guerra entre humanos y androides.",
        review: "Visualmente deslumbrante, con una trama emocional sobre identidad y propósito.",
        comments: [
            {name: "Cuervo",
            text: "Muy MUY buen anime sobre Ias.",
            date: "12/10/2025"}
        ]
    },
    {
        id: 14,
        title: "Toradora!",
        year: 2008,
        genre: "shoujo",
        rating: "⭐⭐⭐⭐",
        poster: "img/9.jpg",
        studio: "J.C.Staff",
        episodes: 25,
        synopsis: "Dos estudiantes con personalidades opuestas se ayudan mutuamente a conquistar a sus amores.",
        review: "Romántica, divertida y con desarrollo de personajes realista. Un clásico del genero escolar.",
        comments: []
    },
    {
        id: 15,
        title: "Steins;Gate",
        year: 2011,
        genre: "seinen",
        rating: "⭐⭐⭐⭐⭐⭐⭐⭐",
        poster: "img/10.jpg",
        studio: "White Fox",
        episodes: 24,
        synopsis: "Un grupo de amigos descubre accidentalmente cómo enviar mensajes al pasado.",
        review: "Un thriller de ciencia ficción brillante, con una narrativa compleja y emocional.",
        comments: [
            {name: "Cuervo",
            text: "Lo mejor que he visto en un anime muy realista los personajes.",
            date: "12/10/2025"}
        ]
    },
    {
        id: 16,
        title: "Clannad: After Story",
        year: 2008,
        genre: "drama",
        rating: "⭐⭐⭐⭐⭐",
        poster: "img/11.jpg",
        studio: "Kyoto Animation",
        episodes: 24,
        synopsis: "La historia de Tomoya y Nagisa continúa, mostrando los altibajos de la vida adulta.",
        review: "Una de las historias más conmovedoras del anime. Llena de lecciones sobre amor y perdida.",
        comments: []
    }
];


        let currentanimeId = null;

        // Mostrar los Animes en la pagina principal
        function displayanimes(animesToShow) {
            const animesList = document.getElementById('animesList');
            animesList.innerHTML = '';

            animesToShow.forEach(anime => {
                const animeCard = `
                    <div class="col-6 col-sm-4 col-md-3">
                        <div class="anime-card" onclick="showDetail(${anime.id})">
                            <img src="${anime.poster}" class="anime-poster" alt="${anime.title}">
                            <div class="anime-title">${anime.title}</div>
                            <div>${anime.rating}</div>
                            <small class="text-muted">${anime.year} - ${anime.genre}</small>
                        </div>
                    </div>
                `;
                animesList.innerHTML += animeCard;
            });
        }

        // Mostrar detalle del anime
        function showDetail(animeId) {
            currentanimeId = animeId;
            const anime = animes.find(m => m.id === animeId);
            
            document.getElementById('homePage').classList.add('hidden');
            document.getElementById('detailPage').classList.remove('hidden');
            
            document.getElementById('detailPoster').src = anime.poster;
            document.getElementById('detailTitle').textContent = anime.title;
            document.getElementById('detailRating').textContent = anime.rating;
            document.getElementById('detailYear').textContent = anime.year;
            document.getElementById('detailGenre').textContent = anime.genre;
            document.getElementById('detailStudio').textContent = anime.studio;
            document.getElementById('detailEpisodes').textContent = anime.episodes;
            document.getElementById('detailSynopsis').textContent = anime.synopsis;
            document.getElementById('detailReview').textContent = anime.review;
            
            displayComments(anime.comments);
        }

        // Volver a la pagina principal
        function showHome() {
            document.getElementById('detailPage').classList.add('hidden');
            document.getElementById('homePage').classList.remove('hidden');
        }

        // Filtrar Animes
        function filteranimes() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const genre = document.getElementById('genreFilter').value;
           
            
            let filtered = animes;
            
            if (searchTerm) {
                filtered = filtered.filter(m => m.title.toLowerCase().includes(searchTerm));
            }
            
            if (genre) {
                filtered = filtered.filter(m => m.genre === genre);
            }
            
          
            
            displayanimes(filtered);
        }

        // Resetear filtros
        function resetFilters() {
            document.getElementById('searchInput').value = '';
            document.getElementById('genreFilter').value = '';
            displayanimes(animes);
        }

        // Mostrar comentarios
        function displayComments(comments) {
            const commentsList = document.getElementById('commentsList');
            commentsList.innerHTML = '';
            
            if (comments.length === 0) {
                commentsList.innerHTML = '<p class="text-muted">Aún no hay comentarios. ¡Se el primero en opinar!</p>';
                return;
            }
            
            comments.forEach(comment => {
                const commentBox = `
                    <div class="comment-box">
                        <strong>${comment.name}</strong>
                        <p class="mb-0">${comment.text}</p>
                        <small class="text-muted">${comment.date}</small>
                    </div>
                `;
                commentsList.innerHTML += commentBox;
            });
        }

        // Agregar comentario
        function addComment() {
            const name = document.getElementById('commentName').value;
            const text = document.getElementById('commentText').value;
            
            if (!name || !text) {
                alert('Por favor completa todos los campos');
                return;
            }
            
            const anime = animes.find(m => m.id === currentanimeId);
            const today = new Date().toLocaleDateString('es-ES');
            
            anime.comments.push({
                name: name,
                text: text,
                date: today
            });
            
            document.getElementById('commentName').value = '';
            document.getElementById('commentText').value = '';
            
            displayComments(anime.comments);
        }

        // Inicializar la pagina
        displayanimes(animes);
