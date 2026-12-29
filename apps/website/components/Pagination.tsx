"use client";

// import Link from 'next/link';
// import { Button } from '@/components/ui/button';
import {
  Pagination as PageN,
  PaginationContent,
  //   PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface IBlogPaginationProps {
  totalPages: number;
  currentPage: number;
}

export function Pagination({ totalPages, currentPage }: IBlogPaginationProps) {
  return (
    <PageN className="mt-12">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={currentPage > 1 ? `/blog?page=${currentPage - 1}` : "#"}
          />
        </PaginationItem>

        {Array.from({ length: totalPages }).map((_, index) => (
          <PaginationItem key={index}>
            <PaginationLink
              href={`/blog?page=${index + 1}`}
              isActive={currentPage === index + 1}
            >
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={
              currentPage < totalPages ? `/blog?page=${currentPage + 1}` : "#"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </PageN>
  );
}
