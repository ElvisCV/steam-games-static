// JavaScript para funcionalidades de la sección de juegos

document.addEventListener('DOMContentLoaded', function() {
    
    // Lazy loading para imágenes de juegos
    const gameImages = document.querySelectorAll('.game-img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        gameImages.forEach(img => imageObserver.observe(img));
    }
    
    // Animación al hacer hover en las cards
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Scroll suave al cambiar de página
    const paginationLinks = document.querySelectorAll('.pagination .page-link');
    
    paginationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Scroll hacia arriba antes de cambiar de página
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
    
    // Contador de juegos visible
    const totalGames = document.querySelector('.text-muted');
    if (totalGames) {
        const count = totalGames.textContent.match(/\d+/);
        if (count) {
            console.log(`Total de juegos en el catálogo: ${count[0]}`);
        }
    }
    
    // Función para filtrar juegos
    function filterGames(searchTerm) {
        const cards = document.querySelectorAll('.game-card');
        searchTerm = searchTerm.toLowerCase();
        
        cards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const description = card.querySelector('.card-text').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    // Mensaje en consola
    console.log('Catálogo de juegos de Steam');
});

// Función para mostrar detalles del juego
function showGameDetails(gameId) {
    console.log(`Detalles del juego: ${gameId}`);
}

