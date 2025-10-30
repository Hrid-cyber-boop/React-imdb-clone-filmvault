import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";
import Pagination from "./Pagination";

function Movies({ handleAddToWatchlist, handleRemoveFromWatchlist, watchList }) {
  const [movies, setMovies] = useState([]);
  const [pageNo, setPageNo] = useState(1);

  const handlePrev = () => setPageNo(pageNo === 1 ? 1 : pageNo - 1);
  const handleNext = () => setPageNo(pageNo + 1);

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=d2d3023cb674e1fb9ef4bd04eb0d2900&language=en-US&page=${pageNo}`
      )
      .then((res) => {
        setMovies(res.data.results);
      })
      .catch((err) => {
        console.error("Error fetching movies:", err);
      });
  }, [pageNo]);

  return (
    <div className="p-5">
      <div className="text-xl m-5 font-bold text-center">Trending Movies</div>
      <div className="flex flex-row flex-wrap justify-around">
        {movies.map((movieObj) => (
          <MovieCard
            movieObj={movieObj}
            key={movieObj.id}
            poster_path={movieObj.poster_path}
            name={movieObj.title}
            handleAddToWatchlist={handleAddToWatchlist}
            handleRemoveFromWatchlist={handleRemoveFromWatchlist}
            watchList={watchList}
          />
        ))}
      </div>
      <Pagination
        pageNo={pageNo}
        handlePrev={handlePrev}
        handleNext={handleNext}
      />
    </div>
  )
}

export default Movies
