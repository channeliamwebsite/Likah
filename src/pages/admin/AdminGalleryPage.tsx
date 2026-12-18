import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import {
  fetchAllGalleryAdmin,
  saveGalleryItemAdmin,
  deleteGalleryItemAdmin,
  uploadMediaFile,
} from '../../services/cmsService';
import { GalleryItem, PROJECT_CATEGORIES, ProjectCategory } from '../../types';
import { useStudioData } from '../../hooks/useStudioData';

export const AdminGalleryPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [altText, setAltText] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Interior Design');
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [featured, setFeatured] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadGallery = async () => {
    setLoading(true);
    try {
      setItems(await fetchAllGalleryAdmin());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGallery();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadMediaFile(file, 'gallery');
      setImageUrl(url);
      setFeedback('Photograph uploaded to Firebase Storage.');
    } catch {
      setFeedback('Upload failed; enter an image URL directly.');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await saveGalleryItemAdmin(
        {
          id: '',
          title,
          imageUrl,
          altText: altText || title,
          category,
          orientation,
          featured,
          published: true,
          order: items.length + 1,
        },
        true
      );
      setTitle('');
      setImageUrl('');
      setAltText('');
      await Promise.all([loadGallery(), refreshStudioData()]);
      setFeedback('Photograph added to gallery.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to add photograph.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E8E3DA] pb-6">
        <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Media Archive</p>
        <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Gallery</h1>
      </div>

      {feedback && (
        <div className="p-4 bg-white border border-[#E8E3DA] text-sm">{feedback}</div>
      )}

      <form onSubmit={handleAdd} className="bg-white border border-[#E8E3DA] p-6 space-y-4">
        <h2 className="font-serif text-2xl">Add Photograph</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Descriptive Alt Text *"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm bg-white"
          >
            {PROJECT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value as 'landscape' | 'portrait')}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm bg-white"
          >
            <option value="landscape">Landscape</option>
            <option value="portrait">Portrait</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            placeholder="Image URL (/src/assets/likah/... or https://...)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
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
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            <span>Feature on homepage</span>
          </label>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? 'Adding...' : 'Add to Gallery'}</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-sm text-[#252522]/60">Loading gallery...</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="bg-white border border-[#E8E3DA] overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full aspect-[4/3] object-cover bg-[#E8E3DA]"
              />
              <div className="p-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-serif text-lg text-[#252522] truncate">{item.title}</p>
                  <p className="text-xs text-[#252522]/60">
                    {item.category} · {item.orientation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void deleteGalleryItemAdmin(item.id).then(() =>
                      Promise.all([loadGallery(), refreshStudioData()])
                    )
                  }
                  aria-label={`Delete ${item.title}`}
                  className="p-2 text-[#8A4A36] hover:bg-[#FAF4F2] cursor-pointer"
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
