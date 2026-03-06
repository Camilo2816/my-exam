import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Movie } from "../models/movie.model";

interface MovieListProps {
    movies: Movie[];
}

export const MovieList: React.FC<MovieListProps> = ({ movies }) => {
    if (!movies || movies.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-700">
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">No hay películas registradas todavía.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map((movie) => {
                // Formatting date safely
                const displayDate = movie.releaseDate
                    ? new Date(movie.releaseDate).toLocaleDateString()
                    : "Fecha desconocida";

                // Finding first actor if any (assuming many-to-many relationship)
                const mainActorName = movie.actors && movie.actors.length > 0
                    ? movie.actors[0].name
                    : "Sin actor principal";

                // Finding prize if any
                const prizeName = movie.prizes && movie.prizes.length > 0
                    ? movie.prizes[0].name
                    : "Sin premios";

                return (
                    <Link key={movie.id} href={`/movies/${movie.id}`} className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col block cursor-pointer">
                        <div className="relative w-full aspect-[2/3] bg-zinc-100 dark:bg-zinc-800">
                            {movie.poster ? (
                                <Image
                                    src={movie.poster}
                                    alt={movie.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    unoptimized
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                                    <span>Sin Póster</span>
                                </div>
                            )}
                            {/* Gradient Overlay for better text readability if poster overlaps */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>

                        <div className="p-5 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1 line-clamp-1" title={movie.title}>
                                {movie.title}
                            </h3>
                            <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                                Lanza: {displayDate}
                            </div>

                            <div className="mt-auto space-y-3">
                                {movie.actors && movie.actors.length > 0 && (
                                    <div className="flex items-start gap-2 text-sm bg-zinc-50 dark:bg-zinc-800/50 p-2 rounded-lg">
                                        <span className="font-semibold text-zinc-700 dark:text-zinc-300 min-w-[50px]">Actor:</span>
                                        <span className="text-zinc-600 dark:text-zinc-400 line-clamp-1">{mainActorName}</span>
                                    </div>
                                )}
                                {movie.prizes && movie.prizes.length > 0 && (
                                    <div className="flex items-start gap-2 text-sm bg-yellow-50 dark:bg-yellow-900/10 p-2 rounded-lg border border-yellow-100 dark:border-yellow-900/50">
                                        <span className="font-semibold text-yellow-700 dark:text-yellow-500 min-w-[50px]">Premio:</span>
                                        <span className="text-yellow-600 dark:text-yellow-400 line-clamp-1">{prizeName}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
};
