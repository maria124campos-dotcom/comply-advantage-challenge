import { useQuery } from "@tanstack/react-query";

import fetchTyped from "../../utils/fetchTyped";

import { Case } from "../../mockApi/types";

export const useGetAllCasesQuery = () => {
  return useQuery<Case[]>({
    queryKey: ["cases", "all"],
    queryFn: async () => {
      const allCases: Case[] = [];
      let page = 1;
      while (true) {
        const res = await fetchTyped<{ cases: Case[]; next: string }>(
          `/api/cases?page_number=${page}&page_size=50`,
          {},
        );
        if (!res?.cases?.length) break;
        allCases.push(...res.cases);
        if (!res.next) break;
        page++;
      }
      return allCases;
    },
  });
};
