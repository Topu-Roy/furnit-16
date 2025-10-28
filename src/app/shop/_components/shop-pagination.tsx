"use client";

import { useEffect } from "react";
import { parseAsInteger, useQueryState } from "nuqs";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Props = {
  totalProducts: number;
  perPage: number;
};

export function ShopPagination({ totalProducts, perPage }: Props) {
  const [pageQuery, setPageQuery] = useQueryState("page", parseAsInteger.withDefault(1));
  const totalPages = Math.ceil(totalProducts / perPage);
  const currentPage = pageQuery;

  useEffect(() => {
    if (totalPages < 2) {
      void setPageQuery(1);
    }
  }, [totalPages, setPageQuery]);

  // Calculate which page numbers to show
  const getPageNumbers = () => {
    // Always show pages around current page
    let startPage = Math.max(1, currentPage - 1);
    let endPage = Math.min(totalPages, currentPage + 1);

    // Adjust if we're at the beginning
    if (currentPage === 1) {
      endPage = Math.min(3, totalPages);
    }
    // Adjust if we're at the end
    else if (currentPage === totalPages) {
      startPage = Math.max(1, totalPages - 2);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();
  const showStartEllipsis = pageNumbers[0] > 1 && !pageNumbers.includes(1);
  const showEndEllipsis = pageNumbers[pageNumbers.length - 1] < totalPages && !pageNumbers.includes(totalPages);

  const handlePageChange = (page: number) => {
    void setPageQuery(page);
  };

  if (totalPages <= 1) return null;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            aria-disabled={currentPage === 1 || currentPage < 2}
            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
            className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
          />
        </PaginationItem>

        {/* Always show page 1 if not in the visible range */}
        {showStartEllipsis && (
          <>
            <PaginationItem>
              <PaginationLink onClick={() => handlePageChange(1)} className="cursor-pointer">
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          </>
        )}

        {/* Show the 3 page numbers */}
        {pageNumbers.map(page => (
          <PaginationItem key={page}>
            <PaginationLink
              onClick={() => handlePageChange(page)}
              isActive={currentPage === page}
              className="cursor-pointer"
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* Always show last page if not in the visible range */}
        {showEndEllipsis && (
          <>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink onClick={() => handlePageChange(totalPages)} className="cursor-pointer">
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
          <PaginationNext
            onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
            className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
