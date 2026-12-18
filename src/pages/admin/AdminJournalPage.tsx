import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import {
  fetchAllJournalAdmin,
  saveJournalArticleAdmin,
  deleteJournalArticleAdmin,
  uploadMediaFile,
} from '../../services/cmsService';
import { JournalArticle, JOURNAL_CATEGORIES, JournalCategory } from '../../types';
import { useStudioData } from '../../hooks/useStudioData';
import { slugify } from '../../utils/validation';

const EMPTY_ARTICLE: Omit<JournalArticle, 'createdAt' | 'updatedAt'> = {
  id: '',
  title: '',
  slug: '',
  category: 'Architecture',
  excerpt: '',
  content: '',
  coverImage: '/src/assets/likah/03-0-1.jpg',
  authorName: 'LIKAH Design Studio',
  published: false,
  publishedAt: new Date().toISOString().slice(0, 10),
  seoTitle: '',
  seoDescription: '',
};

export const AdminJournalPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [articles, setArticles] = useState<JournalArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Omit<JournalArticle, 'createdAt' | 'updatedAt'> | null>(
    null
  );
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadArticles = async () => {
    setLoading(true);
    try {
      setArticles(await fetchAllJournalAdmin());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadArticles();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    try {
      const url = await uploadMediaFile(file, 'journal');
      setEditing({ ...editing, coverImage: url });
      setFeedback('Cover image uploaded.');
    } catch {
      setFeedback('Upload failed; enter an image URL directly.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback(null);
    try {
      await saveJournalArticleAdmin(
        {
          ...editing,
          slug: slugify(editing.slug || editing.title),
        },
        isNew
      );
      await Promise.all([loadArticles(), refreshStudioData()]);
      setEditing(null);
      setFeedback('Article saved.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to save article.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between border-b border-[#E8E3DA] pb-6">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Editorial CMS</p>
          <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Journal</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsNew(true);
            setEditing({ ...EMPTY_ARTICLE });
          }}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </button>
      </div>

      {feedback && (
        <div className="p-4 bg-white border border-[#E8E3DA] text-sm">{feedback}</div>
      )}

      {editing && (
        <form onSubmit={handleSave} className="bg-white border border-[#E8E3DA] p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E8E3DA] pb-4">
            <h2 className="font-serif text-2xl">{isNew ? 'Write Article' : 'Edit Article'}</h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs uppercase tracking-[0.12em] text-[#252522]/60 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Article Title *"
              value={editing.title}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  title: e.target.value,
                  slug: isNew ? slugify(e.target.value) : editing.slug,
                })
              }
              className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
            <select
              value={editing.category}
              onChange={(e) =>
                setEditing({ ...editing, category: e.target.value as JournalCategory })
              }
              className="border border-[#D8D1C5] px-3 py-2.5 text-sm bg-white"
            >
              {JOURNAL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Author Attribution"
              value={editing.authorName}
              onChange={(e) => setEditing({ ...editing, authorName: e.target.value })}
              className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
            <input
              type="date"
              value={editing.publishedAt}
              onChange={(e) => setEditing({ ...editing, publishedAt: e.target.value })}
              className="border border-[#D8D1C5] px-3 py-2.5 text-sm tabular-nums"
            />
          </div>

          <textarea
            required
            rows={2}
            placeholder="Editorial Excerpt *"
            value={editing.excerpt}
            onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
            className="w-full border border-[#D8D1C5] p-3 text-sm"
          />

          <textarea
            required
            rows={8}
            placeholder="Article Body (separate paragraphs with blank lines) *"
            value={editing.content}
            onChange={(e) => setEditing({ ...editing, content: e.target.value })}
            className="w-full border border-[#D8D1C5] p-3 text-sm"
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              placeholder="Cover Image URL"
              value={editing.coverImage}
              onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
              className="flex-1 border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
            <label className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#252522] text-xs uppercase tracking-[0.12em] cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>Publish immediately</span>
            </label>
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Article'}
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-[#E8E3DA] divide-y divide-[#E8E3DA]">
        {loading ? (
          <p className="p-8 text-sm text-[#252522]/60">Loading journal...</p>
        ) : articles.length === 0 ? (
          <p className="p-8 text-sm text-[#252522]/60">No articles stored in Firestore yet.</p>
        ) : (
          articles.map((art) => (
            <div key={art.id} className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-serif text-xl text-[#252522] truncate">{art.title}</p>
                <p className="text-xs text-[#252522]/60">
                  {art.category} · {art.publishedAt} · {art.published ? 'Published' : 'Draft'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setIsNew(false);
                    setEditing({ ...art });
                  }}
                  className="p-2 border border-[#E8E3DA] cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void deleteJournalArticleAdmin(art.id).then(() =>
                      Promise.all([loadArticles(), refreshStudioData()])
                    )
                  }
                  className="p-2 border border-[#E8E3DA] text-[#8A4A36] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
