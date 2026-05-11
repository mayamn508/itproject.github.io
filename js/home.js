document.addEventListener('DOMContentLoaded', () => {
    loadSuggestedMovies();
    bindSearch();
});

// Load suggested movies from local database
function loadSuggestedMovies() {
    const grid = document.getElementById('suggestedGrid');
    if (!grid) return;

    const allMovies = getAllMovies();
    const randomMovies = allMovies.sort(() => 0.5 - Math.random()).slice(0, 20);

    renderMovieGrid(randomMovies, grid);
}

function bindSearch() {
    const btn = document.getElementById('heroSearchBtn');
    const input = document.getElementById('globalSearchInput');

    if (btn && input) {
        btn.addEventListener('click', () => performSearch(input.value));
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch(input.value);
        });
    }
}

function performSearch(query) {
    query = query.trim();
    if (!query) return;

    const resultsArea = document.getElementById('searchResultsArea');
    const grid = document.getElementById('movieGrid');
    const suggestedSection = document.querySelector('.suggested-section');

    resultsArea.style.display = 'block';
    if (suggestedSection) suggestedSection.style.display = 'none';

    const results = searchMovies(query);

    if (results.length > 0) {
        renderMovieGrid(results, grid);
        document.getElementById('searchResultTitle').innerText = `🎬 Results for "${query}" (${results.length} found)`;
    } else {
        grid.innerHTML = '<p class="empty-msg">No movies found matching your search.</p>';
    }
}

function renderMovieGrid(movies, container) {
    if (!movies.length) {
        container.innerHTML = '<p class="empty-msg">No results found.</p>';
        return;
    }

    container.innerHTML = movies.map(movie => `
        <div class="movie-card" onclick="location.href='details.html?id=${movie.imdbID}'">
            <img src="${movie.Poster}" alt="${escapeHtml(movie.Title)}" loading="lazy">
            <div class="movie-info">
                <h3>${escapeHtml(movie.Title)}</h3>
                <p>${movie.Year}</p>
            </div>
        </div>
    `).join('');
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}