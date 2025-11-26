async function searchMovies() {
    const query = document.getElementById("searchInput").value;

    if (!query) {
        alert("Please enter a movie name");
        return;
    }

    const API_URL = `http://localhost:9595/api/search?q=${query}`;

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (data.Response === "False") {
            document.getElementById("results").innerHTML = "<h2>No movie found</h2>";
            return;
        }

        showResults(data.Search);

    } catch (error) {
        console.error("Error:", error);
        document.getElementById("results").innerHTML = "<h2>Server Error</h2>";
    }
}

function showResults(movies) {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    movies.forEach(movie => {
        const card = `
            <div class="movie-card">
                <img src="${movie.Poster}" alt="${movie.Title}">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
            </div>
        `;
        resultsDiv.innerHTML += card;
    });
}