import apiRequest from "./apirequest";
import type {
  Member,
  Department,
  CreateMemberPayload,
  UpdateMemberPayload,
} from "../types/memberTypes";

export const fetchMembers = async (
  searchParams?: URLSearchParams,
): Promise<Member[]> => {
  const filterString = searchParams?.toString();
  const url = filterString ? `/api/members/?${filterString}` : "/api/members/";
  const { data } = await apiRequest.get<Member[]>(url);
  alert("fetched all Members");
  return data;
};

export const fetchMemberDetails = async (id: number): Promise<Member> => {
  const { data } = await apiRequest.get<Member>(`/api/members/${id}/`);
  return data;
};

export const fetchMemberDebt = async (
  id: number,
): Promise<{ debt: string }> => {
  const { data } = await apiRequest.get<{ debt: string }>(
    `/api/members/${id}/debt/`,
  );
  return data;
};

export const fetchDepartments = async (): Promise<Department[]> => {
  const { data } = await apiRequest.get<Department[]>("/api/departments/");
  return data;
};

export const createMember = async (
  payload: CreateMemberPayload,
): Promise<Member> => {
  const { data } = await apiRequest.post<Member>(
    "/api/members/create/",
    payload,
  );
  return data;
};

export const updateMember = async (
  id: number,
  payload: UpdateMemberPayload,
): Promise<Member> => {
  const { data } = await apiRequest.patch<Member>(
    `/api/members/${id}/update/`,
    payload,
  );
  return data;
};
