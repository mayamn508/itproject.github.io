function startComparison() {
    const name1 = document.getElementById('movieInput1').value.trim();
    const name2 = document.getElementById('movieInput2').value.trim();

    if (!name1 || !name2) {
        alert("Please enter both movie names.");
        return;
    }

    const movie1 = searchMovies(name1)[0];
    const movie2 = searchMovies(name2)[0];

    if (!movie1) {
        alert("First movie not found!");
        updateColumn(null, 1);
    } else {
        updateColumn(movie1, 1);
    }

    if (!movie2) {
        alert("Second movie not found!");
        updateColumn(null, 2);
    } else {
        updateColumn(movie2, 2);
    }
}

function updateColumn(movie, num) {
    if (movie) {
        document.getElementById(`title${num}`).innerText = movie.Title;
        document.getElementById(`year${num}`).innerText = movie.Year;
        document.getElementById(`time${num}`).innerText = movie.Runtime;
        document.getElementById(`cast${num}`).innerText = movie.Actors;

        const posterUrl = movie.Poster;
        document.getElementById(`poster${num}`).innerHTML = `<img src="${posterUrl}" class="poster-img" alt="Poster">`;

        let imdb = "N/A", rotten = "N/A", meta = "N/A";

        if (movie.Ratings) {
            movie.Ratings.forEach(rating => {
                if (rating.Source === "Internet Movie Database") imdb = "⭐ " + rating.Value;
                else if (rating.Source === "Rotten Tomatoes") rotten = "🍅 " + rating.Value;
                else if (rating.Source === "Metacritic") meta = "Ⓜ️ " + rating.Value;
            });
        }

        document.getElementById(`imdb${num}`).innerText = imdb;
        document.getElementById(`rotten${num}`).innerText = rotten;
        document.getElementById(`meta${num}`).innerText = meta;
    } else {
        document.getElementById(`title${num}`).innerText = "Not Found";
        document.getElementById(`year${num}`).innerText = "-";
        document.getElementById(`time${num}`).innerText = "-";
        document.getElementById(`cast${num}`).innerText = "-";
        document.getElementById(`poster${num}`).innerHTML = '<div class="poster-placeholder">?</div>';
        document.getElementById(`imdb${num}`).innerText = "N/A";
        document.getElementById(`rotten${num}`).innerText = "N/A";
        document.getElementById(`meta${num}`).innerText = "N/A";
    }
}