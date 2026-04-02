export interface CreateNodeDto {
   name: string;
   parentId: string;
}

export interface NodeResponseDto {
   id: string;
   name: string;
   parentId: string;
   children: NodeResponseDto[]
   createdAt: Date,
   updatedAt: Date
}
