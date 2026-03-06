export interface Prize {
    id: string;
    name: string;
    category: string;
    year: number;
    status: 'won' | 'nominated' | string;
    [key: string]: any;
}
