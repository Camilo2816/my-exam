"use client";

import React, { createContext, useContext, ReactNode } from 'react';
import { Actor } from '@/modules/actors/models/actor.model';
import { useActors } from '@/shared/hooks/useActors';

interface ActorContextType {
    actors: Actor[];
    setActors: React.Dispatch<React.SetStateAction<Actor[]>>;
    loading: boolean;
    error: string | null;
    addActor: (actor: Omit<Actor, 'id'>) => void;
    updateActor: (actor: Actor) => void;
    deleteActor: (id: string | number) => void;
}

const ActorContext = createContext<ActorContextType | undefined>(undefined);

export const ActorProvider = ({ children }: { children: ReactNode }) => {
    const { actors, loading, error, addActor, updateActor, deleteActor } = useActors();


    const setActors: React.Dispatch<React.SetStateAction<Actor[]>> = () => {
        console.warn('Directly using setActors is discouraged. Use addActor, updateActor, or deleteActor instead.');
    };

    return (
        <ActorContext.Provider value={{ actors, setActors, loading, error, addActor, updateActor, deleteActor }}>
            {children}
        </ActorContext.Provider>
    );
};

export const useActorContext = () => {
    const context = useContext(ActorContext);
    if (context === undefined) {
        throw new Error('useActorContext must be used within an ActorProvider');
    }
    return context;
};
