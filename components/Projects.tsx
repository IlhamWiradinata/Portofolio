"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import "./projects.css";

const MAX_FILTERS = 8;

export default function Projects({ projects }: { projects: Project[] }) {
  const [tag, setTag] = useState("");

  // Teknologi yang paling sering dipakai ditaruh paling depan.
  const counts = new Map<string, number>();
  projects.forEach((p) => p.stack.forEach((s) => counts.set(s, (counts.get(s) ?? 0) + 1)));
  const tags = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, MAX_FILTERS)
    .map(([name, total]) => ({ name, total }));

  const showFilter = projects.length >= 3 && tags.length > 1;
  const visible = tag ? projects.filter((p) => p.stack.includes(tag)) : projects;

  return (
    <div className="pj-scope">
      {showFilter && (
        <div className="pj-filter" role="group" aria-label="Saring proyek berdasarkan teknologi">
          <button type="button" className="pj-pill" aria-pressed={tag === ""} onClick={() => setTag("")}>
            Semua <span className="pj-pill-count">{projects.length}</span>
          </button>
          {tags.map((t) => (
            <button
              key={t.name}
              type="button"
              className="pj-pill"
              aria-pressed={tag === t.name}
              onClick={() => setTag(t.name)}
            >
              {t.name} <span className="pj-pill-count">{t.total}</span>
            </button>
          ))}
        </div>
      )}

      <div className="pj-list">
        {visible.map((p, i) => {
          const first = p.screenshots[0];
          const second = p.screenshots[1];
          const featured = i === 0 && !tag && visible.length > 2;
          return (
            <article key={p.slug} className={featured ? "pj pj-featured" : "pj"}>
              <Link href={`/proyek/${p.slug}`} className="pj-media" tabIndex={-1} aria-hidden="true">
                {first ? (
                  <>
                    <Image
                      className="pj-shot pj-shot-a"
                      src={first.src}
                      alt=""
                      width={1280}
                      height={800}
                      sizes={featured ? "(max-width: 820px) 100vw, 700px" : "(max-width: 820px) 100vw, 480px"}
                      priority={i === 0}
                    />
                    {second && (
                      <Image
                        className="pj-shot pj-shot-b"
                        src={second.src}
                        alt=""
                        width={1280}
                        height={800}
                        sizes="(max-width: 820px) 100vw, 480px"
                      />
                    )}
                  </>
                ) : (
                  <span className="pj-empty">{p.kind}</span>
                )}
                {p.screenshots.length > 1 && (
                  <span className="pj-badge">{p.screenshots.length} tampilan</span>
                )}
              </Link>

              <div className="pj-body">
                <p className="pj-meta">
                  {p.kind}, {p.year}
                </p>
                <h3 className="pj-title">
                  <Link href={`/proyek/${p.slug}`}>{p.name}</Link>
                </h3>
                <p className="pj-summary">{p.summary}</p>
                <ul className="pj-chips">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p className="pj-actions">
                  <Link className="btn small" href={`/proyek/${p.slug}`}>
                    Lihat detail proyek
                  </Link>
                  {p.demo && (
                    <a className="btn small code" href={p.demo} target="_blank" rel="noopener noreferrer">
                      Buka demo
                    </a>
                  )}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && <p className="pj-none">Belum ada proyek dengan teknologi ini.</p>}
    </div>
  );
}
