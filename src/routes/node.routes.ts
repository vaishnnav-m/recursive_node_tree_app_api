import { Router } from "express";
import { createNode, deleteNode, getTree } from "../controllers/node.controller";

const router = Router();

router.post("/", createNode)
router.get("/", getTree)
router.delete("/:nodeId", deleteNode)

export default router