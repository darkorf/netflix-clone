import Image from "next/image";
import { TrendingMoviesProps } from "./TrendingMovies.types";
import { InfoExtraFilms } from "./InfoExtraFilm/InfoExtraFilms";

export function TrendingMovies(props: TrendingMoviesProps) {
  const { movies } = props;
  return (
    <div className="pt-11 md:pt-0 md:-top-24 lg:-top-20 relative px-[4%] z-50">
      <h3 className="text-2xl font-semibold mb-3">Las películas más vistas</h3>
      <div>
        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="cursor-pointer transition delay-300 hover:h-[14vh] group relative"
            >
              <div className="flex transition duration group-hover:opacity-90 delay-300 w-full justify-center">
                <Image
                  src={`https://raw.githubusercontent.com/ratasi/images-netflix-clone/refs/heads/main/ranking/${movie.ranking}.png`}
                  alt="Number"
                  width={116}
                  height={150}
                  className="h-auto w-auto lg:max-h-full z-40"
                />
                <Image
                  src={movie.thumbnailUrl}
                  alt="Image"
                  height={150}
                  width={116}
                  className="h-auto w-auto md:max-h-[180px] lg:max-h-full z-40"
                />
              </div>
              <InfoExtraFilms movies={movie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
