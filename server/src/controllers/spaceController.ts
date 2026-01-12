import { Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { sendInviteMail } from "@utils/sendInviteMail";
import { Space } from "@models/spaceModel";
import { RequestWithUserInfo } from "src/express";
import configVariables from "@config/variables";
import { User } from "@models/authModel";

export const createSpace = async (req: Request, res: Response) => {
  const newSpace = new Space(req.body);

  try {
    await newSpace.save();
    res.status(201).json(newSpace);
  } catch (error: any) {
    console.error("Error saving space:", error.message);
    res.status(500).json({ message: "Failed to save Space", error: error.message });
  }
};


export const getUserSpaces = async (req: RequestWithUserInfo, res: Response) => {
  const { userId } = req.params;
  const requestedUserId = req.userId;

  try {
    if (requestedUserId !== userId) {
      return res.status(403).json({ message: "Unauthorised" });
    }

    // fetch spaces
    const userSpaces = await Space.find({ members: userId }, { __v: 0 });

    // get count
    const count = await Space.countDocuments({ members: userId });

    res.status(200).json({
      count,
      spaces: userSpaces,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to get Spaces" });
  }
};


export const getSpaceById = async (req: Request, res: Response) => {
  const { workspace_id } = req.params;

  try {
    const space = await Space.findOne({ _id: workspace_id }, { __v: 0 });
    if (!space) return res.status(404).json();
    res.status(200).json(space);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

export const inviteMember = async (req: Request, res: Response) => {
  const { admin_id, user_email, workspace_id } = req.body;
  try {
    const workspace = await Space.findById(workspace_id);
    if (!workspace) return res.status(404).json({ message: "Workspace not found" });

    if (workspace.admin.toString() !== String(admin_id)) {
      return res.status(403).json({ message: "Unauthorised" });
    }

    const token = jwt.sign(
      { workspace_id, user_email, admin_id },
      configVariables.jwt_secret,   
      { expiresIn: "1d" }
    );

    const from = configVariables.from_email;
    const subject = `Invite to join ${workspace.name}`;
    const originUrl =
      process.env.NODE_ENV === "development"
        ? configVariables.dev_url
        : configVariables.live_url;
    const url_link = `${originUrl}/invite?token=${token}`;

    await sendInviteMail(from, user_email, url_link, subject);
    res.status(200).json({ message: "Invite sent successfully" });
  } catch (error: any) {
    console.error("❌ inviteMember error:", error.message);
    res.status(500).json({ message: "An error occurred", error: error.message });
  }
};


export const validateToken = async (req: Request, res: Response) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, `${process.env.SECRET}`, (err, user) => {
    console.log(err);
    if (err) return res.sendStatus(403);
    return res.status(200).json(user);
  });
};

export const addMember = async (req: Request, res: Response) => {
  const { token, userId } = req.body;

  try {
    const decoded = jwt.verify(token, `${process.env.SECRET}`) as JwtPayload;

    const foundSpace = await Space.findOne({
      _id: decoded.workspace_id,
      members: { $in: [userId] },
    });

    if (foundSpace) {
      return res.status(200).json("Member already exists in the array");
    } else {
      await Space.updateOne(
        { _id: decoded.workspace_id },
        { $addToSet: { members: userId } }
      );
      const workspace = await Space.findOne(
        { _id: decoded.workspace_id },
        { __v: 0 }
      );
      return res.status(201).json(workspace);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json("An error occurred.");
  }
};

export const getSpaceMembers = async (req: Request, res: Response) => {
  const { spaceId } = req.params;

  try {
    // Get members from space
    const space = await Space.findOne({ _id: spaceId }).populate("members", {
      __v: 0,
      password: 0,
    });
    if (!space) return res.status(403).json();

    res.status(200).json(space.members);
  } catch (error) {
    res.status(500).json({ message: "Failed to load Space Users" });
  }
};
export const addWorkSpaceMember = async (req: Request, res: Response) => {
  const { admin_id, email } = req.body;
  const { workspace_id } = req.params;   // ✅ use params, not body

  try {
    const workspace = await Space.findById(workspace_id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    if (workspace.admin.toString() !== admin_id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (workspace.members.some((m: any) => m.toString() === user._id.toString())) {
      return res.status(200).json({ message: "Member already exists" });
    }

    workspace.members.push(user._id);
    await workspace.save();

    return res.status(201).json({
      message: "Member added successfully",
      workspace,
    });
  } catch (error: any) {
    console.error("🔥 Error adding workspace member:", error.message);
    return res.status(500).json({
      message: "Failed to add member",
      error: error.message,
    });
  }
};


export const deleteSpace = async (req: Request, res: Response) => {
  const { workspace_id } = req.params;
  const { admin_id } = req.body;

  try {
    const workspace = await Space.findById(workspace_id);
    if (!workspace) {
      return res.status(404).json({ message: "Workspace not found" });
    }

    if (workspace.admin.toString() !== admin_id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Space.deleteOne({ _id: workspace_id });

    return res.status(200).json({ message: "Workspace deleted successfully" });
  } catch (error: any) {
    console.error("🔥 Error deleting workspace:", error.message);
    return res.status(500).json({
      message: "Failed to delete workspace",
      error: error.message,
    });
  }
};

