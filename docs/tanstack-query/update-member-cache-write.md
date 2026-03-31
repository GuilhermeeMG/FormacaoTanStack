# Update Member Cache Write (No Details Invalidate)

## Context

This document explains the update flow used in `useUpdateMember` inside `frontend/src/services/membersService.ts`.

Current behavior:

- On successful mutation, write the updated member directly into the details cache.
- Keep members list fresh via invalidate.

## Code Pattern

```ts
onSuccess: (updatedMember, variables) => {
  queryClient.setQueryData<Member>(
    ["member", variables.id, "details"],
    updatedMember,
  );
  queryClient.invalidateQueries({ queryKey: ["members"] });
};
```

## What each part does

1. `updatedMember`

- This is the server response returned by `updateMember(id, payload)`.
- It should contain the canonical, persisted member data after update.

2. `variables`

- This is the same object passed to `mutationFn`.
- It contains `id` and `payload`.
- The `id` is reused to target the exact details cache key.

3. `setQueryData(["member", id, "details"], updatedMember)`

- Replaces the details cache entry immediately.
- The details UI updates instantly without waiting for another fetch.

4. `invalidateQueries(["members"])`

- Marks member list queries stale and refetches according to active observers.
- Ensures all filtered list variants stay consistent with backend state.

## Why this hybrid strategy is useful

- Fast details UX: details page changes are visible immediately.
- Safe list consistency: list caches are refreshed from backend truth.
- Simpler than manually patching every members list cache variant.

## Compared to invalidating details

If details were invalidated instead of written:

- The details query would briefly rely on stale data and then refetch.
- UI can feel slower after save.

With direct cache write:

- The user sees the new values right away.

## Optional enhancement

If you want zero network after update for list views too, replace list invalidation with:

- `queryClient.setQueriesData({ queryKey: ["members"] }, updater)`

That patches all members list caches in memory, but requires careful update logic for all list variants.
