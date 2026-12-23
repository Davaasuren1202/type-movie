"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MovieCard } from "./components/movieCard";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Movie } from "./components/movieType";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const getMovies = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YjI1YWNiNzA5MWU1YWRkYTEzZmJiODQ1ZDRkZWI4MCIsIm5iZiI6MTc5Nzk5MTc1OC4yOSwic3ViIjoiNmIyYjJkNGU5Njg4YjNiMDJhNTJmZDc2Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.dfs5RdbkklChnNgGm2Ibj6ruEOBdKKvlKWdxi1wV50w",
        },
      };

      const movieData = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        // "https://api.themoviedb.org/3/genre/movie/list?language=en",
        options,
      ).then((res) => res.json());
      console.log("movie data", movieData);
      setMovies(movieData.results);
    };
    getMovies();
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Header />

      {/* <div className="max-w-7xl flex flex-wrap items-center px-4 py-10"> */}
      <div className="max-w-7xl py-10 px-4 grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-6 w-full">
        {movies.map((movie) => {
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
      <Footer />
    </div>
  );
}
