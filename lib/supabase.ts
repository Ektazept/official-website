import postgres from 'postgres';

const db = globalThis as typeof globalThis & { supabaseSql?: ReturnType<typeof postgres> };

export function getSupabaseSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('Missing DATABASE_URL');
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname);
  return db.supabaseSql ??= postgres(url, {
    ssl: local ? false : { rejectUnauthorized: true },
    prepare: false,
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
  });
}
