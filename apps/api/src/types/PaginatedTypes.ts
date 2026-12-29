export interface PaginatedResult<T> {
  items: T[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface IPaginatedQueryParam {
  cursor: string | null;
  limit: number | 10;
  sortBy?: string;
  orderBy?: "asc" | "desc";
}
