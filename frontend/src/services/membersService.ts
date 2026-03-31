import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  fetchMembers,
  fetchMemberDetails,
  fetchMemberDebt,
  fetchDepartments,
  createMember,
  updateMember,
} from "../api/membersApi";
import type {
  Member,
  Department,
  CreateMemberPayload,
  UpdateMemberPayload,
} from "../types/memberTypes";
import { DEFAULT_STALE_TIME, DEFAULT_GC_TIME } from "../utils/constants";

export const useMembers = (searchParams?: URLSearchParams) => {
  const filterString = searchParams?.toString() || "";

  return useQuery<Member[], Error>({
    queryKey: ["members", filterString],
    queryFn: () => fetchMembers(searchParams),
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
  });
};

export const useMemberDetails = (id: number) => {
  const queryClient = useQueryClient();

  return useQuery<Member, Error>({
    queryKey: ["member", id, "details"],
    queryFn: () => fetchMemberDetails(id),
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,


    initialData: () => {
      const queries = queryClient.getQueriesData<Member[]>({
        queryKey: ["members"],
      });
      for (const [, members] of queries) {
        if (members) {
          const found = members.find((m) => m.id === id);
          if (found) return found;
        }
      }
      return undefined;
    },
  });
};

export const useMemberDebt = (id: number) => {
  return useQuery<{ debt: string }, Error>({
    queryKey: ["member", id, "debt"],
    queryFn: () => fetchMemberDebt(id),
    staleTime: DEFAULT_STALE_TIME,
    gcTime: DEFAULT_GC_TIME,
  });
};

export const useDepartments = () => {
  return useQuery<Department[], Error>({
    queryKey: ["departments"],
    queryFn: fetchDepartments,
    staleTime: Infinity,
    gcTime: Infinity,
  });
};

export const useCreateMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateMemberPayload) => createMember(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members"] });
    },
  });
};

export const useUpdateMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: UpdateMemberPayload;
    }) => updateMember(id, payload),
    onSuccess: (updatedMember, variables) => {
      /*
      queryClient.setQueryData<Member>(
        ["member", variables.id, "details"],
        updatedMember,
      );
      */
      queryClient.invalidateQueries({ queryKey: ["member", variables.id, "details"] });
        queryClient.invalidateQueries({ queryKey: ["members"] });
    },
  });
};
