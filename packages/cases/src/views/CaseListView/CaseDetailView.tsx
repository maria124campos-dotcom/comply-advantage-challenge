import { Box, Heading } from "theme-ui";
import { useParams } from "react-router-dom";
import { useGetAllCasesQuery, useGetUsersQuery } from "shared/src/api/example";
import type { Case, User } from "shared";

import { STATUS_CONFIG } from "../../utils/StatusConfig";

export const CaseDetailView = () => {
  const { id } = useParams();

  const { data: users = [] } = useGetUsersQuery();
  const {
    data: cases = [],
    isLoading: casesLoading,
    error: casesError,
  } = useGetAllCasesQuery();

  if (casesLoading) return <Box>Loading case...</Box>;

  if (casesError) return <Box>Error loading case.</Box>;

  const c = cases.find((c: Case) => c.identifier === id);

  if (!c) return <Box>Case was not found.</Box>;

  const assignee = users.find((u: User) => u.identifier === c.assignee_id);

  return (
    <Box>
      <Heading mb={3}>{c.name}</Heading>
      <Box>
        <Box mb={2}>
          <strong>Status:</strong>{" "}
          {STATUS_CONFIG[c.status]?.label || "Unknown Case Status"}
        </Box>
        <Box mb={2}>
          <strong>Assignee:</strong> {assignee?.name ?? "No assignee"}
          <Box mb={2}>
            <strong>Assignee Status:</strong>{" "}
            {assignee
              ? assignee.active
                ? "Active"
                : "Inactive"
              : "Unknown Assignee Status"}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
