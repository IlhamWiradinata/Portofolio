# Cara pasang

1. Salin isi folder ini ke project portofolio (timpa kalau diminta):
   - components/Projects.tsx dan components/projects.css -> taruh sejajar dengan Projects.tsx lamamu
   - lib/db.ts, lib/projects.ts, lib/projects-data.ts   -> folder lib
   - public/proyek/...                                    -> folder public
   - db/schema.sql, .env.local.example                    -> root project
2. npm install mysql2
3. Buat database kosong (mis. "portofolio") di phpMyAdmin, lalu import db/schema.sql.
4. Salin .env.local.example jadi .env.local dan isi sesuai database.
5. Di halaman yang memakai <Projects />:
     import { getProjects } from "@/lib/projects";
     export const revalidate = 60;
     export default async function Home() {
       const projects = await getProjects();
       ...
       <Projects projects={projects} />
6. Di halaman detail (app/proyek/[slug]/page.tsx): ganti pencarian dari array `projects`
   dengan `const project = await getProject(slug);` dan generateStaticParams dengan getProjects().
7. npm run dev
