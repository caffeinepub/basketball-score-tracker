import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Game {
    startTime?: Time;
    homeTeam: string;
    events: Array<ScoringEvent>;
    homeScore: bigint;
    awayTeam: string;
    awayScore: bigint;
}
export type Time = bigint;
export interface ScoringEvent {
    team: string;
    timestamp: Time;
    points: bigint;
}
export interface backendInterface {
    createGame(homeTeam: string, awayTeam: string): Promise<void>;
    getCurrentGame(): Promise<Game | null>;
    getGameHistory(): Promise<Array<Game>>;
    logScore(team: string, points: bigint): Promise<void>;
    resetGame(): Promise<void>;
    saveGame(): Promise<void>;
    startTimer(): Promise<void>;
    stopTimer(): Promise<void>;
    undoLastScore(): Promise<void>;
    updateTeamNames(homeTeam: string, awayTeam: string): Promise<void>;
}
