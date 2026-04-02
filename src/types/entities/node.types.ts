import { Document } from "mongoose";

export interface INode extends Document {
   id: string;
   name: string;
   parentId: string;
   createdAt: Date,
   updatedAt: Date
}
