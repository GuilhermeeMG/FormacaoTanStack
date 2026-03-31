# Infinite Scroll

## Goal

Load projects page by page as the user scrolls, without pagination buttons, using TanStack Query and a viewport.

## Where it is implemented

- `frontend/src/services/projectsService.ts`
- `frontend/src/pages/ProjectsInfinitePage.tsx`
- `frontend/src/api/projectsApi.ts`

## API contract used

The infinite flow uses the paginated projects endpoint:

- `GET /api/projects/?page=<number>&page_size=<number>`

Expected response shape:

```ts
{
  results: Project[];
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
}
```

## Query hook design

`useInfiniteProjects(pageSize)` uses `useInfiniteQuery` with:

- Query key: `['projects', 'infinite', pageSize]`
- `initialPageParam: 1`
- `queryFn`: fetches data for `pageParam`
- `getNextPageParam`: returns next page until `page >= total_pages`

This guarantees stable caching and deterministic next-page logic.

## UI behavior in ProjectsInfinitePage

1. Calls `useInfiniteProjects(PAGE_SIZE)`.
2. Flattens all pages into one list with:
   `data?.pages.flatMap((page) => page.results) ?? []`
3. Creates an `IntersectionObserver` bound to a bottom sentinel element.
4. When the sentinel enters viewport and there is a next page, calls `fetchNextPage()`.
5. Stops requesting when `hasNextPage` is false.

## Why IntersectionObserver is used

- Better performance than listening to window scroll events.
- Clear load trigger point via sentinel.
- Preload behavior with `rootMargin` before the user reaches the absolute bottom.

## Root margin trick explained

In `ProjectsInfinitePage`, observer options include:

```ts
rootMargin: "280px 0px"
```

This expands the observer area above and below the viewport by `280px`.
So the sentinel is considered "in view" earlier, and the next page request starts
before the user reaches the exact bottom.

Why this matters:

- Hides network latency by preloading ahead of time.
- Reduces visible loading gaps between batches.
- Makes scrolling feel continuous.

How to tune `rootMargin`:

- Increase it (for example `400px` to `600px`) when APIs are slower.
- Decrease it (for example `100px` to `250px`) when you want fewer early requests.
- Keep `hasNextPage` and `!isFetchingNextPage` guards to avoid duplicate calls.

## Safety checks included

- Prevents duplicate requests with `!isFetchingNextPage` guard.
- Handles loading state, error state, empty state, and end-of-list message.
- Cleans up observer on unmount to avoid leaks.

## Tuning points

- `PAGE_SIZE` in the page component controls how many items load per request.
- `rootMargin` controls how early preloading starts.
- `staleTime` and `gcTime` in the service control cache freshness and retention.

## Quick comparison with button pagination

- Button pagination (`useQuery`) is explicit and predictable for fixed pages.
- Infinite scroll (`useInfiniteQuery`) is smoother for discovery feeds and long lists.
- Both can coexist, as in this project.
