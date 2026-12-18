import React, { useEffect, useState } from 'react';
import { Trash2, Save } from 'lucide-react';
import {
  fetchAllEnquiriesAdmin,
  updateEnquiryAdmin,
  deleteEnquiryAdmin,
} from '../../services/cmsService';
import { Enquiry, ENQUIRY_STATUSES, EnquiryStatus } from '../../types';
import { formatEditorialDate } from '../../utils/validation';

export const AdminEnquiriesPage: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>('new');
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const list = await fetchAllEnquiriesAdmin();
      setEnquiries(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0].id);
        setStatusDraft(list[0].status);
        setNotesDraft(list[0].notes || '');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selected = enquiries.find((e) => e.id === selectedId) || null;

  const selectEnquiry = (enq: Enquiry) => {
    setSelectedId(enq.id);
    setStatusDraft(enq.status);
    setNotesDraft(enq.notes || '');
    setFeedback(null);
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    setFeedback(null);
    try {
      await updateEnquiryAdmin(selected.id, statusDraft, notesDraft);
      await loadEnquiries();
      setFeedback('Enquiry status and internal notes updated.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to update enquiry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteEnquiryAdmin(id);
    setSelectedId(null);
    await loadEnquiries();
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#E8E3DA] pb-6">
        <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">Client Pipeline</p>
        <h1 className="font-serif text-4xl font-light text-[#252522] mt-1">Project Enquiries</h1>
      </div>

      {feedback && (
        <div className="p-4 bg-white border border-[#E8E3DA] text-sm">{feedback}</div>
      )}

      {loading ? (
        <p className="text-sm text-[#252522]/60">Loading enquiries...</p>
      ) : enquiries.length === 0 ? (
        <div className="bg-white border border-[#E8E3DA] p-12 text-center space-y-2">
          <p className="font-serif text-2xl text-[#252522]">No enquiries submitted yet.</p>
          <p className="text-xs text-[#252522]/60">
            New project enquiries submitted via /contact will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* List */}
          <div className="lg:col-span-5 bg-white border border-[#E8E3DA] divide-y divide-[#E8E3DA]">
            {enquiries.map((enq) => {
              const active = enq.id === selectedId;
              return (
                <button
                  key={enq.id}
                  type="button"
                  onClick={() => selectEnquiry(enq)}
                  className={`w-full text-left p-5 transition-colors cursor-pointer ${
                    active ? 'bg-[#F7F5F0]' : 'hover:bg-[#F7F5F0]/50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium text-sm text-[#252522]">{enq.name}</p>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#A58B6B]">
                      {enq.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#252522]/60 mt-1">
                    {enq.projectType} · {enq.location}
                  </p>
                  <p className="text-xs text-[#A99B89] mt-2 tabular-nums">
                    {formatEditorialDate(enq.createdAt) || 'Recent'}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Inspector */}
          {selected && (
            <div className="lg:col-span-7 bg-white border border-[#E8E3DA] p-6 md:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#E8E3DA] pb-5">
                <div>
                  <h2 className="font-serif text-3xl text-[#252522]">{selected.name}</h2>
                  <p className="text-xs text-[#252522]/65 mt-1">
                    {selected.email} {selected.phone ? `· ${selected.phone}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(selected.id)}
                  className="p-2 border border-[#E8E3DA] text-[#8A4A36] cursor-pointer"
                  aria-label="Delete enquiry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A99B89]">Discipline</p>
                  <p className="mt-1">{selected.projectType}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A99B89]">Budget</p>
                  <p className="mt-1">{selected.budget || 'Not specified'}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A99B89]">Location</p>
                  <p className="mt-1">{selected.location}</p>
                </div>
              </div>

              <div className="border-t border-[#E8E3DA] pt-5 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#A99B89]">
                  Client Brief
                </p>
                <p className="text-sm text-[#252522]/85 leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </p>
              </div>

              <div className="border-t border-[#E8E3DA] pt-5 space-y-4">
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
                    Enquiry Status
                  </span>
                  <select
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value as EnquiryStatus)}
                    className="w-full border border-[#D8D1C5] px-3 py-2.5 text-sm bg-white"
                  >
                    {ENQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#252522]/70">
                    Internal Studio Notes
                  </span>
                  <textarea
                    rows={4}
                    maxLength={2000}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Add consultation date, follow-up notes, or assigned architect..."
                    className="w-full border border-[#D8D1C5] p-3 text-sm"
                  />
                </label>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSave()}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.14em] uppercase hover:bg-[#A58B6B] cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Updating...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
