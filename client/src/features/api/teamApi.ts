// features/api/teamApi.ts
import { appApi } from "features/api/api";

interface TeamMember {
  userId: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  taskCount: number;
}

export const teamApi = appApi.injectEndpoints({
  endpoints: (builder) => ({
    getTaskCounts: builder.query<TeamMember[], string>({
      query: (workspace_id) => `/team/${workspace_id}/task-counts`,  // 👈 fixed
    }),
  }),
  overrideExisting: false,
});

export const { useGetTaskCountsQuery } = teamApi;
