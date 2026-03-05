export interface Actor {
    id: number | string;
    name: string;
    photo?: string;
    nationality?: string;
    birthDate?: string;
    biography?: string;
    [key: string]: any;
}
