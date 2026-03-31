# initialData Strategy

## Where it is used

`useMemberDetails` in `frontend/src/services/membersService.ts`.

## Goal

Render member details instantly when that member already exists in any cached members list query.

## Current implementation logic

`initialData` scans all cached queries starting with `['members']`:

```ts
const queries = queryClient.getQueriesData<Member[]>({ queryKey: ["members"] });
for (const [, members] of queries) {
  if (members) {
    const found = members.find((m) => m.id === id);
    if (found) return found;
  }
}
return undefined;
```

## Why this is better than a single cache lookup

Members list data may be cached under different filtered keys, for example:

- `['members', '']`
- `['members', 'department=Tech']`
- `['members', 'search=ana']`

Scanning all `['members']` variants avoids unnecessary network requests after filtered navigation.

## Behavior by navigation flow

- From Members page to Member page:
  - Details often render immediately from cache.
- Direct link to member page:
  - No list cache is available, so the normal details request runs.

## Tradeoff

`initialData` can serve a partial shape compared to a full details payload. In this project, details are compatible with the list serializer fields currently used by the UI.
