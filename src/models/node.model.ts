import { model, Schema } from "mongoose";
import { INode } from "../types/entities/node.types";

const nodeSchema = new Schema<INode>({
   id: {
      type: String,
      required: true
   },
   name: {
      type: String,
      required: true,
   },
   parentId: {
      type: String,
      required: true
   }
}, { timestamps: true });

export const nodeModel = model("node", nodeSchema);