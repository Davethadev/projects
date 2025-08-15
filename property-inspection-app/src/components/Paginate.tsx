import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const nextPage = ({ pagination, nextPage, previousPage }: any) => {
  function extractPageNumber(url: string) {
    const searchParams = new URLSearchParams(new URL(url).search);
    const pageNumber = searchParams.get("page");
    return pageNumber;
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={() =>
              previousPage(extractPageNumber(pagination.previous_page_url))
            }
          />
        </PaginationItem>

        <PaginationItem>{pagination.current_page}</PaginationItem>
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={() =>
              nextPage(extractPageNumber(pagination.next_page_url))
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default nextPage;
