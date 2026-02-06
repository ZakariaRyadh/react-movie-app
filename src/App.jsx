import { useState, useEffect } from "react";
import MovieList from "./components/MovieList";
import MovieListHeading from "./components/MovieListHeading";
import SearchBox from "./SearchBox";
import AddFav from "./components/AddFav";
import RemoveFav from "./components/RemoveFav";

function App() {
  const [movies, setmovies] = useState([]);
  const [favo, setfavo] = useState([]);
  const [searchvalue, setsearchvalue] = useState("");
  
  const GetMovieRequest = async (searchvalue) => {
    const url = `http://www.omdbapi.com/?s=${searchvalue}&apikey=c3d3592d`;
    const response = await fetch(url);
    const responseJson = await response.json();
    if (responseJson.Search) {
      setmovies(responseJson.Search);
    }
  };
  
  useEffect(() => {
    GetMovieRequest(searchvalue);
  }, [searchvalue]);
  
  useEffect(() => {
    const moviefavourites = JSON.parse(localStorage.getItem("react-movie-app-fav"));
    if (moviefavourites) {  // Added null check
      setfavo(moviefavourites);
    }
  }, []);
  
  const savetolocalstorage = (items) => {
    localStorage.setItem("react-movie-app-fav", JSON.stringify(items));  // Fixed: JSON.stringify (capital J and S)
  };
  
  const addfavmovie = (movie) => {
    const newfavlist = [...favo, movie];
    setfavo(newfavlist);
    savetolocalstorage(newfavlist);
  };
  
  const removefavmovie = (movie) => {
    const newfavlist = favo.filter((favo) => favo.imdbID !== movie.imdbID);
    setfavo(newfavlist);
    savetolocalstorage(newfavlist);  
  };
  
  return (
    <div className="container-fluid movie-app">
      <div className="row d-flex align-items-center mt-4 mb-4 ">
        <MovieListHeading heading="Movies" />
        <SearchBox searchvalue={searchvalue} setsearchvalue={setsearchvalue} />
      </div>
      <div className="row">
        <MovieList
          movies={movies}
          handlefavclick={addfavmovie}
          FavComponent={AddFav}
        />
      </div>
      <div className="row d-flex align-items-center mt-4 mb-4 ">
        <MovieListHeading heading="Favourites" />
      </div>
      <div className="row">
        <MovieList
          movies={favo}
          handlefavclick={removefavmovie}
          FavComponent={RemoveFav}
        />
      </div>
    </div>
  );
}

export default App;