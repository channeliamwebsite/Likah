import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { PROJECT_TYPE_OPTIONS, ProjectTypeOption } from '../types';
import { submitEnquiry } from '../services/cmsService';

const BUDGET_OPTIONS = [
  'Under ₹25 Lakhs',
  '₹25 Lakhs – ₹60 Lakhs',
  '₹60 Lakhs – ₹1.5 Crore',
  '₹1.5 Crore & Above',
  'To Be Discussed',
];

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState<ProjectTypeOption>('Architecture');
  const [budget, setBudget] = useState('To Be Discussed');
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const id = await submitEnquiry({
        name,
        email,
        phone,
        projectType,
        budget,
        location,
        message,
      });
      setSubmittedId(id);
      setName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setMessage('');
    } catch (err) {
      let msg = 'We could not send your enquiry right now. Please try again or call our studio.';
      if (err instanceof Error) {
        try {
          const parsed = JSON.parse(err.message);
          msg = parsed.error || msg;
        } catch {
          msg = err.message;
        }
      }
      setErrorMsg(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="border border-[#E8E3DA] bg-white p-10 md:p-14 space-y-6">
        <div className="flex items-center gap-3 text-[#A58B6B]">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-xs tracking-[0.18em] uppercase">Enquiry Received</span>
        </div>
        <h3 className="font-serif text-3xl text-[#252522] font-normal">
          Thank you for sharing your vision.
        </h3>
        <p className="text-sm text-[#252522]/75 leading-relaxed max-w-lg">
          Your project brief has been recorded with our studio team in Mulanthuruthy. An
          architect or design lead will respond during studio hours (Monday – Saturday,
          09:00 AM – 05:30 PM).
        </p>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#252522] border-b border-[#252522] pb-1 hover:text-[#A58B6B] hover:border-[#A58B6B] transition-colors cursor-pointer"
        >
          <span>Submit Another Enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#E8E3DA] bg-white p-8 md:p-12 space-y-8"
      noValidate
    >
      <div className="space-y-2 border-b border-[#E8E3DA] pb-6">
        <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B]">
          Project Consultation Brief
        </p>
        <h3 className="font-serif text-3xl font-normal text-[#252522]">
          Tell Us About Your Space
        </h3>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-[#FAF4F2] border border-[#D4B5AC] text-sm text-[#6E3629]"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
            Full Name *
          </span>
          <input
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border-b border-[#D8D1C5] bg-transparent py-3 text-sm text-[#252522] placeholder:text-[#A99B89] focus:border-[#252522] focus:outline-none transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
            Email Address *
          </span>
          <input
            type="email"
            required
            maxLength={200}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border-b border-[#D8D1C5] bg-transparent py-3 text-sm text-[#252522] placeholder:text-[#A99B89] focus:border-[#252522] focus:outline-none transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
            Telephone
          </span>
          <input
            type="tel"
            maxLength={40}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 00000 00000"
            className="w-full border-b border-[#D8D1C5] bg-transparent py-3 text-sm text-[#252522] placeholder:text-[#A99B89] focus:border-[#252522] focus:outline-none transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
            Project Location
          </span>
          <input
            type="text"
            maxLength={140}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Kochi, Ernakulam, Kerala"
            className="w-full border-b border-[#D8D1C5] bg-transparent py-3 text-sm text-[#252522] placeholder:text-[#A99B89] focus:border-[#252522] focus:outline-none transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
            Discipline / Project Type
          </span>
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value as ProjectTypeOption)}
            className="w-full border-b border-[#D8D1C5] bg-transparent py-3 text-sm text-[#252522] focus:border-[#252522] focus:outline-none transition-colors"
          >
            {PROJECT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
            Estimated Investment
          </span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full border-b border-[#D8D1C5] bg-transparent py-3 text-sm text-[#252522] focus:border-[#252522] focus:outline-none transition-colors"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-xs tracking-[0.14em] uppercase text-[#252522]/75">
          Project Brief &amp; Timeline *
        </span>
        <textarea
          required
          rows={5}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share details about your site, approximate area, architectural preferences, or desired timeline..."
          className="w-full border border-[#D8D1C5] bg-[#F7F5F0]/50 p-4 text-sm text-[#252522] placeholder:text-[#A99B89] focus:border-[#252522] focus:bg-white focus:outline-none transition-colors resize-y"
        />
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#252522]/55">
          All enquiries are kept confidential and reviewed directly by our studio team.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase hover:bg-[#A58B6B] disabled:opacity-60 transition-colors duration-200 whitespace-nowrap cursor-pointer"
        >
          <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
