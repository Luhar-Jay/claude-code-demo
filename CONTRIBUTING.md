# Contributing

Thanks for your interest in improving this project.

## Workflow

1. Open an issue (or comment on an existing one) describing the change.
2. Create a branch from `main`:
   - `fix/issue-<number>-<short-description>` for bug fixes and issue work
   - `feat/<short-description>` for new features
   - `docs/<short-description>` for documentation-only changes
3. Make your changes, keeping them focused on one issue.
4. Run the checks locally:
   ```bash
   npm run lint
   npm run build
   ```
5. Open a pull request against `main` using the PR template, and reference the issue (`Closes #<number>`).

## Commit messages

- Use the imperative mood: "Add dark mode toggle", not "Added dark mode toggle".
- Keep the subject under about 72 characters; explain the why in the body when it isn't obvious.

## Code style

- TypeScript and React function components.
- Put page content in `src/data/profile.ts` rather than hard-coding it in components.
- Use the CSS custom properties in `src/index.css` for colors so light and dark themes keep working.

## Secrets

Never commit `.env` or any tokens. Use `.env.example` to document new variables with placeholder values.
