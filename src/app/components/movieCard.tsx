import { Star, Vote } from "lucide-react";
import { Movie } from "./movieType";

export const MovieCard = ({ movie }: { movie: Movie }) => {
  const genres: Record<number, string> = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Science Fiction",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western",
  };
  return (
    <div className="w-full h-full flex flex-col border dark:bg-purple-700 bg-amber-400 rounded-lg overflow-hidden">
      <div>
        {/* <img
          className="relative"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt=""
        /> */}
        <div
          className="w-full bg-cover bg-center p-3 flex flex-col aspect-2/3 object-cover justify-between"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w500${movie.poster_path})`,
          }}
        >
          <p className="flex px-2 bg-gray-800 text-sm border w-fit rounded-full text-white">
            HALL #
          </p>
          <div className="border rounded-lg p-1 items-center gap-1 text-sm flex w-fit bg-gray-900 text-white">
            <Star className="w-4 h-4" />
            {movie.vote_average.toFixed(1)}
          </div>
        </div>
      </div>
      <div className="p-2">
        <h1 className="text-[20px] font-semibold">{movie.title}</h1>
        {/* <p className="text-xs">{movie.genre_ids}</p> */}
        <p className="text-sm">
          {movie.genre_ids
            .map((id) => genres[id])
            .filter(Boolean)
            .join(" • ")}
        </p>
      </div>
      <div className=" mt-auto border-t border-dashed p-2 text-[14px]">
        {movie.release_date}
      </div>
    </div>
  );
};
