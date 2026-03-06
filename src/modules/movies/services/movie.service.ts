import { Movie } from "../models/movie.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export const getMovies = async (): Promise<Movie[]> => {
    try {
        const response = await fetch(`${API_URL}/movies`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error fetching movies:", error);
        throw error;
    }
};

export const getMovieById = async (id: string): Promise<Movie> => {
    try {
        const response = await fetch(`${API_URL}/movies/${id}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error fetching movie:", error);
        throw error;
    }
};

export const createMovie = async (movieData: Omit<Movie, 'id'>): Promise<Movie> => {
    try {
        const response = await fetch(`${API_URL}/movies`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(movieData),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error creating movie:", error);
        throw error;
    }
};

export const addPrizeToMovie = async (movieId: string, prizeId: string): Promise<any> => {
    try {
        const response = await fetch(`${API_URL}/movies/${movieId}/prizes/${prizeId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error associating prize to movie:", error);
        throw error;
    }
};
