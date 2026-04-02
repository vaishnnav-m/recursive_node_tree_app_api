import { NodeResponseDto } from "../types/dtos/node.dto";
import { INode } from "../types/entities/node.types";

export function buildTree(nodes: INode[]): NodeResponseDto[] {
   const treeNodeMap: Record<string, NodeResponseDto> = {}
   const result: NodeResponseDto[] = []

   for (const node of nodes) {
      treeNodeMap[node.id] = {
         id: node.id,
         name: node.name,
         parentId: node.parentId,
         children: [],
         createdAt: node.createdAt,
         updatedAt: node.updatedAt
      }
   }

   for (const node of nodes) {
      const currentNode = treeNodeMap[node.id];
      if (!currentNode) continue

      if (currentNode.parentId) {
         const parentNode = treeNodeMap[currentNode.parentId];
         if (parentNode) {
            parentNode.children.push(currentNode)
         }
      } else {
         result.push(currentNode);
      }
   }

   return result;
}