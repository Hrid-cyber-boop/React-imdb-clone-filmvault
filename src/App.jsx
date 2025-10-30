import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Banner from "./components/Banner.jsx";
import Movies from "./components/Movies.jsx";
import WatchList from "./components/WatchList.jsx";
import { Navbar } from "./components/Navbar.jsx";

function App() {
  const [watchList, setWatchList] = useState(() => {
    const stored = localStorage.getItem("watchlist");
    return stored ? JSON.parse(stored) : [];
  });


  const handleAddToWatchlist = (movieObj) => {
    if (!watchList.some(m => m.id === movieObj.id)) {
      const newList = [...watchList, movieObj];
      setWatchList(newList);
      localStorage.setItem("watchlist", JSON.stringify(newList));
    }
  };

  const handleRemoveFromWatchlist = (movieObj) => {
    const newList = watchList.filter(m => m.id !== movieObj.id);
    setWatchList(newList);
    localStorage.setItem("watchlist", JSON.stringify(newList));
  };

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchList));
  }, [watchList]);

  return (
 <div className="min-h-screen bg-black">

      <Navbar />
      
      <Routes>
        {/* Home route - Shows Banner and Movies */}
        <Route 
          path="/" 
          element={
            <>
              <Banner />
              <Movies
                watchList={watchList}
                handleAddToWatchlist={handleAddToWatchlist}
                handleRemoveFromWatchlist={handleRemoveFromWatchlist}
              />
            </>
          } 
        />
        
        {/* Watchlist route - Shows only WatchList */}
        <Route 
          path="/watchlist" 
          element={
            <WatchList
              watchList={watchList}
              setWatchList={setWatchList}
            />
          } 
        />
      </Routes>
    </div >
  );
}

export default App;
