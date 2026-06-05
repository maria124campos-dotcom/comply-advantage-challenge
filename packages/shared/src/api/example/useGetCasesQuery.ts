import { useQuery } from "@tanstack/react-query";

import fetchTyped from "../../utils/fetchTyped";

import { Case } from "../../mockApi/types";

export const useGetCasesQuery = (page: number = 1) => {
  return useQuery<{ cases: Case[]; hasNext: boolean; hasPrev: boolean }>({
    queryKey: ["cases", page],
    queryFn: async () => {
      const res = await fetchTyped<{
        cases: Case[];
        next: string;
        prev: string;
      }>(`/api/cases?page_number=${page}&page_size=20`, {});
      return {
        cases: res?.cases ?? [],
        hasNext: !!res?.next,
        hasPrev: !!res?.prev,
      };
    },
  });
};
