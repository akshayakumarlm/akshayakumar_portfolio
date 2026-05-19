export type Projects = {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    year: number;
    category: 'React'|'Angular'|'FullStack';
    tags: string[];
    isHighlighted: boolean;
    liveUrl: string;
    githubUrl?: string;
}