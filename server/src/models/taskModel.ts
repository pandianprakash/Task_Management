import { Schema, model, Types } from "mongoose";

interface ITask {
  title: string;
  description: string;
  status: string;
  completion_date: string;
  assignee: Types.ObjectId;              // reference to User
  workspace_id: Types.ObjectId;          // reference to Space
  priority: "low" | "medium" | "high";
  tags: string[];
  attachments: string[];                 // file paths/URLs
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, required: true },
    completion_date: { type: String, required: true },

    assignee: { type: Schema.Types.ObjectId, ref: "User", required: true },
    workspace_id: { type: Schema.Types.ObjectId, ref: "Space", required: true },

    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    tags: [{ type: String }],
    attachments: [{ type: String }], // file URLs/paths
  },
  { timestamps: true } // createdAt, updatedAt
);

export const Task = model<ITask>("Task", taskSchema);
