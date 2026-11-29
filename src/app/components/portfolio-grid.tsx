import Image from "next/image";
import type { PortfolioEntry } from "@/lib/supabase/types";

type PortfolioGridProps = {
  entries: PortfolioEntry[];
  emptyMessage: string;
};

export default function PortfolioGrid({
  entries,
  emptyMessage,
}: PortfolioGridProps) {
  if (entries.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>;
  }

  return (
    <div className="portfolio-grid">
      {entries.map((entry) => (
        <article className="portfolio-card" key={entry.id}>
          {entry.image_url && (
            <Image
              alt={entry.title}
              className="portfolio-card-image"
              height={540}
              src={entry.image_url}
              unoptimized
              width={720}
            />
          )}
          {entry.image_credit && (
            <p className="portfolio-image-credit">
              {entry.image_source_url ? (
                <a
                  href={entry.image_source_url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {entry.image_credit} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                entry.image_credit
              )}
            </p>
          )}
          <div className="portfolio-card-copy">
            <div className="portfolio-card-meta">
              <span>{entry.entry_type}</span>
              <time dateTime={entry.created_at}>
                {new Date(entry.created_at).toLocaleDateString("en", {
                  month: "short",
                  year: "numeric",
                })}
              </time>
            </div>
            <h3>{entry.title}</h3>
            {entry.summary && <p className="portfolio-card-summary">{entry.summary}</p>}
            {entry.body && <p className="portfolio-card-body">{entry.body}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
