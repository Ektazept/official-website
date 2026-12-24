## Database routing

Use Supabase PostgreSQL (`DATABASE_URL`) for all database-backed features, including CRM, except the contact messages shown at `/admin`.

Keep the entire contact message flow on MongoDB (`MONGODB_URI`) through `lib/mongodb.ts` and `models/ContactMessage.ts`. This includes submissions to `/api/contact`, inbox reads at `/admin`, and deletes at `/api/admin/messages/[id]`. Do not mirror these messages to Supabase or use it as a fallback.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
