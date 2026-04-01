import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Job, JobUpdate } from "../backend.d";
import { useActor } from "./useActor";

export function useGetActiveJobs() {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["activeJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveJobs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchActiveJobsByKeyword(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["activeJobs", "keyword", keyword],
    queryFn: async () => {
      if (!actor) return [];
      if (!keyword) return actor.getActiveJobs();
      return actor.searchActiveJobsByKeyword(keyword);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFilterActiveJobsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["activeJobs", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (!category || category === "all") return actor.getActiveJobs();
      return actor.filterActiveJobsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchActiveJobsByCategoryAndKeyword(
  category: string,
  keyword: string,
) {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["activeJobs", "categoryAndKeyword", category, keyword],
    queryFn: async () => {
      if (!actor) return [];
      if ((!category || category === "all") && !keyword)
        return actor.getActiveJobs();
      if (!keyword) return actor.filterActiveJobsByCategory(category);
      if (!category || category === "all")
        return actor.searchActiveJobsByKeyword(keyword);
      return actor.searchActiveJobsByCategoryAndKeyword(category, keyword);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllJobs() {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["allJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllJobs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobData: Job) => {
      if (!actor) throw new Error("Not connected");
      return actor.createJob(jobData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    },
  });
}

export function useUpdateJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobUpdate: JobUpdate) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateJob(jobUpdate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    },
  });
}

export function useDeleteJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    },
  });
}
