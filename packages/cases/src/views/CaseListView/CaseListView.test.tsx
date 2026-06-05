import { render, screen, fireEvent } from "@testing-library/react";
import { CaseListView } from "./CaseListView";
import { useGetCasesQuery, useGetUsersQuery } from "shared/src/api/example";

import { MemoryRouter } from "react-router-dom";

vi.mock("shared/src/api/example", () => ({
  useGetCasesQuery: vi.fn(),
  useGetUsersQuery: vi.fn(),
}));

describe("CaseListView", () => {
  it("renders a Cases heading", () => {
    (useGetCasesQuery as vi.Mock).mockReturnValue({
      data: { cases: [], hasNext: false, hasPrev: false },
      isLoading: false,
      error: null,
    });
    (useGetUsersQuery as vi.Mock).mockReturnValue({
      data: [],
      isLoading: false,
      error: null,
    });

    render(<CaseListView />);

    screen.getByRole("heading", { level: 2, name: "Cases" });
  });

  it("renders a Cases loading message", () => {
    (useGetCasesQuery as vi.Mock).mockReturnValue({
      data: { cases: [], hasNext: false, hasPrev: false },
      isLoading: true,
      error: null,
    });

    render(<CaseListView />);

    expect(screen.getByText("Loading..."));
  });

  it("renders a Cases error message", () => {
    (useGetCasesQuery as vi.Mock).mockReturnValue({
      data: { cases: [], hasNext: false, hasPrev: false },
      isLoading: false,
      error: new Error("Failed to fetch cases"),
    });

    render(<CaseListView />);

    expect(screen.getByText("Error loading cases."));
  });

  it("renders a table with cases", () => {
    (useGetCasesQuery as vi.Mock).mockReturnValue({
      data: {
        cases: [
          {
            identifier: "1",
            name: "Case 1",
            status: "CASE_ON_HOLD",
            assignee_id: "user1",
          },
        ],
        hasNext: false,
        hasPrev: false,
      },
      isLoading: false,
      error: null,
    });
    (useGetUsersQuery as vi.Mock).mockReturnValue({
      data: [{ identifier: "user1", name: "User 1", active: true }],
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <CaseListView />
      </MemoryRouter>,
    );

    screen.getByText("Case 1");
    screen.getByText("On Hold");
    screen.getByText("User 1");
  });

  it("clicks on a the name of a case to navigate to the details page", () => {
    (useGetCasesQuery as vi.Mock).mockReturnValue({
      data: {
        cases: [
          {
            identifier: "123-245",
            name: "Case 1",
            status: "CASE_RESOLVED_RISK_DETECTED",
            assignee_id: "user1",
          },
        ],
        hasNext: false,
        hasPrev: false,
      },
      isLoading: false,
      error: null,
    });
    (useGetUsersQuery as vi.Mock).mockReturnValue({
      data: [{ identifier: "user1", name: "User 1", active: true }],
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <CaseListView />
      </MemoryRouter>,
    );

    const link = screen.getByText("Case 1").closest("a");
    expect(link?.getAttribute("href")).toBe("/cases/123-245");
  });

  it("filters cases by assignee when checkbox is selected", async () => {
    (useGetCasesQuery as vi.Mock).mockReturnValue({
      data: {
        cases: [
          {
            identifier: "1",
            name: "Case 1",
            status: "CASE_IN_PROGRESS",
            assignee_id: "user1",
          },
          {
            identifier: "2",
            name: "Case 2",
            status: "CASE_ON_HOLD",
            assignee_id: "user2",
          },
        ],
        hasNext: false,
        hasPrev: false,
      },
      isLoading: false,
      error: null,
    });
    (useGetUsersQuery as vi.Mock).mockReturnValue({
      data: [
        { identifier: "user1", name: "User 1", active: true },
        { identifier: "user2", name: "User 2", active: true },
      ],
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <CaseListView />
      </MemoryRouter>,
    );

    screen.getByText("Case 1");
    screen.getByText("Case 2");

    fireEvent.click(screen.getByText("All Assignees ▾"));
    fireEvent.click(screen.getByLabelText("User 1"));

    expect(screen.queryByText("Case 1")).not.toBeNull();
    expect(screen.queryByText("Case 2")).toBeNull();
  });
});
