import { ECategory } from "./enums";

export interface ICategory {
  _id: string;
  name: string;
  title: string;
  slug: string;
  description?: string;
  featuredImage?: string;
  type: ECategory;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

// Define types for populated Category
export interface PopulatedCategory {
  _id: string;
  name: string;
  slug: string;
}
