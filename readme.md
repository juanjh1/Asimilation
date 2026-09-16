

# Biome common commands 

```bash
# Format all files
npx @biomejs/biome format --write

# Format specific files
npx @biomejs/biome format --write <files>

# Lint files and apply safe fixes to all files
npx @biomejs/biome lint --write

# Lint files and apply safe fixes to specific files
npx @biomejs/biome lint --write <files>

# Format, lint, and organize imports of all files
npx @biomejs/biome check --write

# Format, lint, and organize imports of specific files
npx @biomejs/biome check --write <files>
```

## TODO

### Group HTTP methods registered for the same path

When the same dynamic path is registered more than once with different HTTP methods, each registration creates a new `RegExp` key and a separate method map. Because `Map` compares regular expressions by object identity, equal patterns are stored as different entries. Route resolution then selects the first matching pattern, so later methods such as `POST` are not reached.

Current behavior:

```text
pattern -> Map(GET)
pattern -> Map(POST)
```

Expected behavior:

```text
pattern -> Map(GET, POST)
```

The fix should:

- Reuse the existing method map for repeated static paths.
- Identify equivalent dynamic patterns using `RegExp.source` and `RegExp.flags`, or use the normalized route string as the registry key.
- Store one route entry with all of its HTTP methods.
- Define whether registering the same path and method twice replaces the controller or throws an error.
- Add regression coverage confirming that `GET` and `POST` work on the same static and dynamic path.
