import React from "react";

const MovieList = ({ movies, handlefavclick, FavComponent }) => {
  return (
    <>
      {movies.map((movie, index) => (
        <div key={index} className="col-auto image-container">
          <img 
            src={movie.Poster} 
            alt="movie"
            style={{ width: '300px', height: '400px' }}
          />
          <div 
            onClick={() => handlefavclick(movie)}
            className="overlay d-flex align-items-center justify-content-center"
          >
            <FavComponent />
          </div>
        </div>
      ))}
    </>
  );
};

export default MovieList;