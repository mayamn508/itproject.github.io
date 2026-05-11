function getWatchlistKey() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    return user ? `watchlist_${user.email}` : 'watchlist_guest';
}

function loadWatchlist() {
    return JSON.parse(localStorage.getItem(getWatchlistKey()) || '[]');
}

function saveWatchlist(list) {
    localStorage.setItem(getWatchlistKey(), JSON.stringify(list));
}

function renderWatchlist() {
    const grid = document.getElementById('watchlistGrid');
    const emptyMsg = document.getElementById('emptyMsg');
    const countSpan = document.getElementById('count');

    if (!grid) return;

    const watchlist = loadWatchlist();

    if (countSpan) countSpan.innerText = watchlist.length;

    if (watchlist.length === 0) {
        if (emptyMsg) emptyMsg.style.display = 'block';
        grid.innerHTML = '';
        return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';

    grid.innerHTML = watchlist.map(movie => `
        <div class="movie-card" onclick="location.href='details.html?id=${movie.imdbID}'">
            <button class="remove-btn" onclick="removeFromWatchlist('${movie.imdbID}', event)" title="Remove">✕</button>
            <img src="${movie.Poster}" alt="${escapeHtml(movie.Title)}" loading="lazy">
            <div class="movie-info">
                <h3>${escapeHtml(movie.Title)}</h3>
                <p>${movie.Year}</p>
            </div>
        </div>
    `).join('');
}

function removeFromWatchlist(imdbID, event) {
    event.stopPropagation();
    let watchlist = loadWatchlist();
    watchlist = watchlist.filter(m => m.imdbID !== imdbID);
    saveWatchlist(watchlist);
    renderWatchlist();
}

function addToWatchlist() {
    const input = document.getElementById('watchInput');
    const query = input.value.trim();

    if (!query) {
        alert("Please enter a movie name.");
        return;
    }

    const results = searchMovies(query);

    if (results.length === 0) {
        alert("No movies found!");
        return;
    }

    showSearchResults(results);
}

function showSearchResults(movies) {
    let resultsGrid = document.getElementById('searchResults');

    if (!resultsGrid) {
        resultsGrid = document.createElement('div');
        resultsGrid.id = 'searchResults';
        resultsGrid.className = 'results-grid';
        const hero = document.querySelector('.hero-section');
        if (hero) hero.appendChild(resultsGrid);
    }

    resultsGrid.innerHTML = `
        <p class="results-label">Select a movie to add to your watchlist:</p>
        <div class="results-cards">
            ${movies.map(movie => `
                <div class="result-card" onclick="selectMovie('${movie.imdbID}', '${escapeHtml(movie.Title)}', '${movie.Year}', '${movie.Poster}')">
                    <img src="${movie.Poster}" class="result-poster" onerror="this.style.display='none'">
                    <div class="result-info">
                        <span class="result-title">${escapeHtml(movie.Title)}</span>
                        <span class="result-year">${movie.Year}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function selectMovie(imdbID, title, year, poster) {
    const watchlist = loadWatchlist();

    if (watchlist.find(m => m.imdbID === imdbID)) {
        alert("This movie is already in your watchlist!");
        return;
    }

    watchlist.push({
        imdbID: imdbID,
        Title: title,
        Year: year,
        Poster: poster
    });

    saveWatchlist(watchlist);
    renderWatchlist();

    document.getElementById('watchInput').value = '';
    const resultsGrid = document.getElementById('searchResults');
    if (resultsGrid) resultsGrid.remove();

    alert(`"${title}" added to your watchlist!`);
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

document.addEventListener('DOMContentLoaded', renderWatchlist);