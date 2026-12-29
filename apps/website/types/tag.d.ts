import { ETagType } from "./enums";

export interface ITag {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  type: ETagType;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  isDeleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

// Define types for populated Tag
export interface PopulatedTag {
  _id: string;
  name: string;
  slug: string;
}
