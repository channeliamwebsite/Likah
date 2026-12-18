import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { fetchStudioSettings, saveStudioSettingsAdmin } from '../../services/cmsService';
import { StudioSettings } from '../../types';
import { DEFAULT_STUDIO_SETTINGS } from '../../data/likahSeedData';
import { useStudioData } from '../../hooks/useStudioData';

export const AdminSettingsPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [form, setForm] = useState<StudioSettings>(DEFAULT_STUDIO_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    void fetchStudioSettings().then(setForm);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await saveStudioSettingsAdmin(form);
      await refreshStudioData();
      setFeedback('Studio settings saved to Firestore.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E8E3DA] pb-6">
        <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Configuration</p>
        <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Studio Settings</h1>
      </div>

      {feedback && (
        <div className="p-4 bg-white border border-[#E8E3DA] text-sm">{feedback}</div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-[#E8E3DA] p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Studio Name</span>
            <input
              type="text"
              required
              value={form.studioName}
              onChange={(e) => setForm({ ...form, studioName: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Tagline</span>
            <input
              type="text"
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5 md:col-span-2">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Studio Address</span>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Primary Phone</span>
            <input
              type="text"
              required
              value={form.primaryPhone}
              onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Secondary Phone</span>
            <input
              type="text"
              value={form.secondaryPhone}
              onChange={(e) => setForm({ ...form, secondaryPhone: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Office Hours</span>
            <input
              type="text"
              required
              value={form.officeHours}
              onChange={(e) => setForm({ ...form, officeHours: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">WhatsApp Number (digits)</span>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">Instagram URL</span>
            <input
              type="url"
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">LinkedIn URL</span>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
          <label className="space-y-1.5 md:col-span-2">
            <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
              Google Analytics 4 Measurement ID (e.g., G-XXXXXXXXXX)
            </span>
            <input
              type="text"
              placeholder="G-XXXXXXXXXX"
              value={form.gaMeasurementId}
              onChange={(e) => setForm({ ...form, gaMeasurementId: e.target.value })}
              className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Studio Settings'}</span>
        </button>
      </form>
    </div>
  );
};
