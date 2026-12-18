import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Pencil, Upload, Eye, EyeOff } from 'lucide-react';
import {
  fetchAllProjectsAdmin,
  saveProjectAdmin,
  deleteProjectAdmin,
  uploadMediaFile,
} from '../../services/cmsService';
import { Project, PROJECT_CATEGORIES, ProjectCategory } from '../../types';
import { useStudioData } from '../../hooks/useStudioData';
import { slugify } from '../../utils/validation';

const EMPTY_PROJECT: Omit<Project, 'createdAt' | 'updatedAt'> = {
  id: '',
  title: '',
  slug: '',
  category: 'Architecture',
  location: 'Kerala, India',
  year: '',
  scope: '',
  description: '',
  concept: '',
  coverImage: '/src/assets/likah/10-surumi-21-48cebdc.jpg',
  galleryImages: [],
  aspectRatio: 'landscape',
  featured: true,
  published: true,
  order: 10,
  seoTitle: '',
  seoDescription: '',
};

export const AdminProjectsPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Omit<Project, 'createdAt' | 'updatedAt'> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [galleryInput, setGalleryInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadProjects = async () => {
    setLoading(true);
    try {
      setProjects(await fetchAllProjectsAdmin());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProjects();
  }, []);

  const startNew = () => {
    setIsNew(true);
    setEditing({ ...EMPTY_PROJECT, order: projects.length + 1 });
    setGalleryInput('');
    setFeedback(null);
  };

  const startEdit = (project: Project) => {
    setIsNew(false);
    setEditing({ ...project });
    setGalleryInput((project.galleryImages || []).join('\n'));
    setFeedback(null);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    setFeedback(null);
    try {
      const url = await uploadMediaFile(file, 'projects');
      setEditing({ ...editing, coverImage: url });
      setFeedback('Cover photograph uploaded to Firebase Storage.');
    } catch {
      setFeedback('Upload unavailable in this storage bucket; paste a hosted or local asset URL instead.');
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !editing) return;
    setUploading(true);
    setFeedback(null);
    try {
      const urls = await Promise.all(files.map((f) => uploadMediaFile(f, 'projects')));
      const merged = [...galleryInput.split('\n').map((s) => s.trim()).filter(Boolean), ...urls];
      setGalleryInput(merged.join('\n'));
      setFeedback(`Uploaded ${urls.length} gallery photograph(s).`);
    } catch {
      setFeedback('Storage upload failed; you can enter image URLs directly (one per line).');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback(null);
    try {
      const galleryImages = galleryInput
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveProjectAdmin(
        {
          ...editing,
          slug: slugify(editing.slug || editing.title),
          galleryImages,
        },
        isNew
      );
      await Promise.all([loadProjects(), refreshStudioData()]);
      setEditing(null);
      setFeedback('Project saved to Firestore.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteProjectAdmin(id);
    await Promise.all([loadProjects(), refreshStudioData()]);
    setFeedback('Project removed.');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E8E3DA] pb-6">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Portfolio CMS</p>
          <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Projects</h1>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {feedback && (
        <div className="p-4 bg-white border border-[#E8E3DA] text-sm text-[#252522]">
          {feedback}
        </div>
      )}

      {editing && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#E8E3DA] p-6 md:p-8 space-y-6"
        >
          <div className="flex items-center justify-between border-b border-[#E8E3DA] pb-4">
            <h2 className="font-serif text-2xl text-[#252522]">
              {isNew ? 'New Architectural Project' : `Edit: ${editing.title}`}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs tracking-[0.14em] uppercase text-[#252522]/60 hover:text-[#252522] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Title *</span>
              <input
                type="text"
                required
                maxLength={160}
                value={editing.title}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: e.target.value,
                    slug: isNew ? slugify(e.target.value) : editing.slug,
                  })
                }
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">URL Slug *</span>
              <input
                type="text"
                required
                maxLength={128}
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Category</span>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as ProjectCategory })
                }
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm bg-white"
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Location</span>
              <input
                type="text"
                maxLength={120}
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Scope</span>
              <input
                type="text"
                maxLength={200}
                value={editing.scope || ''}
                onChange={(e) => setEditing({ ...editing, scope: e.target.value })}
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Display Order</span>
              <input
                type="number"
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm tabular-nums"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
              Project Description *
            </span>
            <textarea
              required
              rows={3}
              maxLength={4000}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full border border-[#D8D1C5] p-3 text-sm"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
              Design Concept
            </span>
            <textarea
              rows={3}
              maxLength={4000}
              value={editing.concept}
              onChange={(e) => setEditing({ ...editing, concept: e.target.value })}
              className="w-full border border-[#D8D1C5] p-3 text-sm"
            />
          </label>

          {/* Cover Image */}
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70 block">
              Cover Photograph *
            </span>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={editing.coverImage}
                onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
                className="flex-1 border border-[#D8D1C5] px-3 py-2.5 text-sm"
                placeholder="/src/assets/likah/... or https://..."
              />
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#252522] text-xs uppercase tracking-[0.12em] cursor-pointer hover:bg-[#252522] hover:text-white transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Multiple Gallery Images */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
                Gallery Image URLs (one per line, max 20)
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#A58B6B] hover:text-[#252522] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Multiple</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryUpload}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={4}
              value={galleryInput}
              onChange={(e) => setGalleryInput(e.target.value)}
              className="w-full border border-[#D8D1C5] p-3 text-xs font-mono"
              placeholder="/src/assets/likah/10-surumi-21-48cebdc.jpg"
            />
          </div>

          {/* SEO Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#E8E3DA]">
            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">SEO Title</span>
              <input
                type="text"
                maxLength={160}
                value={editing.seoTitle || ''}
                onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
                SEO Description
              </span>
              <input
                type="text"
                maxLength={320}
                value={editing.seoDescription || ''}
                onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>Published on website</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>Featured on homepage</span>
            </label>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-7 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      )}

      {/* Projects Table */}
      <div className="bg-white border border-[#E8E3DA]">
        {loading ? (
          <p className="p-8 text-sm text-[#252522]/60">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="font-serif text-2xl text-[#252522]">No projects stored in Firestore yet.</p>
            <p className="text-xs text-[#252522]/60">
              Click “Add Project” above or initialize LIKAH seed data from the Dashboard.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E8E3DA]">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={proj.coverImage}
                    alt={proj.title}
                    className="w-20 h-14 object-cover bg-[#E8E3DA] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-xl text-[#252522] truncate">{proj.title}</p>
                    <p className="text-xs text-[#252522]/60">
                      {proj.category} · {proj.location} ·{' '}
                      <span className={proj.published ? 'text-[#252522]' : 'text-[#A58B6B]'}>
                        {proj.published ? 'Published' : 'Draft'}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      void saveProjectAdmin({ ...proj, published: !proj.published }, false).then(
                        () => Promise.all([loadProjects(), refreshStudioData()])
                      )
                    }
                    title={proj.published ? 'Unpublish' : 'Publish'}
                    className="p-2 border border-[#E8E3DA] text-[#252522]/70 hover:text-[#252522] cursor-pointer"
                  >
                    {proj.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(proj)}
                    className="p-2 border border-[#E8E3DA] text-[#252522]/70 hover:text-[#252522] cursor-pointer"
                    aria-label={`Edit ${proj.title}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(proj.id)}
                    className="p-2 border border-[#E8E3DA] text-[#8A4A36] hover:bg-[#FAF4F2] cursor-pointer"
                    aria-label={`Delete ${proj.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
