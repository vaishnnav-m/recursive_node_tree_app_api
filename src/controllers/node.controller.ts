import { Request, Response } from "express";
import { v4 as uuidV4 } from "uuid";
import { CreateNodeDto } from "../types/dtos/node.dto";
import { nodeModel } from "../models/node.model";
import AppError from "../utils/AppError";

export async function createNode(req: Request, res: Response) {
   const { name, parentId } = req.body as CreateNodeDto;

   const parent = await nodeModel.findOne({ id: parentId });
   if (!parent) {
      throw new AppError("Parent not found", 404)
   }

   await nodeModel.create({
      id: uuidV4(),
      name,
      parentId
   })

   res.status(201).json({ sucess: true, message: "Node created successfully" })

}