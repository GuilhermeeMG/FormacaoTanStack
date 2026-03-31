# Loading State, placeholderData, and keepPreviousData

## Loading state in UI

Most components use TanStack Query booleans:

- `isLoading` to render spinners
- `error` to render fallback error text

Examples:

- `frontend/src/pages/MembersPage.tsx`
- `frontend/src/components/MemberDetailsSection.tsx`
- `frontend/src/components/MemberProjectsSection.tsx`
- `frontend/src/components/MemberDebtSection.tsx`

## keepPreviousData usage

Used in `useProjectsPaginated` (`frontend/src/services/projectsService.ts`):

- `placeholderData: keepPreviousData`

Why:

- When page changes (for example page 1 to page 2), current page data stays visible until the new page response arrives.
- Prevents UI flicker and empty-state flashes.

## initialData vs placeholderData

- `initialData`:
  - Seeds the cache as if real data was fetched.
  - Used in this project for `useMemberDetails` cache bootstrap from list caches.
- `placeholderData`:
  - Temporary view data while query is pending.
  - Does not replace the query function as source of truth.

## Practical pagination effect

With `keepPreviousData`, page transitions feel smoother:

- Old page stays rendered during fetch.
- Controls remain responsive.
- New page replaces old one once request resolves.
