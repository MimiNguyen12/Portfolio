"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type {
  PortfolioEntry,
  PortfolioEntryType,
  PortfolioSection,
} from "@/lib/supabase/types";
import { createClient } from "@/lib/supabase/client";

type EntryDraft = Omit<
  PortfolioEntry,
  "id" | "created_at" | "updated_at"
>;

const newEntry: EntryDraft = {
  section: "architecture",
  entry_type: "project",
  title: "",
  summary: "",
  body: "",
  image_url: null,
  image_credit: null,
  image_source_url: null,
  display_order: 0,
  is_published: false,
};

const sections: { value: PortfolioSection; label: string }[] = [
  { value: "architecture", label: "Architecture" },
  { value: "personal", label: "Personal life & journal" },
  { value: "social", label: "Social updates" },
];

const entryTypes: { value: PortfolioEntryType; label: string }[] = [
  { value: "project", label: "Project" },
  { value: "concept", label: "Design concept" },
  { value: "sketch", label: "Sketch" },
  { value: "model", label: "3D model" },
  { value: "progress", label: "Progress update" },
  { value: "post", label: "Blog post" },
  { value: "update", label: "Activity update" },
  { value: "photo", label: "Photo" },
];

function getStoragePath(imageUrl: string | null) {
  if (!imageUrl) {
    return null;
  }
  const marker = "/storage/v1/object/public/portfolio-media/";
  const markerIndex = imageUrl.indexOf(marker);
  return markerIndex < 0
    ? null
    : decodeURIComponent(imageUrl.slice(markerIndex + marker.length));
}

export default function ContentManager({
  initialEntries,
}: {
  initialEntries: PortfolioEntry[];
}) {
  const [entries, setEntries] = useState(initialEntries);
  const [draft, setDraft] = useState<EntryDraft>(newEntry);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function startEditing(entry: PortfolioEntry) {
    setDraft({
      section: entry.section,
      entry_type: entry.entry_type,
      title: entry.title,
      summary: entry.summary,
      body: entry.body,
      image_url: entry.image_url,
      image_credit: entry.image_credit,
      image_source_url: entry.image_source_url,
      display_order: entry.display_order,
      is_published: entry.is_published,
    });
    setEditingId(entry.id);
    setNotice("");
    setErrorMessage("");
  }

  function resetForm() {
    setDraft(newEntry);
    setEditingId(null);
    setNotice("");
    setErrorMessage("");
  }

  async function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setErrorMessage("Choose a JPG, PNG, WebP, or GIF image under 5 MB.");
      return;
    }

    setIsUploading(true);
    setErrorMessage("");
    const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const path = `${crypto.randomUUID()}.${extension}`;
    const supabase = createClient();
    const { error } = await supabase.storage
      .from("portfolio-media")
      .upload(path, file, { cacheControl: "3600", contentType: file.type });

    setIsUploading(false);
    if (error) {
      setErrorMessage(error.message);
      return;
    }

    const { data } = supabase.storage.from("portfolio-media").getPublicUrl(path);
    setDraft((current) => ({ ...current, image_url: data.publicUrl }));
    setNotice("Image uploaded. Save the entry to publish it.");
  }

  async function saveEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setNotice("");
    setErrorMessage("");
    const supabase = createClient();
    const values = {
      ...draft,
      title: draft.title.trim(),
      summary: draft.summary.trim(),
      body: draft.body.trim(),
      image_url: draft.image_url?.trim() || null,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await supabase
          .from("portfolio_entries")
          .update(values)
          .eq("id", editingId)
          .select("*")
          .single()
      : await supabase
          .from("portfolio_entries")
          .insert(values)
          .select("*")
          .single();

    setIsSaving(false);
    if (result.error) {
      setErrorMessage(result.error.message);
      return;
    }

    setEntries((current) => {
      const next = editingId
        ? current.map((entry) => (entry.id === editingId ? result.data : entry))
        : [result.data, ...current];
      return next.sort(
        (left, right) =>
          left.display_order - right.display_order ||
          right.created_at.localeCompare(left.created_at),
      );
    });
    setNotice(editingId ? "Entry updated." : "Entry created.");
    setDraft(newEntry);
    setEditingId(null);
  }

  async function deleteEntry(entry: PortfolioEntry) {
    if (!window.confirm(`Delete “${entry.title}”? This cannot be undone.`)) {
      return;
    }

    setErrorMessage("");
    setNotice("");
    const supabase = createClient();
    const { error } = await supabase
      .from("portfolio_entries")
      .delete()
      .eq("id", entry.id);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setEntries((current) => current.filter((item) => item.id !== entry.id));
    const storagePath = getStoragePath(entry.image_url);
    if (storagePath) {
      const { error: storageError } = await supabase.storage
        .from("portfolio-media")
        .remove([storagePath]);
      if (storageError) {
        setErrorMessage(
          `Entry deleted, but its image could not be removed: ${storageError.message}`,
        );
        return;
      }
    }
    setNotice("Entry deleted.");
  }

  return (
    <div className="cms-layout">
      <section>
        <div className="admin-section-heading">
          <p className="eyebrow">{editingId ? "Edit entry" : "Create something new"}</p>
          <h2>{editingId ? "Update content" : "Add to the portfolio"}</h2>
        </div>
        <form className="cms-form" onSubmit={saveEntry}>
          <div className="form-grid">
            <label>
              Section
              <select
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    section: event.target.value as PortfolioSection,
                  }))
                }
                value={draft.section}
              >
                {sections.map((section) => (
                  <option key={section.value} value={section.value}>
                    {section.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Content type
              <select
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    entry_type: event.target.value as PortfolioEntryType,
                  }))
                }
                value={draft.entry_type}
              >
                {entryTypes.map((entryType) => (
                  <option key={entryType.value} value={entryType.value}>
                    {entryType.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Title
            <input
              maxLength={140}
              onChange={(event) =>
                setDraft((current) => ({ ...current, title: event.target.value }))
              }
              required
              value={draft.title}
            />
          </label>
          <label>
            Short description
            <textarea
              maxLength={400}
              onChange={(event) =>
                setDraft((current) => ({ ...current, summary: event.target.value }))
              }
              rows={2}
              value={draft.summary}
            />
          </label>
          <label>
            Story or activity details
            <textarea
              maxLength={12000}
              onChange={(event) =>
                setDraft((current) => ({ ...current, body: event.target.value }))
              }
              rows={6}
              value={draft.body}
            />
          </label>
          <label>
            Cover image
            <input
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={uploadImage}
              type="file"
            />
          </label>
          {draft.image_url && (
            <div className="image-preview">
              {/* The URL is sourced from the admin-only upload flow or an explicitly entered URL. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Selected cover" src={draft.image_url} />
              <button
                className="text-button"
                onClick={() =>
                  setDraft((current) => ({ ...current, image_url: null }))
                }
                type="button"
              >
                Remove image
              </button>
            </div>
          )}
          <label className="cms-image-url">
            Or use an existing image URL
            <input
              onChange={(event) =>
                setDraft((current) => ({
                  ...current,
                  image_url: event.target.value || null,
                }))
              }
              type="url"
              value={draft.image_url ?? ""}
            />
          </label>
          <div className="form-grid">
            <label>
              Photo credit
              <input
                maxLength={180}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    image_credit: event.target.value || null,
                  }))
                }
                placeholder="Photographer · license"
                value={draft.image_credit ?? ""}
              />
            </label>
            <label>
              Photo source page
              <input
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    image_source_url: event.target.value || null,
                  }))
                }
                placeholder="https://…"
                type="url"
                value={draft.image_source_url ?? ""}
              />
            </label>
          </div>
          <div className="form-grid">
            <label>
              Display order
              <input
                max={9999}
                min={0}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    display_order: Number(event.target.value),
                  }))
                }
                type="number"
                value={draft.display_order}
              />
            </label>
            <label className="checkbox-label">
              <input
                checked={draft.is_published}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    is_published: event.target.checked,
                  }))
                }
                type="checkbox"
              />
              Publish this entry
            </label>
          </div>
          <div className="form-footer">
            <div aria-live="polite">
              {errorMessage && <p className="form-error">{errorMessage}</p>}
              {notice && <p className="form-success">{notice}</p>}
            </div>
            <div className="button-row">
              {editingId && (
                <button className="button button-light" onClick={resetForm} type="button">
                  Cancel
                </button>
              )}
              <button
                className="button button-dark"
                disabled={isSaving || isUploading}
                type="submit"
              >
                {isUploading ? "Uploading..." : isSaving ? "Saving..." : "Save entry"}
              </button>
            </div>
          </div>
        </form>
      </section>

      <section className="cms-entry-list">
        <div className="admin-section-heading">
          <p className="eyebrow">Manage your work</p>
          <h2>All entries <span className="count-badge">{entries.length}</span></h2>
        </div>
        {entries.length === 0 ? (
          <p className="empty-state">Your content will appear here as you add it.</p>
        ) : (
          entries.map((entry) => (
            <article className="cms-entry" key={entry.id}>
              <div>
                <p className="cms-entry-meta">
                  {entry.section} · {entry.entry_type} ·{" "}
                  {entry.is_published ? "Published" : "Draft"}
                </p>
                <h3>{entry.title}</h3>
                {entry.summary && <p>{entry.summary}</p>}
              </div>
              <div className="button-row">
                <button
                  className="button button-light"
                  onClick={() => startEditing(entry)}
                  type="button"
                >
                  Edit
                </button>
                <button
                  className="button button-danger"
                  onClick={() => void deleteEntry(entry)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
