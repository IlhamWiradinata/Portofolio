import { createPool, type Pool } from "mysql2/promise";

declare global {
  // eslint-disable-next-line no-var
  var __portfolioPool: Pool | undefined;
}

// Mengembalikan null kalau DB_HOST belum diisi, supaya website tetap jalan memakai data cadangan.
export function getPool(): Pool | null {
  if (!process.env.DB_HOST) return null;
  if (!globalThis.__portfolioPool) {
    globalThis.__portfolioPool = createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      charset: "utf8mb4",
      ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
    });
  }
  return globalThis.__portfolioPool;
}
