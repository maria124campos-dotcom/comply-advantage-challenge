import { useQuery } from "@tanstack/react-query";

import fetchTyped from "../../utils/fetchTyped";

import { User } from "../../mockApi/types";

export const useGetUsersQuery = () => {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetchTyped<User[]>("/api/users", {});
      return res ?? [];
    },
  });
};
