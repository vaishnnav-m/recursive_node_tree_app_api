import { Request, Response } from "express";
import { v4 as uuidV4 } from "uuid";
import { CreateNodeDto } from "../types/dtos/node.dto";
import { nodeModel } from "../models/node.model";
import AppError from "../utils/AppError";
import { buildTree } from "../utils/BuildTree";

export async function createNode(req: Request, res: Response) {
   const { name, parentId } = req.body as CreateNodeDto;

   if (!name || !name.trim()) {
      throw new Error("Node name is required");
   }

   let parent = "";

   if (parentId) {
      const parentData = await nodeModel.findOne({ id: parentId });
      if (!parentData) {
         throw new AppError("Parent not found", 404)
      }
      parent = parentId
   }

   await nodeModel.create({
      id: uuidV4(),
      name,
      parentId: parent
   })

   res.status(201).json({ sucess: true, message: "Node created successfully" })

}

export async function getTree(req: Request, res: Response) {
   const nodes = await nodeModel.find();

   const tree = buildTree(nodes);

   res.status(200).json({
      success: true,
      message: "Tree fetched successfully",
      data: tree
   })
}

export async function deleteNode(req: Request, res: Response) {
   const nodeId = req.params.nodeId as string
   if (!nodeId) {
      throw new AppError("Id is required to delete node", 400);
   }

   const node = await nodeModel.findOne({ id: nodeId });

   if (!node) {
      throw new AppError("Node not found", 404);
   }

   const idsToDelete = await getChildrenIds(nodeId, [nodeId]);
   await nodeModel.deleteMany({ id: { $in: idsToDelete } })

   res.status(200).json({
      success: true,
      message: "Node and all children deleted successfully"
   });
}

async function getChildrenIds(parentId: string, ids: string[] = []) {
   const children = await nodeModel.find({ parentId });
   for (const child of children) {
      ids.push(child.id);
      await getChildrenIds(child.id, ids)
   }
   return ids;
}