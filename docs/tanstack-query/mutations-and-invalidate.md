# Mutations and onSuccess Invalidation

## Where mutations live

`frontend/src/services/membersService.ts`

- `useCreateMember`
- `useUpdateMember`

## useCreateMember

Mutation function:

- `createMember(payload)` from `membersApi.ts`

Cache update policy:

- On success, invalidate `['members']`.

Reason:

- Newly created member should appear in list queries without manually patching cache entries.

## useUpdateMember

Mutation function:

- `updateMember(id, payload)` from `membersApi.ts`

Cache update policy:

- Invalidate `['member', id, 'details']`
- Invalidate `['members']`

Reason:

- Details page should refresh with persisted changes.
- Members lists should also reflect updated values (name, department, etc).

## Why invalidation is used here

This project chooses invalidation over optimistic updates for simplicity and consistency:

- Fewer edge cases.
- Guaranteed alignment with backend response.
- Easier to reason about in demos and interviews.

## When to consider optimistic updates

If immediate visual feedback is required for high-frequency edits, add optimistic cache patches with rollback handlers.
