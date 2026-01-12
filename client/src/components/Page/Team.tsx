import React, { useState } from "react";
import { FaUserShield, FaTasks, FaEnvelope } from "react-icons/fa";
import Header from "./Header";
import { useGetWorkSpaceTasksQuery } from "features/api/taskApi";

 function Team() {
  const { data: tasksData = [], isLoading } = useGetWorkSpaceTasksQuery({
    workspace_id: "all-workspaces",
    status_type: "all-tasks",
  });

  const [search, setSearch] = useState("");

  // Normalize tasks
  const taskList = Array.isArray(tasksData) ? tasksData : tasksData?.tasks || [];

  // Filter tasks by assignee name/email
  const filteredTasks = taskList.filter(
    (t) =>
      t.assignee?.name?.toLowerCase().includes(search.toLowerCase()) ||
      t.assignee?.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Header>
      <div>
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight text-center sm:text-left">
            Team
          </h1>
        </div>

        {/* Content */}
        {isLoading ? (
          <p className="text-center text-gray-500">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <p className="text-gray-500 mt-6 text-center">No tasks found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredTasks.map((task) => (
              <div
                key={task._id}
                className="bg-white/80 backdrop-blur-lg border border-gray-200
                           rounded-2xl shadow-md hover:shadow-xl transition-all
                           transform hover:-translate-y-1 p-4 sm:p-6"
              >
                {/* Assignee Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={
                      task.assignee?.avatar ||
                      `https://ui-avatars.com/api/?name=${
                        task.assignee?.name || "U"
                      }&background=6D28D9&color=fff`
                    }
                    alt={task.assignee?.name}
                    className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border-2 border-indigo-500 shadow"
                  />
                  <div>
                    <h2 className="font-bold text-base sm:text-lg text-gray-900">
                      {task.assignee?.name || "Unassigned"}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-500 flex items-center gap-2 break-all">
                      <FaEnvelope className="text-indigo-400 shrink-0" />{" "}
                      {task.assignee?.email || "-"}
                    </p>
                  </div>
                </div>

                {/* Role + Task Info */}
                <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs sm:text-sm gap-2 sm:gap-0">
                  <span
                    className={`flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full font-semibold ${
                      task.assignee?.isAdmin
                        ? "bg-red-100 text-red-600"
                        : "bg-purple-100 text-purple-600"
                    }`}
                  >
                    <FaUserShield className="shrink-0" />{" "}
                    {task.assignee?.isAdmin ? "Admin" : "Member"}
                  </span>
                  <span className="flex items-center gap-1 text-gray-600">
                    <FaTasks className="text-indigo-500 shrink-0" /> Due:{" "}
                    {task.completion_date
                      ? new Date(task.completion_date).toLocaleDateString()
                      : "-"}
                  </span>
                </div>

                {/* Task Status */}
                <div className="mt-3 sm:mt-4">
                  <span
                    className={`inline-block px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-full capitalize
                      ${
                        task.status?.toLowerCase() === "completed"
                          ? "bg-green-100 text-green-600"
                          : task.status?.toLowerCase() === "in progress"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                  >
                    {task.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Header>
  );
}

export default Team;