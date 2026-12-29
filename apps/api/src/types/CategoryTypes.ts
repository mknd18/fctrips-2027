import { ECategory } from "../constants/application";

export interface ICategory {
  name: string;
  title: string;
  slug: string;
  description?: string;
  featuredImage?: string;
  type: ECategory;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}
