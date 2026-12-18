import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import {
  fetchAllServicesAdmin,
  saveServiceAdmin,
  deleteServiceAdmin,
  uploadMediaFile,
} from '../../services/cmsService';
import { Service } from '../../types';
import { useStudioData } from '../../hooks/useStudioData';
import { slugify } from '../../utils/validation';

const EMPTY_SERVICE: Omit<Service, 'createdAt' | 'updatedAt'> = {
  id: '',
  title: '',
  slug: '',
  number: '01',
  summary: '',
  description: '',
  deliverables: [],
  coverImage: '/src/assets/likah/03-0-1.jpg',
  secondaryImage: '',
  published: true,
  order: 1,
  seoTitle: '',
  seoDescription: '',
};

export const AdminServicesPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Omit<Service, 'createdAt' | 'updatedAt'> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deliverablesText, setDeliverablesText] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadServices = async () => {
    setLoading(true);
    try {
      setServices(await fetchAllServicesAdmin());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);

  const startNew = () => {
    setIsNew(true);
    setEditing({
      ...EMPTY_SERVICE,
      number: String(services.length + 1).padStart(2, '0'),
      order: services.length + 1,
    });
    setDeliverablesText('');
    setFeedback(null);
  };

  const startEdit = (service: Service) => {
    setIsNew(false);
    setEditing({ ...service });
    setDeliverablesText((service.deliverables || []).join('\n'));
    setFeedback(null);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    try {
      const url = await uploadMediaFile(file, 'services');
      setEditing({ ...editing, coverImage: url });
      setFeedback('Service image uploaded.');
    } catch {
      setFeedback('Upload failed; enter an image URL directly.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const deliverables = deliverablesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveServiceAdmin(
        {
          ...editing,
          slug: slugify(editing.slug || editing.title),
          deliverables,
        },
        isNew
      );
      await Promise.all([loadServices(), refreshStudioData()]);
      setEditing(null);
      setFeedback('Service saved to Firestore.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to save service.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between border-b border-[#E8E3DA] pb-6">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Expertise CMS</p>
          <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Services</h1>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {feedback && (
        <div className="p-4 bg-white border border-[#E8E3DA] text-sm">{feedback}</div>
      )}

      {editing && (
        <form onSubmit={handleSave} className="bg-white border border-[#E8E3DA] p-6 md:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E8E3DA] pb-4">
            <h2 className="font-serif text-2xl">{isNew ? 'New Service' : `Edit ${editing.title}`}</h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs uppercase tracking-[0.12em] text-[#252522]/60 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="space-y-1">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Title *</span>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: e.target.value,
                    slug: isNew ? slugify(e.target.value) : editing.slug,
                  })
                }
                className="w-full border border-[#D8D1C5] px-3 py-2 text-sm"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Number</span>
              <input
                type="text"
                value={editing.number}
                onChange={(e) => setEditing({ ...editing, number: e.target.value })}
                className="w-full border border-[#D8D1C5] px-3 py-2 text-sm tabular-nums"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Order</span>
              <input
                type="number"
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="w-full border border-[#D8D1C5] px-3 py-2 text-sm tabular-nums"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Summary *</span>
            <textarea
              required
              rows={2}
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className="w-full border border-[#D8D1C5] p-3 text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
              Full Description *
            </span>
            <textarea
              required
              rows={4}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full border border-[#D8D1C5] p-3 text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
              Deliverables (one per line)
            </span>
            <textarea
              rows={4}
              value={deliverablesText}
              onChange={(e) => setDeliverablesText(e.target.value)}
              className="w-full border border-[#D8D1C5] p-3 text-sm"
            />
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={editing.coverImage}
              onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
              className="flex-1 border border-[#D8D1C5] px-3 py-2 text-sm"
              placeholder="Cover Image URL"
            />
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-[#252522] text-xs uppercase tracking-[0.12em] cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-7 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save Service'}
          </button>
        </form>
      )}

      <div className="bg-white border border-[#E8E3DA] divide-y divide-[#E8E3DA]">
        {loading ? (
          <p className="p-8 text-sm text-[#252522]/60">Loading services...</p>
        ) : services.length === 0 ? (
          <p className="p-8 text-sm text-[#252522]/60">
            No services in Firestore yet. Initialize defaults from the Dashboard or add one above.
          </p>
        ) : (
          services.map((service) => (
            <div key={service.id} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={service.coverImage}
                  alt={service.title}
                  className="w-16 h-12 object-cover bg-[#E8E3DA] shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-serif text-xl text-[#252522]">
                    {service.number}. {service.title}
                  </p>
                  <p className="text-xs text-[#252522]/60 truncate">{service.summary}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(service)}
                  className="p-2 border border-[#E8E3DA] text-[#252522]/70 hover:text-[#252522] cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void deleteServiceAdmin(service.id).then(() =>
                      Promise.all([loadServices(), refreshStudioData()])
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
