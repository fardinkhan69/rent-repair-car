export interface PaginationInput {
  page: number;
  limit: number;
  offset: number;
}

export const parsePagination = (
  pageValue: unknown,
  limitValue: unknown,
  defaults: { page?: number; limit?: number } = {},
): PaginationInput => {
  const page = Number(pageValue ?? defaults.page ?? 1);
  const limit = Number(limitValue ?? defaults.limit ?? 20);

  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 20;

  return {
    page: safePage,
    limit: safeLimit,
    offset: (safePage - 1) * safeLimit,
  };
};

