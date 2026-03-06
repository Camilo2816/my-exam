import React from 'react';
import Link from 'next/link';
import { MovieList } from "@/modules/movies/ui/MovieList";
import { getMovies } from "@/modules/movies/services/movie.service";
import { Movie } from "@/modules/movies/models/movie.model";

export const metadata = {
    title: 'Películas | My Exam',
    description: 'Catálogo de películas y sus premios.',
};

export default async function MoviesPage() {
    let movies: Movie[] = [];
    let error = null;

    try {
        movies = await getMovies();
    } catch (err: any) {
        error = err.message || "Error al cargar las películas";
    }

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                <div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400">
                        Catálogo de Películas
                    </h1>
                    <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                        Explora las películas, sus actores principales y premios otorgados.
                    </p>
                </div>
                <Link
                    href="/movies/crear"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-medium bg-black dark:bg-white text-white dark:text-black hover:opacity-90 hover:scale-105 transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                    + Registrar Película
                </Link>
            </div>

            {error ? (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-6 rounded-xl border border-red-200 dark:border-red-800 flex items-center gap-4">
                    <span className="text-2xl">⚠️</span>
                    <div>
                        <h3 className="font-bold">Error de conexión</h3>
                        <p>{error}</p>
                    </div>
                </div>
            ) : (
                <MovieList movies={movies} />
            )}
        </div>
    );
}
