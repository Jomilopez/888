export type LanguageCode = 'es' | 'nl' | 'it' | 'fr' | 'pl' | 'uk';

export interface Phrase {
    id: string;
    english: string;
    spanish: string;
    dutch: string;
    italian: string;
    french: string;
    polish: string;
    ukrainian: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Pack {
    [key: number]: Phrase[];
}

export interface Topic {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string; // Tailwind class for gradient or background
    tags: string[];
    packs: Pack;
}

export interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: number;
    isThinking?: boolean;
}