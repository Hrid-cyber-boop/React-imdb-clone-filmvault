import React from "react";

function MovieCard({
  movieObj,
  poster_path,
  name,
  handleAddToWatchlist,
  handleRemoveFromWatchlist,
  watchList,
}) {
  function doesContain(movieObj) {
    return watchList?.some((m) => m.id === movieObj.id)
  }

  if (!poster_path) {
    // Fallback when no poster is available
    return (
      <div className="h-[40vh] w-[200px] bg-gray-300 rounded-xl flex items-center justify-center m-2">
        <span className="text-sm text-gray-700 text-center px-2">{name}</span>
        <div className="flex items-center">
          <span className="text-sm text-gray-700 mr-2">{name}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className="h-[40vh] w-[200px] bg-center bg-cover rounded-xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end m-2"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/w500${poster_path})`,
      }}
    >
      {doesContain(movieObj) ? (
        <div
          onClick={() => handleRemoveFromWatchlist(movieObj)}
          className="bg-black bg-opacity-70 text-white text-center w-full rounded-b-xl text-sm p-1"
        >
          Remove <span>&#10060;</span>
        </div>
      ) : (
        <div
          onClick={() => handleAddToWatchlist(movieObj)}
          className="bg-black bg-opacity-70 text-white text-center w-full rounded-b-xl text-sm p-1"
        >
          {name} <span>&#128525;</span>
        </div>
      )}
    </div>
  )
}

export default MovieCard
