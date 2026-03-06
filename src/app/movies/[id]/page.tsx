import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getMovieById } from "@/modules/movies/services/movie.service";
import { Movie } from "@/modules/movies/models/movie.model";

export const metadata = {
    title: 'Detalle de Película | My Exam',
    description: 'Información detallada de la película.',
};

export default async function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    let movie: Movie | null = null;
    let error = null;

    try {
        movie = await getMovieById(id);
    } catch (err: any) {
        error = err.message || "Error al cargar la película";
    }

    if (error) {
        return (
            <div className="max-w-4xl mx-auto py-12 px-4">
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-6 rounded-xl border border-red-200 dark:border-red-800">
                    <h3 className="font-bold text-xl mb-2">Error</h3>
                    <p>{error}</p>
                    <Link href="/movies" className="inline-block mt-4 text-sm font-medium hover:underline">
                        ← Volver a películas
                    </Link>
                </div>
            </div>
        );
    }

    if (!movie) {
        return <div className="p-12 text-center text-zinc-500">Cargando película...</div>;
    }

    const displayDate = movie.releaseDate
        ? new Date(movie.releaseDate).toLocaleDateString()
        : "Fecha desconocida";

    return (
        <div className="max-w-6xl mx-auto py-8 px-4">
            <Link href="/movies" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-black dark:hover:text-white transition-colors mb-8">
                ← Volver al catálogo
            </Link>

            <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                {/* Poster Column */}
                <div className="w-full md:w-1/3 flex-shrink-0">
                    <div className="relative aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                        {movie.poster ? (
                            <Image
                                src={movie.poster}
                                alt={movie.title}
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                                Sin Póster
                            </div>
                        )}
                    </div>
                </div>

                {/* Details Column */}
                <div className="w-full md:w-2/3 flex flex-col">
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-2">
                            {movie.genre && (
                                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
                                    {movie.genre.type}
                                </span>
                            )}
                            <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider rounded-full">
                                {displayDate}
                            </span>
                            <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider rounded-full">
                                {movie.duration} min
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white mb-2 leading-tight">
                            {movie.title}
                        </h1>
                        <p className="text-lg text-zinc-500 dark:text-zinc-400">
                            País: {movie.country} • Popularidad: {movie.popularity}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
                        {/* Director */}
                        {movie.director && (
                            <div className="bg-zinc-50 dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4">
                                {movie.director.photo && (
                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex-shrink-0 relative">
                                        <Image src={movie.director.photo} alt={movie.director.name} fill className="object-cover" unoptimized />
                                    </div>
                                )}
                                <div>
                                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Director</p>
                                    <p className="font-bold text-zinc-900 dark:text-white">{movie.director.name}</p>
                                    <p className="text-sm text-zinc-500">{movie.director.nationality}</p>
                                </div>
                            </div>
                        )}

                        {/* Principales Actores */}
                        {movie.actors && movie.actors.length > 0 && (
                            <div className="bg-zinc-50 dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4">
                                {movie.actors[0].photo && (
                                    <div className="w-16 h-16 rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 flex-shrink-0 relative">
                                        <Image src={movie.actors[0].photo} alt={movie.actors[0].name} fill className="object-cover" unoptimized />
                                    </div>
                                )}
                                <div>
                                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">Actor Principal</p>
                                    <p className="font-bold text-zinc-900 dark:text-white">{movie.actors[0].name}</p>
                                    <p className="text-sm text-zinc-500">{movie.actors[0].nationality}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Premios */}
                    {movie.prizes && movie.prizes.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                                🏆 Premios Obtenidos
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {movie.prizes.map((prize: any) => (
                                    <div key={prize.id} className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/50 px-4 py-3 rounded-xl">
                                        <p className="font-bold text-yellow-800 dark:text-yellow-500">{prize.name}</p>
                                        <p className="text-sm text-yellow-700 dark:text-yellow-600">Categoria: {prize.category} ({prize.year}) - {prize.status}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Trailer */}
                    {movie.youtubeTrailer && (
                        <div className="mt-4">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">Tráiler Oficial</h3>
                            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-lg border border-zinc-200 dark:border-zinc-800 relative">
                                {/* If URL is highly structured we could embed, for now just a link overlay to demo */}
                                <a
                                    href={movie.youtubeTrailer.url}
                                    target="_blank" rel="noopener noreferrer"
                                    className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/80 hover:bg-zinc-900/60 transition-colors group"
                                >
                                    <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-xl">
                                        ▶
                                    </div>
                                    <span className="text-white font-medium">{movie.youtubeTrailer.name}</span>
                                    <span className="text-zinc-400 text-sm mt-1">Canal: {movie.youtubeTrailer.channel}</span>
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
