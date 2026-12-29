import { ETagType } from "../constants/application";

export interface ITag {
  name: string;
  slug: string;
  description?: string;
  type: ETagType;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  isDeleted: boolean;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
