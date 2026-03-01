import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import React from "react";
import { NavBarFilm } from "./components/NavBarFilm";
import { MovieVideo } from "./components/MovieVideo";

export default async function MovieIdPage({
  params,
}: {
  params: { movieId: string };
}) {
  const movieFilm = await db.movie.findUnique({
    where: {
      id: params.movieId,
    },
  });

  const popularMovie = await db.movie.findUnique({
    where: {
      id: params.movieId,
    },
  });

  if (!movieFilm && !popularMovie) {
    redirect("/");
  }

  const currentMovie = movieFilm
    ? movieFilm.movieVideo
    : popularMovie
      ? popularMovie.movieVideo
      : "";

  const titleMovie = movieFilm
    ? movieFilm.title
    : popularMovie
      ? popularMovie.title
      : "";

  return (
    <div className="h-screen w-full bg-black">
      <NavBarFilm movieTitle={titleMovie} />
      <MovieVideo currentMovie={currentMovie} />
    </div>
  );
}
