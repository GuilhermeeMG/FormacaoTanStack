# Prefetching

## Where prefetching is implemented

`frontend/src/components/MemberCard.tsx`

## Trigger points

The member card link triggers prefetch on:

- `onMouseEnter`
- `onFocus`

This covers both pointer and keyboard navigation.

## What is prefetched

Before navigation to `/member/:id`, the card prefetches:

- `['member', member.id, 'projects']`
- `['member', member.id, 'debt']`

Using:

- `fetchMemberProjects(member.id)` from `projectsApi.ts`
- `fetchMemberDebt(member.id)` from `membersApi.ts`

## Prefetch cache policy

Prefetched queries now use dedicated short cache windows from
`frontend/src/utils/constants.ts`:

- `SHORT_STALE_TIME = 30 * 1000` (30 seconds)
- `SHORT_GC_TIME = 2 * 60 * 1000` (2 minutes)

Applied in `frontend/src/components/MemberCard.tsx` for both prefetch calls:

```ts
staleTime: SHORT_STALE_TIME,
gcTime: SHORT_GC_TIME,
```

This keeps prefetched data fresh for quick navigation while preventing
long-lived cache entries for data that the user might never open.

## Why this improves UX

- Data is often already in cache by the time route transition happens.
- Fewer visible spinners on details page sections.
- Faster perceived navigation.

## Implementation note

Calls are fire-and-forget:

```ts
void queryClient.prefetchQuery(...)
```

This avoids blocking UI events while still warming the cache.