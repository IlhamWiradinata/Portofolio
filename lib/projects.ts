import type { RowDataPacket } from "mysql2";
import { getPool } from "./db";
import { projects as fallbackProjects } from "./projects-data";

export type Screenshot = { src: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  year: string;
  kind: string;
  summary: string;
  description: string[];
  features: string[];
  stack: string[];
  screenshots: Screenshot[];
  demo?: string;
};

// Data cadangan, tetap diekspor supaya import lama (`import { projects }`) tidak rusak.
export const projects: Project[] = fallbackProjects;

// Kolom JSON bisa datang sebagai string (MariaDB/XAMPP) atau sudah berupa objek (MySQL 8).
function parseJson<T>(value: unknown, fallback: T): T {
  if (value == null) return fallback;
  if (typeof value !== "string") return value as T;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function toProject(row: RowDataPacket): Project {
  return {
    slug: row.slug,
    name: row.name,
    year: row.year,
    kind: row.kind,
    summary: row.summary,
    description: parseJson<string[]>(row.description, []),
    features: parseJson<string[]>(row.features, []),
    stack: parseJson<string[]>(row.stack, []),
    screenshots: parseJson<Screenshot[]>(row.screenshots, []),
    ...(row.demo ? { demo: row.demo as string } : {}),
  };
}

export async function getProjects(): Promise<Project[]> {
  const pool = getPool();
  if (!pool) return fallbackProjects;
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM projects ORDER BY sort_order ASC, id ASC",
    );
    return rows.length ? rows.map(toProject) : fallbackProjects;
  } catch (err) {
    console.error("Gagal membaca proyek dari MySQL, memakai data cadangan:", err);
    return fallbackProjects;
  }
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const all = await getProjects();
  return all.find((p) => p.slug === slug);
}
