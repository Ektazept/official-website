# CRM database

The initial migration creates an empty `crm` schema for customers, leads and deals.
It deliberately fails if that schema already exists. Compare the existing schema
with the migration before applying it to a previously migrated project.

From the repository root, link the Supabase CLI to the intended project with
`supabase link --project-ref <project-ref>`. Review `supabase db push --dry-run`
and apply the pending migrations with `supabase db push`.

Set the server's `DATABASE_URL` to the Supabase PostgreSQL URI in the deployment
environment and in `.env.local` for development. The tables have RLS enabled
without browser access policies. Use the database owner connection on the server.

Contact messages stay in MongoDB under `MONGODB_URI`. No message or demo records
are copied by this migration.
