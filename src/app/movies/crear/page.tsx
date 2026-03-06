import React from 'react';
import { MovieCreationForm } from "@/modules/movies/ui/MovieCreationForm";

export const metadata = {
    title: 'Crear Película | My Exam',
    description: 'Formulario de registro de una nueva película, actor y premio.',
};

export default function CreateMoviePage() {
    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Registrar Nueva Película</h1>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    Completa la información de la película, su actor principal asociado y el premio recibido. El sistema se encargará de crear y enlazar los tres registros.
                </p>
            </div>

            <MovieCreationForm />
        </div>
    );
}
