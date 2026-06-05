import { Box, Heading } from "theme-ui";
import { useState, useRef, useEffect } from "react";
import { useGetCasesQuery, useGetUsersQuery } from "shared/src/api/example";
import type { Case, User } from "shared";

import { Link } from "react-router-dom";

import { STATUS_CONFIG } from "../../utils/StatusConfig";

export const CaseListView = () => {
  const [page, setPage] = useState(1);
  const {
    data,
    isLoading: casesLoading,
    error: casesError,
  } = useGetCasesQuery(page);
  const cases = data?.cases ?? [];
  const hasNext = data?.hasNext ?? false;
  const hasPrev = data?.hasPrev ?? false;
  const {
    data: users = [],
    isLoading: usersLoading,
    error: usersError,
  } = useGetUsersQuery();

  console.log("cases", cases);
  console.log("users", users);

  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (casesLoading || usersLoading) return <Box>Loading...</Box>;

  if (casesError) return <Box>Error loading cases.</Box>;
  if (usersError) return <Box>Error loading users.</Box>;

  const filteredCases =
    selectedAssignees.length > 0
      ? cases.filter((c: Case) => selectedAssignees.includes(c.assignee_id))
      : cases;

  const casesByAssignee = filteredCases.reduce(
    (acc, c: Case) => {
      const user = users.find((u: User) => u.identifier === c.assignee_id);
      const assigneeName = user?.name ?? "Unknown";
      const active = user?.active ?? false;
      if (!acc[c.assignee_id]) {
        acc[c.assignee_id] = { assigneeName, active, cases: [] };
      }
      acc[c.assignee_id].cases.push(c);
      return acc;
    },
    {} as Record<
      string,
      { assigneeName: string; active: boolean; cases: Case[] }
    >,
  );

  return (
    <Box>
      <Heading mb={3} sx={{ fontWeight: "bold" }}>
        Cases
      </Heading>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
        <Box ref={dropdownRef} sx={{ position: "relative" }}>
          {selectedAssignees.length > 0 && (
            <button
              onClick={() => setSelectedAssignees([])}
              style={{ marginRight: "20px" }}
            >
              Clear
            </button>
          )}
          <button onClick={() => setOpen((o) => !o)}>
            {selectedAssignees.length === 0
              ? "All Assignees"
              : `${selectedAssignees.length} users selected`}{" "}
            ▾
          </button>
          {open && (
            <Box
              sx={{
                position: "absolute",
                right: 0,
                background: "white",
                border: "1px solid #D1D5DB",
                borderRadius: "6px",
                p: 2,
                zIndex: 10,
                minWidth: "160px",
              }}
            >
              {users.map((u: User) => (
                <label
                  key={u.identifier}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "4px 0",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedAssignees.includes(u.identifier)}
                    onChange={(e) =>
                      setSelectedAssignees((prev) =>
                        e.target.checked
                          ? [...prev, u.identifier]
                          : prev.filter((id) => id !== u.identifier),
                      )
                    }
                  />
                  {u.name}
                </label>
              ))}
            </Box>
          )}
        </Box>
      </Box>
      <Box
        as="table"
        sx={{
          width: "100%",
          borderCollapse: "collapse",
          th: {
            p: 2,
            textAlign: "left",
            borderBottom: "1px solid",
            borderRight: "1px solid",
            borderColor: "muted",
            backgroundColor: "gray.1",
          },
          td: {
            p: 2,
            borderBottom: "1px solid",
            borderRight: "1px solid",
            borderColor: "muted",
          },
          "th:last-of-type, td:last-of-type": { borderRight: "none" },
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#E5E7EB" }}>
            <th>Name</th>
            <th>Status</th>
            <th>Assignee</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(casesByAssignee).map(
            ({ assigneeName, active, cases }) =>
              cases.length === 0
                ? null
                : cases.map((c) => (
                    <tr key={c.identifier}>
                      <td>
                        <Link
                          to={`/cases/${c.identifier}`}
                          sx={{
                            textDecoration: "none",
                            "&:hover": { textDecoration: "underline" },
                          }}
                        >
                          {c.name}
                        </Link>
                      </td>
                      <td role="status">
                        {(() => {
                          const config = STATUS_CONFIG[c.status] ?? {
                            label: "Unknown Case Status",
                            color: "#374151",
                            background: "#F3F4F6",
                          };
                          return (
                            <span
                              style={{
                                background: config.background,
                                color: config.color,
                                borderRadius: "99px",
                                padding: "2px 10px",
                                fontSize: "12px",
                                fontWeight: 500,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {config.label}
                            </span>
                          );
                        })()}
                      </td>
                      <td role="assignee">
                        {assigneeName}
                        <span
                          style={{
                            marginLeft: "8px",
                            borderRadius: "99px",
                            padding: "2px 10px",
                            fontSize: "12px",
                            fontWeight: 500,
                            background: active ? "#D1FAE5" : "#F3F4F6",
                            color: active ? "#065F46" : "#6B7280",
                          }}
                        >
                          {active ? "Active" : "Inactive"}
                        </span>
                      </td>
                    </tr>
                  )),
          )}
        </tbody>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 3,
          mt: 3,
        }}
      >
        <button onClick={() => setPage((p) => p - 1)} disabled={!hasPrev}>
          ← Previous
        </button>
        <span>Page {page}</span>
        <button onClick={() => setPage((p) => p + 1)} disabled={!hasNext}>
          Next →
        </button>
      </Box>
    </Box>
  );
};
