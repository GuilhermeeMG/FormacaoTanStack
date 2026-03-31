import apiRequest from "./apirequest";
import type { PaginatedResponse, Project } from "../types/memberTypes";

export const fetchMemberProjects = async (id: number): Promise<Project[]> => {
  const { data } = await apiRequest.get<Project[]>(
    `/api/members/${id}/projects/`,
  );
  return data;
};

export const fetchProjectsPaginated = async (
  page: number,
  pageSize: number,
): Promise<PaginatedResponse<Project>> => {
  const url = `/api/projects/?page=${page}&page_size=${pageSize}`;
  const { data } = await apiRequest.get<PaginatedResponse<Project>>(url);
  return data;
};
