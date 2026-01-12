import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SpacePropRender } from "@/types";
import { FaLongArrowAltRight, FaTrash } from "react-icons/fa";
import { formatTitle } from "utils/formatTitle";
import { formatUrlString } from "utils/formatUrlString";
import { useGetAllUsersQuery } from "features/api/authApi";
import { useAccountContext } from "context/AccountContext";
import {
  useAddWorkSpaceMemberMutation,
  useDeleteWorkSpaceMutation,
} from "features/api/workspaceApi";

export default function Space(props: SpacePropRender) {
  const navigate = useNavigate();
  const [assignee, setAssignee] = useState<string>("");

  const { data } = useGetAllUsersQuery();
  const usersList = data?.users || [];
  const { user } = useAccountContext();

  const [addWorkSpaceMember] = useAddWorkSpaceMemberMutation();
  const [deleteSpace] = useDeleteWorkSpaceMutation();

  function handleClick() {
    sessionStorage.setItem(
      formatUrlString(props.name),
      JSON.stringify(props._id)
    );
    navigate(`/spaces/${formatUrlString(props.name)}`);
  }

  async function handleAssignChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const selectedUserId = e.target.value;
    setAssignee(selectedUserId);

    try {
      const selectedUser = usersList.find((u: any) => u._id === selectedUserId);

      const res = await addWorkSpaceMember({
        admin_id: user.userId,
        workspace_id: props._id,
        email: selectedUser?.email,
      }).unwrap();

      console.log("✅ Assigned:", res);
    } catch (err: any) {
      console.error("❌ Assign failed:", err);
    }
  }

  async function handleDelete(e: React.MouseEvent) {
    e.stopPropagation();
    if (!window.confirm(`Are you sure you want to delete "${props.name}"?`)) {
      return;
    }

    try {
      const res = await deleteSpace({
        workspace_id: props._id,
        admin_id: user.userId,
      }).unwrap();

      console.log("🗑️ Deleted:", res);
    } catch (err: any) {
      console.error("❌ Delete failed:", err);
    }
  }

  return (
    <div
      onClick={handleClick}
      className="flex flex-col p-5 border rounded-2xl bg-white shadow-md hover:shadow-lg cursor-pointer transition-all duration-200 relative"
    >
      <div className="flex items-center justify-center h-14 w-14 rounded-full text-white bg-custom-blue font-bold text-xl mb-3">
        {formatTitle(props.name)}
      </div>
      <h1 className="font-semibold text-lg text-custom-blue">{props.name}</h1>
      <p className="text-sm text-gray-600 mt-1">
        {props.members.length} {props.members.length < 2 ? "Member" : "Members"}
      </p>

      {/* 👇 Only show if user is this workspace's admin */}
      {props.admin === user?.userId && (
        <>
          <select
            value={assignee}
            onChange={handleAssignChange}
            onClick={(e) => e.stopPropagation()}
            className="mt-3 border rounded-lg p-2 text-sm"
          >
            <option value="">Assign to...</option>
            {usersList.map((u: any) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleDelete}
            className="absolute top-3 right-3 flex items-center justify-center bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all"
          >
            <FaTrash size={14} />
          </button>
        </>
      )}

      {/* <FaLongArrowAltRight
        color="#6368D9"
        className="absolute right-4 bottom-20"
        size={22}
      /> */}
    </div>
  );
}
