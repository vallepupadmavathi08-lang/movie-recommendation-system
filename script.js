
const movies = [
    {
        title: "Avengers: Endgame",
        genre: "Action",
        rating: 8.4,
        year: 2019,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        title: "The Dark Knight",
        genre: "Action",
        rating: 9.0,
        year: 2008,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        title: "The Hangover",
        genre: "Comedy",
        rating: 7.7,
        year: 2009,
        image: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg"
    },
    {
        title: "La La Land",
        genre: "Romance",
        rating: 8.0,
        year: 2016,
        image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg"
    },
    {
        title: "The Conjuring",
        genre: "Horror",
        rating: 7.5,
        year: 2013,
        image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
    },
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: 8.7,
        year: 2014,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        title: "Jumanji",
        genre: "Comedy",
        rating: 7.0,
        year: 1995,
        image: "https://image.tmdb.org/t/p/w500/vgpXmVaVyUL7GGiDeiK1mKEKzcX.jpg"
    },
    {
        title: "Inception",
        genre: "Sci-Fi",
        rating: 8.8,
        year: 2010,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    }
];

const container = document.getElementById("movieContainer");

function displayMovies(movieList) {
    container.innerHTML = "";

    if (movieList.length === 0) {
        container.innerHTML =
            '<p class="empty">No movies found. Try another search!</p>';
        return;
    }

    movieList.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const img = document.createElement("img");
        img.src = movie.image;
        img.alt = movie.title;

        const info = document.createElement("div");
        info.className = "movie-info";

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + movie.genre;

        const year = document.createElement("p");
        year.textContent = "Year: " + movie.year;

        const rating = document.createElement("p");
        rating.className = "rating";
        rating.textContent = "⭐ " + movie.rating + " / 10";

        info.append(title, genre, year, rating);
        card.append(img, info);
        container.appendChild(card);
    });
}

function recommendMovies() {
    const genre = document.getElementById("genreSelect").value;
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filteredMovies = movies.filter(movie => {
        const matchesGenre =
            genre === "All" || movie.genre === genre;

        const matchesSearch =
            movie.title.toLowerCase().includes(search);

        return matchesGenre && matchesSearch;
    });

    document.getElementById("heading").textContent =
        "Your Movie Recommendations";

    displayMovies(filteredMovies);
}

// Show all movies when the page loads
displayMovies(movies);

// Search automatically when typing
document.getElementById("searchInput")
    .addEventListener("input", recommendMovies);

// Filter when genre changes
document.getElementById("genreSelect")
    .addEventListener("change", recommendMovies);
