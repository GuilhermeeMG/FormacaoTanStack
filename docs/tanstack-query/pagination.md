# Pagination

## TanStack Query Perspective

Pagination is modeled as a set of distinct queries, one per page.

Current hook (`useProjectsPaginated`) in `frontend/src/services/projectsService.ts`:

```ts
return useQuery<PaginatedResponse<Project>, Error>({
  queryKey: ["projects", page],
  queryFn: () => fetchProjectsPaginated(page, pageSize),
  placeholderData: keepPreviousData,
  staleTime: DEFAULT_STALE_TIME,
  gcTime: DEFAULT_GC_TIME,
});
```

## How Pagination Maps to the Cache

- Page 1 cache entry: `['projects', 1]`
- Page 2 cache entry: `['projects', 2]`
- Page 3 cache entry: `['projects', 3]`

Changing page means changing the query key. TanStack Query treats that as a different query and fetches the corresponding page.

## Why keepPreviousData Matters

`placeholderData: keepPreviousData` keeps the previous page data visible while the next page request is in flight.

Without it:

- UI can flicker to loading/empty between pages.

With it:

- Old page remains rendered briefly.
- New page replaces it when the response arrives.
- Perceived navigation feels smoother.

## staleTime and gcTime in Pagination

This is important for pagination because users often hop back and forth between nearby pages.

## URL State + TanStack Query

The page number comes from the URL (`?page=n`) in `ProjectsPaginatedPage`.

This integrates naturally with TanStack Query:

- URL changes page number.
- Page number changes query key.
- Query key change drives data fetch/cache lookup.

This keeps pagination shareable.
