import { Types } from "mongoose";
import { IUser } from "./UserTypes";
import { EStatus } from "../constants/application";
import { ITag } from "./TagTypes";
import { ICategory } from "./CategoryTypes";

export interface IPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  status: EStatus;
  author: Types.ObjectId | IUser;
  categories: Types.ObjectId[] | ICategory[];
  tags: Types.ObjectId[] | ITag[];
  meta: {
    views: number;
    likes: number;
    shares: number;
    readingTime: number;
  };
  isFeatured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  isDeleted: boolean;
  deletedAt: Date | null;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRelatedPostsQuery {
  postId: string;
  limit: number | 5;
}

// Define types for populated Author
export interface PopulatedAuthor {
  _id: Types.ObjectId;
  fullname: string;
  email: string;
  role: string;
}

// Define types for populated Category
export interface PopulatedCategory {
  _id: Types.ObjectId;
  name: string;
  slug: string;
}

// Define types for populated Tag
export interface PopulatedTag {
  _id: Types.ObjectId;
  name: string;
  slug: string;
}

// Type for populated post document
export type PopulatedPost = Omit<IPost, "author" | "categories" | "tags"> & {
  _id: Types.ObjectId;
  author: PopulatedAuthor;
  categories: PopulatedCategory[];
  tags: PopulatedTag[];
};
