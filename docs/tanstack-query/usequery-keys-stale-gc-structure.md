# useQuery, Keys, staleTime, gcTime, and Structure

## Architecture in this project

The data layer is split into two levels:

- API layer:
  - `frontend/src/api/membersApi.ts`
  - `frontend/src/api/projectsApi.ts`
  - Responsibility: only HTTP requests.
- Service layer:
  - `frontend/src/services/membersService.ts`
  - `frontend/src/services/projectsService.ts`
  - Responsibility: TanStack Query hooks and cache behavior.

## useQuery patterns used

### Members list query

In `useMembers`:

- Query key: `['members', filterString]`
- Why: different search/filter states generate distinct caches.
- Refetch behavior controlled by:
  - `staleTime: 1000 * 10`
  - `gcTime: DEFAULT_GC_TIME`

### Member details query

In `useMemberDetails`:

- Query key: `['member', id, 'details']`
- Why: one cache slot per member details record.

### Project queries

In `projectsService.ts`:

- Member projects key: `['member', id, 'projects']`
- Paginated projects key: `['projects', page]`

## Query key design rules

Rules used in this codebase:

- Start with entity namespace (`members`, `member`, `projects`).
- Add identity and parameters (`id`, `filterString`, `page`).
- Keep key order consistent to avoid duplicate or missed cache hits.

## staleTime vs gcTime

- `staleTime`: freshness window.
  - While data is fresh, remounts do not trigger a refetch.
- `gcTime`: inactive cache lifetime.
  - After a query is unused long enough, it is removed from memory.

Practical effect:

- Small `staleTime` means more frequent background updates.
- Larger `gcTime` means better back-navigation speed but higher memory use.

## Why this structure helps

- Components stay focused on rendering.
- Request details are centralized.
- Cache behavior is explicit and easy to tune.
- The same hook can be reused across multiple pages/components.
