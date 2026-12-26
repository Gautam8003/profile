# AGENTS.md

## Repository Overview
- **Repository:** `https://github.com/Gautam8003/profile.git`
- **Default Branch:** `main` (verify active branch before committing or pushing)
- **Purpose:** Professional developer portfolio & project showcase

## Code & Structure Rules
- Inspect existing files and `package.json` before creating new folders, dependencies, or configs.
- Maintain clear separation between UI/frontend, server/API routes or backend, shared libraries/types, static assets, and configs.
- Do not create duplicate nested project folders, backup copies, or unused starter files.
- Keep source files clean, modular, strictly typed where applicable, and free of cluttered inline comments.
- Preserve existing working assets, `.env.example`, contact info, resume files, and deployment configs unless explicitly instructed to change them.
- Guard optional runtime environment variables so production builds succeed even when optional services (email, DB, AI endpoints) are not configured.

## Automatic Commit & Push Policy
Whenever you complete a task that creates, edits, moves, or deletes repository files, automatically verify, commit, and push those changes before finishing your response—unless the user explicitly says `no push`, `draft only`, or `keep local`.

### Mandatory Workflow After Edits
1. **Verify Build & Checks**
   - Run available verification scripts (`typecheck`, `lint`, and/or `build`) whenever source code, routing, or configuration files change.
   - Skip the build check only for documentation-only edits (`*.md` outside executable code).
   - If verification fails, fix the issue before committing. If unresolved, do NOT push—report the failure clearly.

2. **Inspect Changes & Secrets**
   - Run `git status` and review changed and untracked files.
   - Confirm `.gitignore` prevents staging `.env`, `.env.*` (except `.env.example`), `node_modules/`, `.next/`, `dist/`, `build/`, and OS/editor junk.
   - Check that no API keys, tokens, credentials, or Git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) are present in any file to be committed.

3. **Confirm Remote & Sync Branch**
   - Run `git remote -v` and confirm `origin` matches `https://github.com/Gautam8003/profile.git`.
   - Run `git fetch origin`. If the remote branch is ahead, run `git pull --rebase origin <branch>`.
   - On rebase conflict, run `git rebase --abort`, stop without pushing, and report the conflicting files.

4. **Commit & Push**
   - Stage only relevant project files.
   - Write a clear, concise Conventional Commit message matching the change (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`).
   - Run `git push -u origin <branch>`.

5. **Verify Clean Push**
   - Run `git status` and `git log -n 1 --oneline` to confirm the push succeeded.

## Hard Guardrails
- **NEVER** run `git push --force`, `git push --force-with-lease`, `git reset --hard`, or delete remote branches unless explicitly instructed.
- **NEVER** commit or push secrets, `.env` files, failing builds, or unresolved merge conflicts.
- **NEVER** push to a different remote URL than `https://github.com/Gautam8003/profile.git` without explicit user approval.
- **NEVER** silently swallow a Git auth, network, or push failure—report the exact error and leave local changes intact.

## Required Completion Summary
End every file-modifying task with a concise block reporting:
- **Files Changed:** key paths created/updated/deleted
- **Checks Run:** build/lint/typecheck result (or `Docs only`)
- **Git Sync:** branch, commit hash, and `Pushed` vs `Blocked (reason)`
