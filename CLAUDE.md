# CLAUDE.md

## Package manager and runtime

Use **bun** as the package manager and runtime for this project.

- Install dependencies: `bun install`
- Add a dependency: `bun add <pkg>` (use `-d` for dev dependencies)
- Remove a dependency: `bun remove <pkg>`
- Run scripts: `bun run <script>` (or `bun <script>`)
- Execute files: `bun <file>` (do not use `node`, `ts-node`, or `tsx`)
- Run binaries from packages: `bunx <bin>` (instead of `npx`)

Do not use `npm`, `pnpm`, `yarn`, or `node` commands. Do not commit `package-lock.json`, `pnpm-lock.yaml`, or `yarn.lock` — only `bun.lock` / `bun.lockb`.
