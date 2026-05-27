import "./App.css";

import MovieCard from "./components/MovieCard";

import SearchBar from "./components/SearchBar";

import movies from "./data/movies";

function App() {

  function handleSearch() {

    const searchText = document.getElementById("searchInput").value.toLowerCase();

    const selectedGenre = document.getElementById("genreSelect").value;

    const movieCards = document.querySelectorAll(".movie-card");

    let found = false;

    movieCards.forEach((card) => {

      const title = card.getAttribute("data-title").toLowerCase();

      const genre = card.getAttribute("data-genre");

      const matchesTitle = title.includes(searchText);

      const matchesGenre =
      selectedGenre === "All" ||
      genre === selectedGenre;

      if(matchesTitle && matchesGenre){

        card.style.display = "block";

        found = true;

      }else{

        card.style.display = "none";
      }
    });

    const noMovies = document.getElementById("noMovies");

    noMovies.style.display =
    found ? "none" : "block";
  }

  function handleDelete(movieId){

    const movieCard =
    document.getElementById(
      "movie-" + movieId
    );

    movieCard.remove();

    const visibleCards =
    document.querySelectorAll(".movie-card");

    if(visibleCards.length === 0){

      document.getElementById("noMovies")
      .style.display = "block";
    }
  }

  function handleShowMore(title){

    alert(
      "More details about " + title
    );
  }

  return (

    <div className="app">

      <h1>
        Movie List Filter & Search
      </h1>

      <SearchBar
        onSearch={handleSearch}
      />

      <div className="movie-grid">

        {
          movies.map((movie) => (

            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              year={movie.year}
              rating={movie.rating}
              genre={movie.genre}
              description={movie.description}
              onDelete={handleDelete}
              onShowMore={handleShowMore}
            />

          ))
        }

      </div>

      <h2
        id="noMovies"
        style={{display:"none"}}
      >
        No Movies Found
      </h2>

    </div>
  );
}

export default App;