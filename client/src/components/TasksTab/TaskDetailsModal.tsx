import { Modal } from "flowbite-react";
import { TaskProp, FileType } from "@/types";
import {
  FaTag,
  FaPaperclip,
  FaUser,
  FaCalendarAlt,
  FaFlag,
  FaFilePdf,
} from "react-icons/fa";

export default function TaskDetailsModal({
  show,
  setShow,
  task,
}: {
  show: boolean | undefined;
  setShow: React.Dispatch<React.SetStateAction<boolean | undefined>>;
  task: TaskProp | null;
}) {
  if (!task) return null;

  return (
    <Modal show={show} onClose={() => setShow(undefined)} size="lg">
      <Modal.Header>
        <span className="text-custom-blue font-bold text-xl">
          {task.title}
        </span>
      </Modal.Header>

      <Modal.Body>
        {/* Description */}
        <div className="mb-4">
          <p className="text-gray-700">{task.description}</p>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-custom-blue" />
            <span>
              <span className="font-semibold">Due:</span>{" "}
              {task.completion_date}
            </span>
          </div>

          {task.assignee && (
            <div className="flex items-center gap-2">
              <FaUser className="text-custom-blue" />
              <span>
                <span className="font-semibold">Assigned to:</span>{" "}
                {task.assignee.name}
              </span>
            </div>
          )}

          {task.priority && (
            <div className="flex items-center gap-2">
              <FaFlag className="text-custom-blue" />
              <span className="font-semibold">Priority:</span>
              <span
                className={`px-2 py-1 rounded text-xs ${
                  task.priority === "high"
                    ? "bg-red-100 text-red-700"
                    : task.priority === "medium"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {task.priority}
              </span>
            </div>
          )}

          {task.tags?.length > 0 && (
            <div className="flex items-center gap-2">
              <FaTag className="text-custom-blue" />
              <div>
                {task.tags.map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="inline-block bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs mr-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Attachments */}
        {Array.isArray(task.attachments) && task.attachments.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <FaPaperclip className="text-custom-blue" />
              <span className="font-semibold">Attachments:</span>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {task.attachments.map((file: any, idx: number) => {
                // normalize both string and object style attachments
                const rawUrl =
                  typeof file === "string"
                    ? file.replace(/\\/g, "/")
                    : file.url.replace(/\\/g, "/");

                const fileUrl = `${import.meta.env.VITE_API_URL}/${rawUrl}`;
                const fileName =
                  typeof file === "string" ? file.split("/").pop() : file.name;
                const fileType = typeof file === "string" ? "" : file.type;

                const isImage = fileType && fileType.startsWith("image/");

                return (
                  <li key={idx}>
                    {isImage ? (
                      <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                        <img
                          src={fileUrl}
                          alt={fileName || "attachment"}
                          className="h-28 w-full object-cover rounded-md border shadow-sm"
                        />
                      </a>
                    ) : (
                      <a
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 underline"
                      >
                        <FaFilePdf className="text-red-500" />
                        {fileName}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        
      </Modal.Body>
    </Modal>
    
  );
  
}
