import { Actor } from "@/modules/actors/models/actor.model";

export interface Movie {
    id: string;
    title: string;
    poster: string;
    duration: number;
    country: string;
    releaseDate: string | Date;
    popularity: number;
    genre: any;
    director: any;
    actors?: Actor[]; // Assuming movies can have actors listed
    [key: string]: any;
}
