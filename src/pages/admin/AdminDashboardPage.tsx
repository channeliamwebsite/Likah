import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Database, CheckCircle2 } from 'lucide-react';
import {
  fetchAllProjectsAdmin,
  fetchAllEnquiriesAdmin,
  fetchAllJournalAdmin,
  fetchAllGalleryAdmin,
  seedLikahContentToFirestore,
} from '../../services/cmsService';
import { Project, Enquiry } from '../../types';
import { useStudioData } from '../../hooks/useStudioData';
import { formatEditorialDate } from '../../utils/validation';

export const AdminDashboardPage: React.FC = () => {
  const { refreshStudioData } = useStudioData();
  const [projects, setProjects] = useState<Project[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [journalCount, setJournalCount] = useState(0);
  const [galleryCount, setGalleryCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [proj, enq, jour, gal] = await Promise.all([
        fetchAllProjectsAdmin(),
        fetchAllEnquiriesAdmin(),
        fetchAllJournalAdmin(),
        fetchAllGalleryAdmin(),
      ]);
      setProjects(proj);
      setEnquiries(enq);
      setJournalCount(jour.length);
      setGalleryCount(gal.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  const handleSeedDefaults = async () => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      const res = await seedLikahContentToFirestore();
      await Promise.all([loadDashboard(), refreshStudioData()]);
      setSeedMessage(
        `Synced ${res.projects} projects, ${res.services} services, ${res.gallery} gallery items, and ${res.journal} journal entries to Firestore.`
      );
    } catch (err) {
      setSeedMessage(err instanceof Error ? err.message : 'Unable to sync studio defaults.');
    } finally {
      setSeeding(false);
    }
  };

  const publishedProjects = projects.filter((p) => p.published).length;
  const draftProjects = projects.length - publishedProjects;
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E3DA] pb-8">
        <div className="space-y-2">
          <p className="text-xs tracking-[0.2em] uppercase text-[#A58B6B]">
            Studio Overview
          </p>
          <h1 className="font-serif text-4xl font-light text-[#252522]">
            Content &amp; Enquiries Dashboard
          </h1>
        </div>

        <button
          type="button"
          onClick={() => void handleSeedDefaults()}
          disabled={seeding}
          className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#252522] text-xs tracking-[0.14em] uppercase text-[#252522] hover:bg-[#252522] hover:text-[#F7F5F0] disabled:opacity-50 transition-colors cursor-pointer self-start md:self-auto"
        >
          <Database className="w-4 h-4" />
          <span>{seeding ? 'Syncing to Firestore...' : 'Initialize LIKAH Seed in Firestore'}</span>
        </button>
      </div>

      {seedMessage && (
        <div className="flex items-start gap-3 p-4 bg-white border border-[#E8E3DA] text-sm text-[#252522]">
          <CheckCircle2 className="w-4 h-4 text-[#A58B6B] mt-0.5 shrink-0" />
          <span>{seedMessage}</span>
        </div>
      )}

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-[#E8E3DA] p-6 space-y-2">
          <p className="text-xs tracking-[0.14em] uppercase text-[#A99B89]">Total Projects</p>
          <p className="font-serif text-4xl text-[#252522] tabular-nums">
            {loading ? '—' : projects.length}
          </p>
          <p className="text-xs text-[#252522]/60 tabular-nums">
            {publishedProjects} published · {draftProjects} drafts
          </p>
        </div>

        <div className="bg-white border border-[#E8E3DA] p-6 space-y-2">
          <p className="text-xs tracking-[0.14em] uppercase text-[#A99B89]">Total Enquiries</p>
          <p className="font-serif text-4xl text-[#252522] tabular-nums">
            {loading ? '—' : enquiries.length}
          </p>
          <p className="text-xs text-[#A58B6B] tabular-nums">
            {newEnquiries} awaiting review
          </p>
        </div>

        <div className="bg-white border border-[#E8E3DA] p-6 space-y-2">
          <p className="text-xs tracking-[0.14em] uppercase text-[#A99B89]">Journal Entries</p>
          <p className="font-serif text-4xl text-[#252522] tabular-nums">
            {loading ? '—' : journalCount}
          </p>
          <p className="text-xs text-[#252522]/60">Firestore articles</p>
        </div>

        <div className="bg-white border border-[#E8E3DA] p-6 space-y-2">
          <p className="text-xs tracking-[0.14em] uppercase text-[#A99B89]">Gallery Items</p>
          <p className="font-serif text-4xl text-[#252522] tabular-nums">
            {loading ? '—' : galleryCount}
          </p>
          <p className="text-xs text-[#252522]/60">Curated photographs</p>
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="bg-white border border-[#E8E3DA] p-6 md:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-[#E8E3DA] pb-4">
          <h2 className="font-serif text-2xl font-normal text-[#252522]">
            Recent Project Enquiries
          </h2>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#A58B6B] hover:text-[#252522]"
          >
            <span>Manage All</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <p className="text-sm text-[#252522]/60 py-6">Loading enquiries...</p>
        ) : enquiries.length === 0 ? (
          <div className="py-10 text-center space-y-2">
            <p className="font-serif text-xl text-[#252522]">No enquiries received yet.</p>
            <p className="text-xs text-[#252522]/60">
              Client briefs submitted on the Contact page will appear here immediately.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E8E3DA] text-xs uppercase tracking-[0.12em] text-[#A99B89]">
                <tr>
                  <th className="py-3 pr-4 font-medium">Client</th>
                  <th className="py-3 px-4 font-medium">Discipline</th>
                  <th className="py-3 px-4 font-medium">Location</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 pl-4 font-medium text-right">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E3DA]">
                {enquiries.slice(0, 6).map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td className="py-4 pr-4">
                      <p className="font-medium text-[#252522]">{enquiry.name}</p>
                      <p className="text-xs text-[#252522]/60">{enquiry.email}</p>
                    </td>
                    <td className="py-4 px-4 text-[#252522]/80">{enquiry.projectType}</td>
                    <td className="py-4 px-4 text-[#252522]/70">{enquiry.location}</td>
                    <td className="py-4 px-4 text-xs uppercase tracking-[0.1em] text-[#A58B6B]">
                      {enquiry.status.replace('_', ' ')}
                    </td>
                    <td className="py-4 pl-4 text-right text-xs text-[#252522]/60 tabular-nums">
                      {formatEditorialDate(enquiry.createdAt) || 'Just now'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
