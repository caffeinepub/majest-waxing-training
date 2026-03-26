import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface QuizScore {
    moduleId: bigint;
    score: bigint;
    totalQuestions: bigint;
    timestamp: bigint;
    passed: boolean;
}
export interface WaiverRecord {
    principal: Principal;
    name: string;
    timestamp: bigint;
}
export interface QuizAttemptResult {
    message: string;
    success: boolean;
    attemptsRemaining: bigint;
}
export interface UserProfile {
    name: string;
}
export interface AllScoresResult {
    moduleId: bigint;
    score: bigint;
    totalQuestions: bigint;
    timestamp: bigint;
    student: Principal;
    passed: boolean;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllNotes(): Promise<Array<[bigint, string]>>;
    getAllScores(): Promise<Array<AllScoresResult>>;
    getAttemptsToday(moduleId: bigint): Promise<bigint>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCompletedModules(): Promise<Array<bigint>>;
    getModuleNotes(moduleId: bigint): Promise<string>;
    getMyScores(): Promise<Array<QuizScore>>;
    getSignedWaivers(): Promise<Array<WaiverRecord>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    hasSignedWaiver(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isModuleComplete(moduleId: bigint): Promise<boolean>;
    markModuleComplete(moduleId: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveModuleNotes(moduleId: bigint, notes: string): Promise<void>;
    signWaiver(name: string): Promise<void>;
    submitQuizAttempt(moduleId: bigint, score: bigint, totalQuestions: bigint): Promise<QuizAttemptResult>;
    isPaymentApproved(): Promise<boolean>;
    approvePayment(student: Principal): Promise<void>;
    revokePayment(student: Principal): Promise<void>;
    getPendingPayments(): Promise<Array<WaiverRecord>>;
    adminGetAllScores(username: string, password: string): Promise<Array<AllScoresResult>>;
    adminGetSignedWaivers(username: string, password: string): Promise<Array<WaiverRecord>>;
    adminGetPendingPayments(username: string, password: string): Promise<Array<WaiverRecord>>;
    adminApprovePayment(username: string, password: string, student: Principal): Promise<void>;
}
