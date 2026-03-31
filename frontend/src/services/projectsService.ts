import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import {
  fetchMemberProjects,
  fetchProjectsPaginated,
} from "../api/projectsApi";
import type { PaginatedResponse, Project } from "../types/memberTypes";
import { DEFAULT_GC_TIME, DEFAULT_STALE_TIME } from "../utils/constants";

export const useMemberProjects = (id: number) => {
  return useQuery<Project[], Error>({
    queryKey: ["member", id, "projects"],
    queryFn: () => fetchMemberProjects(id),
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
  });
};

export const useProjectsPaginated = (page: number, pageSize: number) => {
  return useQuery<PaginatedResponse<Project>, Error>({
    queryKey: ["projects", page],
    queryFn: () => fetchProjectsPaginated(page, pageSize),
    placeholderData: keepPreviousData,
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
  });
};

export const useInfiniteProjects = (pageSize: number) => {
  return useInfiniteQuery<PaginatedResponse<Project>, Error>({
    queryKey: ["projects", "infinite"],
    queryFn: ({ pageParam }) =>
      fetchProjectsPaginated(Number(pageParam), pageSize),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page >= lastPage.total_pages) {
        return undefined;
      }
      return lastPage.page + 1;
    },
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
    retry: 3,
  });
};
