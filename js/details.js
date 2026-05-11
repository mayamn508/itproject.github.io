const urlParams = new URLSearchParams(window.location.search);
const imdbID = urlParams.get('id');

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        if (m === '"') return '&quot;';
        if (m === "'") return '&#39;';
        return m;
    });
}

function loadMovieDetails() {
    const container = document.getElementById('detailsContainer');

    if (!imdbID) {
        container.innerHTML = "<h2>No movie selected!</h2>";
        return;
    }

    const movie = getMovieById(imdbID);

    if (!movie) {
        container.innerHTML = "<h2>Movie not found!</h2>";
        return;
    }

    let ratingsHTML = '';
    if (movie.Ratings && movie.Ratings.length > 0) {
        movie.Ratings.forEach(rating => {
            let icon = '';
            if (rating.Source === "Internet Movie Database") icon = "⭐ IMDb: ";
            else if (rating.Source === "Rotten Tomatoes") icon = "🍅 Rotten: ";
            else if (rating.Source === "Metacritic") icon = "Ⓜ️ Metacritic: ";
            else icon = "📊 " + rating.Source + ": ";
            ratingsHTML += `<span class="rating-chip">${icon} <b>${escapeHtml(rating.Value)}</b></span>`;
        });
    }

    container.innerHTML = `
        <div class="poster-section">
            <img src="${movie.Poster}" alt="${escapeHtml(movie.Title)}">
        </div>
        <div class="info-section">
            <h1>${escapeHtml(movie.Title)}</h1>
            <div class="meta-data">
                <span>📅 ${escapeHtml(movie.Year)}</span> | <span>⏱️ ${escapeHtml(movie.Runtime)}</span>
            </div>
            <div class="all-ratings">
                ${ratingsHTML}
            </div>
            <p class="plot">${escapeHtml(movie.Plot)}</p>
            <div class="details-grid">
                <div class="detail-item">
                    <label>Director</label>
                    <p>${escapeHtml(movie.Director)}</p>
                </div>
                <div class="detail-item">
                    <label>Actors</label>
                    <p>${escapeHtml(movie.Actors)}</p>
                </div>
                <div class="detail-item">
                    <label>Genre</label>
                    <p>${escapeHtml(movie.Genre)}</p>
                </div>
            </div>
        </div>
    `;
}

loadMovieDetails();