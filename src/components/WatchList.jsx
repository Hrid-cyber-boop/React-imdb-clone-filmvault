import React, { useState, useEffect } from "react";
import TMDB_GENRES from "./Utility/Genre.js";

function WatchList({ watchList, setWatchList }) {
  const [search, setSearch] = useState("");
  const [genreList, setGenreList] = useState(["All Genres"]);
  const [activeGenre, setActiveGenre] = useState("All Genres");

  useEffect(() => {
    const genres = new Set(["All Genres"]);
    watchList.forEach((movie) => {
      const ids = Array.isArray(movie.genre_ids) ? movie.genre_ids : [];
      ids.forEach((id) => {
        const name = TMDB_GENRES[id];
        if (name) genres.add(name);
      });
    });
    setGenreList(Array.from(genres));
  }, [watchList]);

  const sortByRatingsAsc = () => {
    const sorted = [...watchList].sort(
      (a, b) => (a.vote_average ?? 0) - (b.vote_average ?? 0)
    );
    setWatchList(sorted);
    localStorage.setItem("watchlist", JSON.stringify(sorted));
  };

  const sortByRatingsDesc = () => {
    const sorted = [...watchList].sort(
      (a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0)
    );
    setWatchList(sorted);
    localStorage.setItem("watchlist", JSON.stringify(sorted));
  };

  const removeFromWatchlist = (movieObj) => {
    const filtered = watchList.filter((m) => m.id !== movieObj.id);
    setWatchList(filtered);
    localStorage.setItem("watchlist", JSON.stringify(filtered));
  };

  const filtered = watchList
    .filter((m) => (m.title || "").toLowerCase().includes(search.toLowerCase()))
    .filter((m) => {
      if (activeGenre === "All Genres") return true;
      const names = (Array.isArray(m.genre_ids) ? m.genre_ids : [])
        .map((id) => TMDB_GENRES[id])
        .filter(Boolean);
      return names.includes(activeGenre);
    });

  return (
    <>
      <div className="flex justify-center flex-wrap m-4">
        {genreList.map((g) => (
          <div
            key={g}
            onClick={() => setActiveGenre(g)}
            className={`flex justify-center items-center h-[3rem] w-[9rem] rounded-xl text-white font-bold mx-4 cursor-pointer ${
              g === activeGenre ? "bg-blue-400" : "bg-blue-700"
            }`}
          >
            {g}
          </div>
        ))}
      </div>

      <div className="flex justify-center my-4">
        <input
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          type="text"
          placeholder="Search"
          className="h-[3rem] w-[18rem] bg-gray-200 outline-none px-4"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 m-8">
        <table className="w-full text-gray-500 text-center">
          <thead className="border-b-2">
            <tr>
              <th className="py-3 px-2">Name</th>
              <th className="py-3 px-2">
                <div className="flex justify-center items-center gap-2">
                  <button
                    type="button"
                    onClick={sortByRatingsAsc}
                    className="p-1"
                    aria-label="Sort ratings ascending"
                  >
                    <i className="fa-solid fa-arrow-up"></i>
                  </button>
                  <span>Ratings</span>
                  <button
                    type="button"
                    onClick={sortByRatingsDesc}
                    className="p-1"
                    aria-label="Sort ratings descending"
                  >
                    <i className="fa-solid fa-arrow-down"></i>
                  </button>
                </div>
              </th>
              <th className="py-3 px-2">Popularity</th>
              <th className="py-3 px-2">Genre</th>
              <th className="py-3 px-2"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((movieObj) => (
              <tr key={movieObj.id} className="border-b-2">
                <td className="flex items-center py-6 px-4">
                  <img
                    className="h-[6rem] w-[10rem] object-cover"
                    src={`https://image.tmdb.org/t/p/w500${movieObj.poster_path}`}
                    alt={movieObj.title}
                  />
                  <div className="mx-10 text-left">{movieObj.title}</div>
                </td>
                <td>{movieObj.vote_average}</td>
                <td>{movieObj.popularity}</td>
                <td>
                  {(Array.isArray(movieObj.genre_ids) &&
                  movieObj.genre_ids.length
                    ? movieObj.genre_ids
                        .map((id) => TMDB_GENRES[id])
                        .filter(Boolean)
                    : []
                  ).join(", ") || "Unknown"}
                </td>
                <td>
                  <button
                    className="text-red-800 cursor-pointer"
                    onClick={() => removeFromWatchlist(movieObj)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default WatchList;
