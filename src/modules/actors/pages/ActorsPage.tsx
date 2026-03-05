"use client";

import React from 'react';
import Link from 'next/link';
import { ActorList } from '../ui/ActorList';
import { useActorContext } from '@/shared/store/ActorContext';

export const ActorsPage = () => {
    const { actors, loading, error, deleteActor } = useActorContext();

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 md:p-16 font-sans">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10 text-center md:text-left flex flex-col md:flex-row md:justify-between md:items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
                            Actors Directory
                        </h1>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
                            Browse our comprehensive list of actors fetched directly from the API.
                        </p>
                    </div>
                    <Link
                        href="/crear"
                        className="mt-6 md:mt-0 px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-medium rounded-xl hover:opacity-90 inline-block transition-opacity"
                    >
                        + Añadir Actor
                    </Link>
                </header>

                {loading ? (
                    <div className="flex flex-col justify-center items-center py-32 space-y-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-zinc-900 dark:border-white"></div>
                        <p className="text-zinc-500 dark:text-zinc-400 font-medium animate-pulse">Loading actors...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 text-red-600 dark:bg-red-900/10 dark:text-red-400 p-6 rounded-xl border border-red-200 dark:border-red-900/30 flex flex-col items-center justify-center text-center py-16">
                        <svg className="w-12 h-12 mb-4 text-red-500 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <h3 className="text-xl font-bold mb-2">Failed to load data</h3>
                        <p>{error}</p>
                    </div>
                ) : (
                    <ActorList actors={actors} onDelete={deleteActor} />
                )}
            </div>
        </div>
    );
};
