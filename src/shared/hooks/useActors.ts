import { useState, useEffect } from 'react';
import { Actor } from '@/modules/actors/models/actor.model';
import { getActors, createActor, updateActorService, deleteActorService } from '@/modules/actors/services/actor.service';

export const useActors = () => {
    const [actors, setActors] = useState<Actor[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchActors = async () => {
            try {
                setLoading(true);
                const data = await getActors();

                if (Array.isArray(data)) {
                    setActors(data);
                } else if (data && typeof data === 'object') {
                    const possibleArray = Object.values(data).find(val => Array.isArray(val));
                    if (possibleArray) {
                        setActors(possibleArray as Actor[]);
                    }
                }
                setError(null);
            } catch (err: any) {
                setError(err.message || 'Failed to fetch actors');
            } finally {
                setLoading(false);
            }
        };

        fetchActors();
    }, []);

    const addActor = async (actorData: Omit<Actor, 'id'>) => {
        try {
            setError(null);
            const { id, ...payload } = actorData as any;

            if (payload.photo === "") delete payload.photo;
            if (payload.nationality === "") delete payload.nationality;
            if (payload.biography === "") delete payload.biography;

            if (payload.birthDate === "") {
                delete payload.birthDate;
            } else if (payload.birthDate) {
                payload.birthDate = new Date(`${payload.birthDate}T00:00:00Z`).toISOString();
            }

            const newActor = await createActor(payload);
            setActors(prev => [...prev, newActor]);
        } catch (err: any) {
            setError(err.message || 'Error al crear el actor');
            throw err; // Re-throw to handle it in the UI if needed
        }
    };

    const updateActor = async (updatedActor: Actor) => {
        try {
            setError(null);
            const payload = { ...updatedActor } as any;

            if (payload.photo === "") delete payload.photo;
            if (payload.nationality === "") delete payload.nationality;
            if (payload.biography === "") delete payload.biography;

            if (payload.birthDate === "") {
                delete payload.birthDate;
            } else if (payload.birthDate && !payload.birthDate.includes('T')) {
                payload.birthDate = new Date(`${payload.birthDate}T00:00:00Z`).toISOString();
            }

            const savedActor = await updateActorService(payload.id, payload);
            setActors(prev => prev.map(actor => actor.id === savedActor.id ? savedActor : actor));
        } catch (err: any) {
            setError(err.message || 'Error al actualizar el actor');
            throw err;
        }
    };

    const deleteActor = async (id: string | number) => {
        try {
            setError(null);
            await deleteActorService(id);
            setActors(prev => prev.filter(actor => actor.id !== id));
        } catch (err: any) {
            setError(err.message || 'Error al eliminar el actor');
            throw err;
        }
    };

    return {
        actors,
        loading,
        error,
        addActor,
        updateActor,
        deleteActor
    };
};
