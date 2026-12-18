import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  fetchAllTestimonialsAdmin,
  saveTestimonialAdmin,
  deleteTestimonialAdmin,
} from '../../services/cmsService';
import { Testimonial } from '../../types';
import { useStudioData } from '../../hooks/useStudioData';

export const AdminTestimonialsPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [clientName, setClientName] = useState('');
  const [projectRef, setProjectRef] = useState('');
  const [location, setLocation] = useState('Kerala, India');
  const [quote, setQuote] = useState('');
  const [published, setPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      setItems(await fetchAllTestimonialsAdmin());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveTestimonialAdmin(
        {
          id: '',
          clientName,
          projectRef,
          location,
          quote,
          published,
          order: items.length + 1,
        },
        true
      );
      setClientName('');
      setProjectRef('');
      setQuote('');
      await Promise.all([load(), refreshStudioData()]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E8E3DA] pb-6">
        <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Verified Client Voices</p>
        <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Testimonials</h1>
      </div>

      <form onSubmit={handleAdd} className="bg-white border border-[#E8E3DA] p-6 space-y-4">
        <h2 className="font-serif text-2xl">Add Verified Testimonial</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Client Name *"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Project Reference"
            value={projectRef}
            onChange={(e) => setProjectRef(e.target.value)}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border border-[#D8D1C5] px-3 py-2.5 text-sm"
          />
        </div>
        <textarea
          required
          rows={3}
          placeholder="Client Quote *"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="w-full border border-[#D8D1C5] p-3 text-sm"
        />
        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
            />
            <span>Display on website</span>
          </label>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Add Testimonial'}</span>
          </button>
        </div>
      </form>

      <div className="bg-white border border-[#E8E3DA] divide-y divide-[#E8E3DA]">
        {loading ? (
          <p className="p-8 text-sm text-[#252522]/60">Loading testimonials...</p>
        ) : items.length === 0 ? (
          <p className="p-8 text-sm text-[#252522]/60">
            No client testimonials published yet. Add verified client reflections above.
          </p>
        ) : (
          items.map((t) => (
            <div key={t.id} className="p-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-serif text-xl text-[#252522]">“{t.quote}”</p>
                <p className="text-xs text-[#252522]/60">
                  {t.clientName} {t.projectRef ? `· ${t.projectRef}` : ''} · {t.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  void deleteTestimonialAdmin(t.id).then(() =>
                    Promise.all([load(), refreshStudioData()])
                  )
                }
                className="p-2 text-[#8A4A36] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
