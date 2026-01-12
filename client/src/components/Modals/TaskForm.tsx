import { useRef, useState } from "react";
import { STATE } from "@/constants";
import { MemberProp } from "@/types";
import Loader from "components/Loader/Loader";
import { Modal } from "flowbite-react";
import { useGetWorkSpaceMembersQuery } from "features/api/workspaceApi";
import { useAccountContext } from "context/AccountContext";
import { useNewTaskMutation } from "features/api/taskApi";
import { useWorkSpaceContext } from "components/WorkSpace/WorkSpace";

export default function TaskForm({
  show,
  setShowTaskModal,
}: {
  show: boolean | undefined;
  setShowTaskModal: React.Dispatch<React.SetStateAction<undefined | boolean>>;
}) {
  const { spaceId } = useWorkSpaceContext();
  const { user } = useAccountContext();

  // form refs
  const titleRef = useRef<HTMLInputElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);
  const dateRef = useRef<HTMLInputElement | null>(null);
  const assigneeRef = useRef<HTMLSelectElement | null>(null);
  const priorityRef = useRef<HTMLSelectElement | null>(null);
  const tagsRef = useRef<HTMLInputElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const { data: spaceMembers = [] } = useGetWorkSpaceMembersQuery(spaceId);
  const [createNewTask, { isLoading }] = useNewTaskMutation();

  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    try {
      const formData = new FormData();
      formData.append("title", titleRef.current?.value || "");
      formData.append("description", descriptionRef.current?.value || "");
      formData.append("status", STATE.PENDING);
      formData.append("completion_date", dateRef.current?.value || "");
      formData.append("assignee", assigneeRef.current?.value || "");
     formData.append("workspace_id", String(spaceId));
      formData.append("priority", priorityRef.current?.value || "medium");

      const tags = tagsRef.current?.value
        ? tagsRef.current?.value.split(",").map((t) => t.trim())
        : [];
      formData.append("tags", JSON.stringify(tags));

      // Attach files if selected
      if (fileRef.current?.files) {
        Array.from(fileRef.current.files).forEach((file) => {
          formData.append("attachments", file);
        });
      }

      const payload = await createNewTask(formData).unwrap();
      console.log("✅ Task created:", payload);

      // Reset form
      if (titleRef.current) titleRef.current.value = "";
      if (descriptionRef.current) descriptionRef.current.value = "";
      if (dateRef.current) dateRef.current.value = "";
      if (assigneeRef.current) assigneeRef.current.value = "";
      if (priorityRef.current) priorityRef.current.value = "medium";
      if (tagsRef.current) tagsRef.current.value = "";
      if (fileRef.current) fileRef.current.value = "";

      setShowTaskModal(undefined);
    } catch (err: any) {
      console.error("❌ Task creation failed:", err);
      setError("Failed to create task. Try again!");
    }
  }

  return (
    <Modal
      show={show}
      onClose={() => {
        setShowTaskModal(undefined);
      }}
    >
      <Modal.Header>
        <span className="text-custom-blue">New Task</span>
      </Modal.Header>
      <Modal.Body>
        <form className="mt-2 flex flex-col" onSubmit={handleSubmit}>
          {/* Assignee */}
          <label className="text-custom-blue" htmlFor="members">
            Select assignee:
          </label>
          <select
            ref={assigneeRef}
            className="cursor-pointer form__input"
            name="members"
            id="members"
            required
          >
            <option className="font-semibold" value="">
              Select
            </option>
            {spaceMembers.map((member: MemberProp, idx: number) => {
              if (member._id !== user.userId)
                return (
                  <option key={idx} className="font-semibold" value={member._id}>
                    {member.name}
                  </option>
                );
            })}
          </select>

          {/* Title */}
          <input
            name="title"
            ref={titleRef}
            className="form__input mt-2"
            placeholder="Task title"
            type="text"
            required
          />

          {/* Description */}
          <textarea
            name="description"
            ref={descriptionRef}
            className="form__input mt-2"
            placeholder="Task description..."
            cols={30}
            rows={5}
            required
          ></textarea>

          {/* Completion Date */}
          <label className="text-custom-blue mt-2">Completion Date:</label>
          <input
            name="completionDate"
            ref={dateRef}
            className="form__input"
            type="date"
            required
          />

          {/* Priority */}
          <label className="text-custom-blue mt-2">Priority:</label>
          <select ref={priorityRef} className="form__input" defaultValue="medium">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          {/* Tags */}
          <label className="text-custom-blue mt-2">Tags:</label>
          <input
            name="tags"
            ref={tagsRef}
            className="form__input"
            type="text"
            placeholder="e.g. frontend, bug, urgent"
          />

          {/* Attachments */}
          <label className="text-custom-blue mt-2">Attachments:</label>
          <input
            ref={fileRef}
            className="form__input"
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.pdf,.docx,.xlsx,.txt"
          />

          {/* Error message */}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          {/* Submit */}
          <button type="submit" className="btn mt-4" disabled={isLoading}>
            {isLoading ? <Loader /> : "Assign task!"}
          </button>
        </form>
      </Modal.Body>
    </Modal>
  );
}
