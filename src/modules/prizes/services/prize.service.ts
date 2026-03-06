import { Prize } from "../models/prize.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export const createPrize = async (prizeData: Omit<Prize, 'id'>): Promise<Prize> => {
    try {
        const response = await fetch(`${API_URL}/prizes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(prizeData),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error creating prize:", error);
        throw error;
    }
};
