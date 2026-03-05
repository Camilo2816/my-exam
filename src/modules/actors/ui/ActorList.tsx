import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Actor } from '../models/actor.model';

interface ActorListProps {
    actors: Actor[];
    onDelete?: (id: string | number) => void;
}

export const ActorList: React.FC<ActorListProps> = ({ actors, onDelete }) => {
    if (!actors || actors.length === 0) {
        return <div className="text-zinc-500 dark:text-zinc-400 py-8 text-center bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">No actors found.</div>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {actors.map((actor) => (
                <div key={actor.id} className="flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">

                    {actor.photo && (
                        <div className="h-48 w-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
                            <Image
                                src={actor.photo}
                                alt={actor.name || 'Actor photo'}
                                width={400}
                                height={200}
                                className="w-full h-full object-contain"
                                unoptimized
                            />
                        </div>
                    )}

                    <div className="p-6 flex-grow flex flex-col">
                        <div className="flex items-center gap-4 mb-4">
                            {!actor.photo && (
                                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex shrink-0 items-center justify-center text-xl font-bold text-zinc-700 dark:text-zinc-300">
                                    {actor.name ? actor.name.charAt(0).toUpperCase() : '?'}
                                </div>
                            )}
                            <div className="min-w-0">
                                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white capitalize truncate pr-2">
                                    {actor.name || `Actor #${actor.id}`}
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">ID: {actor.id}</p>
                            </div>
                        </div>

                        <div className="text-sm text-zinc-600 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-2 flex-grow">
                            {actor.nationality && (
                                <div className="flex justify-between py-1">
                                    <span className="font-medium capitalize text-zinc-700 dark:text-zinc-300">Nacionalidad: </span>
                                    <span className="truncate max-w-[120px]" title={actor.nationality}>{actor.nationality}</span>
                                </div>
                            )}
                            {actor.birthDate && (
                                <div className="flex justify-between py-1">
                                    <span className="font-medium capitalize text-zinc-700 dark:text-zinc-300">Nacimiento: </span>
                                    <span className="truncate max-w-[120px]">{actor.birthDate}</span>
                                </div>
                            )}
                            {actor.biography && (
                                <div className="mt-2 line-clamp-3 text-xs" title={actor.biography}>
                                    {actor.biography}
                                </div>
                            )}
                        </div>

                        <div className="flex justify-between mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 gap-2">
                            <Link
                                href={`/actors/editar/${actor.id}`}
                                className="flex-1 text-center py-2 px-3 rounded-lg text-sm font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                            >
                                Editar
                            </Link>
                            {onDelete && (
                                <button
                                    onClick={() => onDelete(actor.id)}
                                    className="flex-1 py-2 px-3 rounded-lg text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors"
                                >
                                    Eliminar
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
