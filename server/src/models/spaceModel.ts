import { model, Schema, Types, Document } from "mongoose";

export interface ISpace extends Document {
  name: string;
  members: Types.ObjectId[];   // 👈 ObjectId[] use செய்யணும்
  admin: Types.ObjectId;
}

const spaceSchema = new Schema<ISpace>({
  name: { type: String, required: true },
  members: [{ type: Schema.Types.ObjectId, ref: "User" }], // array of ObjectIds
  admin: { type: Schema.Types.ObjectId, required: true, ref: "User" },
});

export const Space = model<ISpace>("Space", spaceSchema);
