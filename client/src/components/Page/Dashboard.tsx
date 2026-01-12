import React from "react";
import { CheckCircle, Clock, Loader } from "lucide-react";
import ProfileDropdown from "./ProfileDropdown";
import { useGetAllUsersQuery } from "features/api/authApi";
import { useGetWorkSpaceTasksQuery } from "features/api/taskApi";
import { useGetUserWorkSpacesQuery } from "features/api/workspaceApi";
import { useAccountContext } from "@/context/AccountContext";
import Header from "./Header";

const DashboardPage = () => {
  const { data, isLoading, isError } = useGetAllUsersQuery();
  const { data: tasksData = [] } = useGetWorkSpaceTasksQuery({
    workspace_id: "all-workspaces",
    status_type: "all-tasks",
  });
  const { user } = useAccountContext();
  const { data: spacesData, isLoading: spacesLoading } = useGetUserWorkSpacesQuery({
    userId: user.userId,
    user_email: user.email,
  });

  const spacesCount = spacesData?.count || 0;
  const usersCount = data?.count || 0;
  const usersList = data?.users || [];

  const total = tasksData?.total || 0;
  const pending = tasksData?.pending || 0;
  const inProgress = tasksData?.inProgress || 0;
  const completed = tasksData?.completed || 0;

  return (
    <Header>
      <div>
        
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-gray-800">
              Dashboard
            </h1>
          </div>
        </header>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6">
            <h2 className="text-sm font-medium text-gray-500">Users</h2>
            <p className="mt-2 text-2xl md:text-3xl font-bold text-yellow-600">
              {isLoading ? "..." : usersCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6">
            <h2 className="text-sm font-medium text-gray-500">Spaces</h2>
            <p className="mt-2 text-2xl md:text-3xl font-bold text-blue-600">
              {spacesLoading ? "..." : spacesCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6">
            <h2 className="text-sm font-medium text-gray-500">Tasks</h2>
            <p className="mt-2 text-2xl md:text-3xl font-bold text-green-600">
              {isLoading ? "..." : total}
            </p>
          </div>
        </section>

        {/* All Users */}
        <section className="bg-white rounded-2xl shadow mt-6 p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">All Users</h2>
          {isLoading ? (
            <p>Loading...</p>
          ) : isError ? (
            <p className="text-red-500">Error loading users</p>
          ) : (
            <div className="overflow-x-auto"> {/* 📱 horizontal scroll */}
              <table className="w-full text-sm text-left border-collapse min-w-[400px]">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm">
                    <th className="p-3 font-medium">Name</th>
                    <th className="p-3 font-medium">Email</th>
                    <th className="p-3 font-medium">Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {usersList.map((user) => (
                    <tr
                      key={user._id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-3 font-medium text-gray-700">
                        {user.name}
                      </td>
                      <td className="p-3 text-gray-500 break-words">{user.email}</td> {/* 📱 wrap long emails */}
                      <td className="p-3">
                        {user.isAdmin ? (
                          <span className="text-green-600 font-semibold">Yes</span>
                        ) : (
                          <span className="text-gray-500">No</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Task Progress */}
        <section className="bg-white rounded-2xl shadow p-6 mt-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Task Progress</h2>

          {/* Pending */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Pending</span>
              <span className="font-medium text-yellow-600">{pending}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-yellow-500 h-3"
                style={{ width: total ? `${(pending / total) * 100}%` : "0%" }}
              />
            </div>
          </div>

          {/* In Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">In Progress</span>
              <span className="font-medium text-blue-600">{inProgress}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-blue-500 h-3"
                style={{ width: total ? `${(inProgress / total) * 100}%` : "0%" }}
              />
            </div>
          </div>

          {/* Completed */}
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-500">Completed</span>
              <span className="font-medium text-green-600">{completed}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-green-500 h-3"
                style={{ width: total ? `${(completed / total) * 100}%` : "0%" }}
              />
            </div>
          </div>
        </section>
      </div>
    </Header>
  );
};

export default DashboardPage;
