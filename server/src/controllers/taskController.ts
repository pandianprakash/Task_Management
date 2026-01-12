import { Request, Response } from "express";
import { Task } from "@models/taskModel";
import * as mongoose from "mongoose";
import multer from "multer";
import path from "path"; // 👈 ADD THIS

// Multer setup (store files in /uploads/tasks)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/tasks")); // save inside /uploads/tasks
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

export const upload = multer({ storage }); // 👈 only export once

export const createTask = async (req: Request, res: Response) => {
  try {
   const attachments =
  Array.isArray(req.files) && req.files.length > 0
    ? req.files.map((file: Express.Multer.File) => ({
        name: file.originalname,
        type: file.mimetype,
        // ✅ normalize slashes
        url: `uploads/tasks/${file.filename}`.replace(/\\/g, "/"),
      }))
    : [];
    const newTask = new Task({
      ...req.body,
      attachments,
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (error) {
    console.error("❌ Error creating task:", error);
    res.status(500).json(error);
  }
};


export const updateTaskStatus = async (req: Request, res: Response) => {
  const { taskId } = req.params;
  const task = req.body;
  if (!mongoose.Types.ObjectId.isValid(taskId))
    return res.status(404).send(`No Task with id: ${taskId}`);

  const updatedTask = await Task.findByIdAndUpdate(
    taskId,
    { status: task.status },
    { new: true }
  );
  res.status(201).json(updatedTask);
};

export const updateTaskDetails = async (req: Request, res: Response) => {
  const { task_id } = req.params;
  const { title, description, completion_date } = req.body;

  try {
    if (!mongoose.Types.ObjectId.isValid(task_id))
      return res.status(404).send(`No Task with id: ${task_id}`);

    const updatedTask = await Task.findByIdAndUpdate(
      task_id,
      {
        title: title,
        description: description,
        completion_date: completion_date,
      },
      { new: true }
    );
    res.status(201).json(updatedTask);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(404).send(`No Task with id: ${id}`);
    await Task.findByIdAndRemove(id);
    res.json({ message: "Task deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task" });
  }
};

export const fetchUserTasks = async (req: Request, res: Response) => {
  const { workspace_id, userId } = req.params;

  try {
    const tasks = await Task.find(
      { workspace_id, assignee: new mongoose.Types.ObjectId(userId) }, // ✅ ObjectId match
      { __v: 0 }
    ).populate("assignee", { name: 1, email: 1 }); // ✅ populate so TaskDetailsModal works

    res.status(200).json(tasks);
  } catch (error) {
    console.error("❌ fetchUserTasks error:", error);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
};


export const getAllTasksInWorkspace = async (req: Request, res: Response) => {
  const { workspace_id } = req.params;
  const { status_type } = req.query;

  try {
    let query: any = {};

    if (workspace_id !== "all-workspaces") {
      query.workspace_id = workspace_id;
    }

    if (status_type && status_type !== "all-tasks") {
      query.status = status_type;
    }

    const tasks = await Task.find(query, { __v: 0 })
      .populate("assignee", { name: 1, email: 1 });

    // 🔹 Count breakdown
  const total = tasks.length;
const pending = tasks.filter((t) => t.status?.toLowerCase() === "pending").length;
const inProgress = tasks.filter((t) => t.status?.toLowerCase() === "in progress").length;
const completed = tasks.filter((t) => t.status?.toLowerCase() === "completed").length;


    res.status(200).json({
      total,
      pending,
      inProgress,
      completed,
      tasks,
    });
  } catch (error) {
    console.error("❌ Error fetching tasks:", error);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
};
