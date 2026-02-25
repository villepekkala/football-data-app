export interface Team {
    id: number;
    name: string;
    shortName: string;
    crest: string;
}

export interface TableEntry {
    position: number;
    team: Team;
    playedGames: number;
    won: number;
    draw: number;
    lost: number;
    points: number;
    goalsFor: number;
    goalsAgainst: number;
    goalDifference: number;
    form: string;
}