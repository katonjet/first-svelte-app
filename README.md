# About this project
This is a simple SvelteKit project to learn Svelte by following the tutorial linked below. Files in this repo are rewritten or copied from the original tutorial.

Tutorial : [https://svelte.dev/tutorial/kit/](https://svelte.dev/tutorial/kit/)

## How to preview this project

Simply run the follwing commands:

```bash
npm install # run only once
npm run dev
```

## Additional notes

### Changes made
- Rewrite Javascript code in Typescript with self denfined validations
- Add `#routes` import poinitng to `src/routes` path; See `packages.json` file
- Move `remove.svg` (provided from the tutorial) from `routes` folder to `static` folder
- Replace `use:` to address `action_deprecated` compiler warning; See [https://svelte.dev/docs/svelte/compiler-warnings#action_deprecated](https://svelte.dev/docs/svelte/compiler-warnings#action_deprecated) (as of 2026/12/22)

### Assumption(s)
- For Todo list version 2, the database type is `Map<string, Map<string, ITodos>>`; See `src/lib/server/databasev2.ts`.