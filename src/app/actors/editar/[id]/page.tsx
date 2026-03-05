"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ActorForm } from "@/modules/actors/ui/ActorForm";
import { useActorContext } from "@/shared/store/ActorContext";
import { Actor } from "@/modules/actors/models/actor.model";

export default function EditarActorPage() {
    const params = useParams();
    const router = useRouter();
    const { actors, loading } = useActorContext();
    const [actorToEdit, setActorToEdit] = useState<Actor | null>(null);

    useEffect(() => {
        if (!loading && params.id) {
            const actorId = Array.isArray(params.id) ? params.id[0] : params.id;
            const found = actors.find(a => String(a.id) === String(actorId));
            if (found) {
                setActorToEdit(found);
            } else {
                // En un caso real, aquí podrías buscar en el backend si no está en el estado
                console.warn("Actor no encontrado");
                router.push("/actors");
            }
        }
    }, [actors, loading, params.id, router]);

    if (loading || !actorToEdit) {
        return (
            <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-zinc-900 dark:border-white"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 md:p-16 font-sans">
            <div className="max-w-3xl mx-auto">
                <header className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
                        Editar Actor
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Actualiza la información de {actorToEdit.name}.
                    </p>
                </header>

                <ActorForm actorToEdit={actorToEdit} />
            </div>
        </div>
    );
}
