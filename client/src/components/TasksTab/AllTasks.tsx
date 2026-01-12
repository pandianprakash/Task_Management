import React, { useEffect, useState } from "react";
import { useLazyGetWorkSpaceTasksQuery } from "features/api/taskApi";
import Task from "components/TasksTab/Task";
import { useWorkSpaceContext } from "components/WorkSpace/WorkSpace";
import Loader from "components/Loader/Loader";

export type STATUS = "all-tasks" | "completed" | "pending";

export default function AllTasks({
  status_type,
}: {
  status_type: STATUS | string;
}) {
  const { spaceId } = useWorkSpaceContext();
  const [tasks, setTasks] = useState<any[]>([]);
  const [fetchTasks, { isLoading }] = useLazyGetWorkSpaceTasksQuery();

  useEffect(() => {
    async function fetchData() {
      try {
        const tasksPayload = await fetchTasks({
          workspace_id: spaceId,
          status_type,
        }).unwrap();

        // ✅ store only the array of tasks
        setTasks(tasksPayload.tasks || []);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
        setTasks([]); // fallback empty
      }
    }

    if (spaceId) {
      fetchData();
    }
  }, [status_type, spaceId, fetchTasks]);

  return (
    <div className="py-2 overflow-y-auto">
      {isLoading && <Loader />}
      {!isLoading && tasks.length === 0 && (
        <p className="text-gray-500 text-sm">No tasks found</p>
      )}
      {!isLoading &&
        tasks.length > 0 &&
        tasks.map((task: any) => (
          <Task key={task._id} {...task} />
        ))}
    </div>
  );
}
