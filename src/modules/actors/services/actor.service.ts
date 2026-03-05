import { Actor } from "../models/actor.model";

const API_URL = "http://localhost:3000/api/v1/actors";

export const getActors = async (): Promise<Actor[]> => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Error fetching actors: ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching actors:", error);
        throw error;
    }
};

export const createActor = async (actor: Omit<Actor, 'id'>): Promise<Actor> => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(actor),
        });

        if (!response.ok) {
            throw new Error(`Error creating actor: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error creating actor:", error);
        throw error;
    }
};

export const updateActorService = async (id: string | number, actor: Partial<Actor>): Promise<Actor> => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(actor),
        });

        if (!response.ok) {
            throw new Error(`Error updating actor: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`Error updating actor ${id}:`, error);
        throw error;
    }
};

export const deleteActorService = async (id: string | number): Promise<void> => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error(`Error deleting actor: ${response.statusText}`);
        }
    } catch (error) {
        console.error(`Error deleting actor ${id}:`, error);
        throw error;
    }
};
