"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createMovie, addPrizeToMovie } from "../services/movie.service";
import { createPrize } from "@/modules/prizes/services/prize.service";
import { createActor, addMovieToActor } from "@/modules/actors/services/actor.service";

export const MovieCreationForm: React.FC = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form states
    const [movieData, setMovieData] = useState({
        title: "",
        poster: "",
        duration: "",
        country: "",
        releaseDate: "",
        popularity: "",
    });

    const [genreData, setGenreData] = useState({ type: "" });
    const [directorData, setDirectorData] = useState({ name: "", photo: "", birthDate: "", nationality: "", biography: "" });
    const [trailerData, setTrailerData] = useState({ name: "", url: "", duration: "", channel: "" });

    const [actorData, setActorData] = useState({
        name: "",
        photo: "",
        nationality: "",
        birthDate: "",
        biography: ""
    });

    const [prizeData, setPrizeData] = useState({
        name: "",
        category: "",
        year: "",
        status: "won"
    });

    const handleMovieChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMovieData({ ...movieData, [e.target.name]: e.target.value });
    };

    const handleActorChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setActorData({ ...actorData, [e.target.name]: e.target.value });
    };

    const handleTrailerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTrailerData({ ...trailerData, [e.target.name]: e.target.value });
    };

    const handleGenreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setGenreData({ ...genreData, [e.target.name]: e.target.value });
    };

    const handleDirectorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDirectorData({ ...directorData, [e.target.name]: e.target.value });
    };

    const handlePrizeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setPrizeData({ ...prizeData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // 0. CREATE REQUIRED SUB-ENTITIES FOR MOVIE (Genre, Director, Trailer)
            // A. Create Trailer
            const trailerPayload = { ...trailerData, duration: Number(trailerData.duration) };
            const trailerRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'}/youtube-trailers`, {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(trailerPayload)
            });
            if (!trailerRes.ok) throw new Error((await trailerRes.json()).message || "Failed to create trailer");
            const trailer = await trailerRes.json();

            // B. Create Genre
            const genreRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'}/genres`, {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(genreData)
            });
            if (!genreRes.ok) throw new Error((await genreRes.json()).message || "Failed to create genre");
            const genre = await genreRes.json();

            // C. Create Director
            const directorPayload = {
                ...directorData,
                birthDate: directorData.birthDate ? new Date(`${directorData.birthDate}T00:00:00Z`).toISOString() : undefined
            };
            const directorRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'}/directors`, {
                method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(directorPayload)
            });
            if (!directorRes.ok) throw new Error((await directorRes.json()).message || "Failed to create director");
            const director = await directorRes.json();

            // 1. Prepare and Create Movie
            const payloadMovie: any = { ...movieData };
            payloadMovie.duration = Number(payloadMovie.duration);
            payloadMovie.popularity = Number(payloadMovie.popularity);
            if (payloadMovie.releaseDate) {
                payloadMovie.releaseDate = new Date(`${payloadMovie.releaseDate}T00:00:00Z`).toISOString();
            }
            // Bind required relations
            payloadMovie.genre = genre;
            payloadMovie.director = director;
            payloadMovie.youtubeTrailer = trailer;

            const createdMovie = await createMovie(payloadMovie);

            // 2. Prepare and Create Actor
            const payloadActor: any = { ...actorData };
            if (payloadActor.photo === "") delete payloadActor.photo;
            if (payloadActor.nationality === "") delete payloadActor.nationality;
            if (payloadActor.biography === "") delete payloadActor.biography;
            if (payloadActor.birthDate === "") {
                delete payloadActor.birthDate;
            } else if (payloadActor.birthDate) {
                payloadActor.birthDate = new Date(`${payloadActor.birthDate}T00:00:00Z`).toISOString();
            }
            const createdActor = await createActor(payloadActor);

            // 3. Prepare and Create Prize
            const payloadPrize: any = { ...prizeData };
            payloadPrize.year = Number(payloadPrize.year);
            const createdPrize = await createPrize(payloadPrize);

            // 4. Associate Movie to Actor
            await addMovieToActor(createdActor.id, createdMovie.id);

            // 5. Associate Prize to Movie
            await addPrizeToMovie(createdMovie.id, createdPrize.id);

            // Success, navigate back to movie list
            router.push("/movies");

        } catch (err: any) {
            console.error("Sequence creation error:", err);
            setError(err.message || 'Error en el proceso de creación conjunta');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm space-y-10">

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center justify-between">
                    <span>{error}</span>
                </div>
            )}

            {/* SECCIÓN 1: PELÍCULA */}
            <section>
                <div className="border-b border-zinc-200 dark:border-zinc-700 pb-4 mb-6 relative">
                    <span className="absolute -top-3 bg-white dark:bg-zinc-900 px-2 font-semibold text-lg text-blue-600 dark:text-blue-400">
                        1. Detalles de la Película
                    </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Título *</label>
                        <input type="text" name="title" required value={movieData.title} onChange={handleMovieChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ej. The Matrix" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">URL del Póster *</label>
                        <input type="url" name="poster" required value={movieData.poster} onChange={handleMovieChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="https://ejemplo.com/poster.jpg" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Duración (minutos) *</label>
                        <input type="number" name="duration" required min="1" value={movieData.duration} onChange={handleMovieChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">País *</label>
                        <input type="text" name="country" required value={movieData.country} onChange={handleMovieChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Fecha de Lanzamiento *</label>
                        <input type="date" name="releaseDate" required value={movieData.releaseDate} onChange={handleMovieChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Popularidad *</label>
                        <input type="number" name="popularity" required step="0.1" value={movieData.popularity} onChange={handleMovieChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>
            </section>

            {/* SECCIÓN 1.5 SUB-ENTIDADES */}
            <section className="space-y-6">
                <div className="border-t border-zinc-200 dark:border-zinc-700 pt-6"></div>

                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Detalles Requeridos de la Película</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Genero */}
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700">
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Género *</label>
                        <input type="text" name="type" required value={genreData.type} onChange={handleGenreChange} className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ej. Ciencia Ficción" />
                    </div>

                    {/* Director */}
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-4 col-span-1 md:col-span-2 lg:col-span-2">
                        <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Director</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Nombre *</label>
                                <input type="text" name="name" required value={directorData.name} onChange={handleDirectorChange} className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">URL Fotografía *</label>
                                <input type="url" name="photo" required value={directorData.photo} onChange={handleDirectorChange} className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" placeholder="https://" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Nacionalidad *</label>
                                <input type="text" name="nationality" required value={directorData.nationality} onChange={handleDirectorChange} className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Día de Nacimiento *</label>
                                <input type="date" name="birthDate" required value={directorData.birthDate} onChange={handleDirectorChange} className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Biografía *</label>
                                <input type="text" name="biography" required value={directorData.biography} onChange={handleDirectorChange} className="w-full px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                        </div>
                    </div>

                    {/* Trailer */}
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-4 col-span-1 md:col-span-2 lg:col-span-3">
                        <h4 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Tráiler Youtube</h4>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Nombre *</label>
                                <input type="text" name="name" required value={trailerData.name} onChange={handleTrailerChange} className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">URL Youtube *</label>
                                <input type="url" name="url" required value={trailerData.url} onChange={handleTrailerChange} className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Canal *</label>
                                <input type="text" name="channel" required value={trailerData.channel} onChange={handleTrailerChange} className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Duración (seg) *</label>
                                <input type="number" name="duration" required value={trailerData.duration} onChange={handleTrailerChange} className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:ring-1 focus:ring-blue-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECCIÓN 2: ACTOR */}
            <section>
                <div className="border-b border-zinc-200 dark:border-zinc-700 pb-4 mb-6 relative">
                    <span className="absolute -top-3 bg-white dark:bg-zinc-900 px-2 font-semibold text-lg text-green-600 dark:text-green-400">
                        2. Actor Principal
                    </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Nombre del Actor *</label>
                        <input type="text" name="name" required value={actorData.name} onChange={handleActorChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">URL de Fotografía</label>
                        <input type="url" name="photo" value={actorData.photo} onChange={handleActorChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Nacionalidad</label>
                        <input type="text" name="nationality" value={actorData.nationality} onChange={handleActorChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Fecha de Nacimiento</label>
                        <input type="date" name="birthDate" value={actorData.birthDate} onChange={handleActorChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Biografía</label>
                        <textarea name="biography" rows={3} value={actorData.biography} onChange={handleActorChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500 resize-none" />
                    </div>
                </div>
            </section>

            {/* SECCIÓN 3: PREMIO */}
            <section>
                <div className="border-b border-zinc-200 dark:border-zinc-700 pb-4 mb-6 relative">
                    <span className="absolute -top-3 bg-white dark:bg-zinc-900 px-2 font-semibold text-lg text-yellow-600 dark:text-yellow-400">
                        3. Premio de la Película
                    </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Nombre del Premio *</label>
                        <input type="text" name="name" required value={prizeData.name} onChange={handlePrizeChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Ej. Oscar a Mejor Película" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Categoría *</label>
                        <input type="text" name="category" required value={prizeData.category} onChange={handlePrizeChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Año *</label>
                        <input type="number" name="year" required min="1800" value={prizeData.year} onChange={handlePrizeChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Estado *</label>
                        <select name="status" required value={prizeData.status} onChange={handlePrizeChange} className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border rounded-lg focus:ring-2 focus:ring-blue-500">
                            <option value="won">Ganado</option>
                            <option value="nominated">Nominado</option>
                        </select>
                    </div>
                </div>
            </section>

            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-4">
                <button type="button" onClick={() => router.push("/movies")} className="px-6 py-2 rounded-lg font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                    Cancelar
                </button>
                <button type="submit" disabled={loading} className="px-8 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50">
                    {loading ? "Procesando..." : "Crear Conjunto"}
                </button>
            </div>
        </form>
    );
};
