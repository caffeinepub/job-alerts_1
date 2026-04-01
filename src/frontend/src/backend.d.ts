import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface JobUpdate {
    id: JobId;
    title: string;
    applyLink: string;
    description: string;
    isActive: boolean;
    company: string;
    category: string;
    salaryRange: string;
    location: string;
}
export type JobId = bigint;
export interface Job {
    id: bigint;
    title: string;
    postedAt: bigint;
    applyLink: string;
    description: string;
    isActive: boolean;
    company: string;
    category: string;
    salaryRange: string;
    location: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createJob(jobData: Job): Promise<JobId>;
    deleteJob(jobId: JobId): Promise<void>;
    filterActiveJobsByCategory(category: string): Promise<Array<Job>>;
    getActiveJobs(): Promise<Array<Job>>;
    getActiveJobsByCategorySortedByLink(category: string): Promise<Array<Job>>;
    getActiveJobsBySalaryRange(salaryRange: string): Promise<Array<Job>>;
    getAllActiveJobsSortedByCategoryAndDate(): Promise<Array<Job>>;
    getAllJobs(): Promise<Array<Job>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getJob(id: JobId): Promise<Job>;
    getLatestActiveJobs(limit: bigint): Promise<Array<Job>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchActiveJobsByCategoryAndKeyword(category: string, keyword: string): Promise<Array<Job>>;
    searchActiveJobsByKeyword(keyword: string): Promise<Array<Job>>;
    updateJob(jobUpdate: JobUpdate): Promise<void>;
}
