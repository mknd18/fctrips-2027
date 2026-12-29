import { IPagination } from "./pagination";

export interface ISlugParam {
  params: Promise<{ slug: string }>;
}

export interface IAuthor {
  _id: string;
  fullname: string;
  role?: string;
  bio?: string;
  image?: string;
  posts?: number;
  social?: {
    twitter?: string;
    linkedin?: string;
    email?: string;
    website?: string;
    phone?: string;
  };
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
}

export interface ITag {
  _id: string;
  name: string;
  slug: string;
}

export interface IMeta {
  views: number;
  likes: number;
  shares: number;
  readingTime: number;
}

export interface IBlogPostSnapshot {
  _id: string;
  title: string;
  excerpt: string;
  featuredImage: string;
  author: IAuthor;
  categories: ICategory[];
  slug: string;
  meta: IMeta;
  publishedAt: string;
  blurDataURL?: string;
}

export interface IBlogApiResponse {
  succcess: boolean;
  statusCode: number;
  message: string;
  data: {
    result: IBlogPost[];
    pagination: IPagination;
    nextCursor: string | null;
    hasMore: boolean;
  };
}

export interface IBlogPost {
  _id: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  status: string;
  author: IAuthor;
  categories: ICategory[];
  tags: ITag[];
  meta: IMeta;
  seoTitle?: string;
  seoDescription?: string;
  isFeatured: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  slug: string;
  publishedAt: string;
  __v: number;
}

export interface IBlogPostResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: BlogPost;
  request: {
    ip: string;
    method: string;
    url: string;
  };
}

export interface IBlogCategory {
  _id: string;
  name: string;
  title: string;
  slug: string;
  description: string;
  type: string;
  featuredImage: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}
export interface IBlogCategoryResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    result: IBlogCategory[];
    pagination: IPagination;
  };
  request: {
    ip: string;
    method: string;
    url: string;
  };
}

export interface IBlogRecentPost {
  _id: string;
  title: string;
  excerpt?: string;
  featuredImage: string;
  author: IAuthor;
  categories: ICategory[];
  tags: ITag[];
  slug: string;
  meta: IMeta;
  publishedAt: string;
}

export interface IBlogRecentPostResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IBlogRecentPost[];
  request: {
    ip: string;
    method: string;
    url: string;
  };
}

export interface IBlogRelatedPost {
  _id: string;
  title: string;
  excerpt?: string;
  featuredImage: string;
  author: IAuthor;
  slug: string;
  meta: IMeta;
  publishedAt: string;
}

export interface IBlogRelatedPostResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IBlogRelatedPost[];
  request: {
    ip: string;
    method: string;
    url: string;
  };
}
