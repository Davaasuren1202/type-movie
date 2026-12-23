"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MovieCard } from "./components/movieCard";
import { Header } from "./components/header";
import { Footer } from "./components/footer";

export default function Home() {
  const [movies, setMovies] = useState([]);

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

      <div className="flex flex-wrap items-center justify-between w-7xl px-4 py-10">
        {movies.map((movie) => {
          return <MovieCard movie={movie} />;
        })}
      </div>
      <Footer />
    </div>
  );
}
