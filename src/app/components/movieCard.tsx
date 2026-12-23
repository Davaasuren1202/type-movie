import { Star, Vote } from "lucide-react";
import { Movie } from "./movieType";

export const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <div className="w-[18%] border dark:bg-purple-700 bg-amber-400 rounded-lg overflow-hidden">
      <div>
        {/* <img
          className="relative"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt=""
        /> */}
        <div
          className="h-90 w-full bg-cover bg-center p-3 flex flex-col justify-between"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w500${movie.poster_path})`,
          }}
        >
          <p className="flex px-2 bg-gray-800 text-sm border w-fit rounded-full text-white">
            HALL #
          </p>
          <div className="border rounded-lg p-1 text-sm flex w-fit bg-gray-900 text-white">
            <Star className="w-4 h-4" />
            {movie.vote_average}
          </div>
        </div>
      </div>
      <div className="p-2">
        <h1>{movie.title}</h1>
        <p className="text-xs">{movie.genre_ids}</p>
      </div>
    </div>
  );
};
