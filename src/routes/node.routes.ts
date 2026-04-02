import { Router } from "express";
import { createNode } from "../controllers/node.controller";

const router = Router();

router.post("/", createNode)

export default router