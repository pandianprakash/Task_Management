// controllers/teamController.ts
import { Request, Response } from "express";
import { Task } from "@models/taskModel";
import * as mongoose from "mongoose";

export const getTasksCountByMember = async (req: Request, res: Response) => {
  const { workspace_id } = req.params;

  try {
    const result = await Task.aggregate([
      { $match: { workspace_id: new mongoose.Types.ObjectId(workspace_id) } },
      {
        $group: {
          _id: "$assignee",      // group by member id
          taskCount: { $sum: 1 } // count tasks
        }
      },
      {
        $lookup: {
          from: "users",           // lookup user collection
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" }, // flatten
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          name: "$user.name",
          email: "$user.email",
          taskCount: 1
        }
      }
    ]);

    res.status(200).json(result);
  } catch (error) {
    console.error("🔥 Error fetching tasks per member:", error);
    res.status(500).json({ message: "Failed to fetch task counts" });
  }
};
