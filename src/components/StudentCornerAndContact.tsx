import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  BookMarked,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  COURSE_RESOURCES,
  CourseResource,
  DEVELOPER_CREDITS,
  DYPCOEI_INCUBATION_URL,
  PROFESSOR_PROFILE,
  USEFUL_LINKS,
} from '../data/professorData';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface FormState {
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  category: 'Student Mentorship',
  subject: '',
  message: '',
};

export function StudentCornerAndContact() {
  const [activeResource, setActiveResource] = useState<CourseResource | null>(null);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validateField = (field: keyof FormState, value: string): string => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        if (!trimmed) return 'Please enter your full name.';
        if (trimmed.length < 2) return 'Name must be at least 2 characters.';
        return '';
      case 'email':
        if (!trimmed) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
          return 'Please enter a valid institutional or personal email address.';
        }
        return '';
      case 'subject':
        if (!trimmed) return 'Please include a concise subject line.';
        if (trimmed.length < 4) return 'Subject should be at least 4 characters.';
        return '';
      case 'message':
        if (!trimmed) return 'Please write your enquiry message.';
        if (trimmed.length < 15) {
          return 'Please provide at least 15 characters so your query has clear context.';
        }
        return '';
      default:
        return '';
    }
  };

  const validateAll = (current: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    (['name', 'email', 'subject', 'message'] as (keyof FormState)[]).forEach((key) => {
      const err = validateField(key, current[key]);
      if (err) nextErrors[key] = err;
    });
    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err || undefined }));
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: err || undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAll(form);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...form });
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    }, 450);
  };

  const handleDownloadHandout = (resource: CourseResource) => {
    const content = [
      `${resource.courseCode} — ${resource.title}`,
      `${PROFESSOR_PROFILE.name} | ${PROFESSOR_PROFILE.department}`,
      `${resource.format} | ${resource.updated}`,
      '------------------------------------------------------------',
      '',
      resource.summary,
      '',
      'KEY TOPICS & EXERCISES:',
      ...resource.contentPreview.map((line) => `  - ${line}`),
      '',
      'Note: Sample course handout from the demonstration portfolio.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resource.courseCode.toLowerCase()}-${resource.id}-notes.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const isExternalIncubationUrl =
    DYPCOEI_INCUBATION_URL.startsWith('http://') ||
    DYPCOEI_INCUBATION_URL.startsWith('https://');

  return (
    <>
      {/* SECTION 7: STUDENT CORNER */}
      <section
        id="students"
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-[#0F1320] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E7EB] dark:border-[#1E2433]">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  06. Student Corner
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Course Materials, Notices &amp; Study Links
                </h2>
              </div>
              <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] max-w-sm">
                Open-access lecture notes, lab manuals, semester announcements, and archival reference libraries.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left 7 cols: Course Handouts & Materials */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                  Sample Learning Resources
                </h3>
                <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  Click any handout to read or download
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COURSE_RESOURCES.map((res, idx) => (
                  <Reveal key={res.id} delay={idx * 0.05}>
                    <div className="h-full p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] hover:border-[#4338CA] dark:hover:border-[#818CF8] transition-colors flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                          <span className="font-mono font-semibold text-[#4338CA] dark:text-[#818CF8]">
                            {res.courseCode}
                          </span>
                          <span>{res.updated}</span>
                        </div>
                        <h4 className="font-serif text-xl font-semibold leading-snug text-[#111827] dark:text-[#F9FAFB]">
                          {res.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                          {res.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#1E2433] flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                          {res.format}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveResource(res)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4338CA] dark:text-[#818CF8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Read Notes</span>
                        </button>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right 5 cols: Announcements + Useful Academic Links */}
            <div className="lg:col-span-5 space-y-8">
              <Reveal delay={0.08}>
                <div className="p-6 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1E2433]">
                    <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                      Notice Board
                    </h3>
                    <BookMarked
                      className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433]">
                    {ANNOUNCEMENTS.map((ann) => (
                      <div key={ann.id} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                        <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                          <span className="font-mono tabular-nums">{ann.date}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#4338CA] dark:text-[#818CF8]">
                            {ann.course}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#111827] dark:text-[#F9FAFB]">
                          {ann.title}
                        </h4>
                        <p className="text-xs leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                          {ann.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                    Useful Academic Libraries
                  </h3>
                  <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433] border-y border-[#E5E7EB] dark:border-[#1E2433]">
                    {USEFUL_LINKS.map((link) => (
                      <a
                        key={link.title}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group py-3.5 flex items-center justify-between gap-4 hover:px-2 transition-all duration-150"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#111827] dark:text-[#F9FAFB] group-hover:text-[#4338CA] dark:group-hover:text-[#818CF8]">
                            {link.title}
                          </div>
                          <div className="text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                            {link.description}
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 text-[#6B7280] dark:text-[#9CA3AF] group-hover:text-[#4338CA] dark:group-hover:text-[#818CF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: CONTACT SECTION */}
      <section
        id="contact"
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#0B0E17] border-b border-[#E5E7EB] dark:border-[#1E2433]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: Academic Contact Information */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#4338CA] dark:text-[#818CF8]">
                  07. Correspondence &amp; Office Hours
                </p>
                <h2 className="font-sans text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Academic Enquiries &amp; Mentorship
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                Prospective research apprentices, industry collaborators, and current students are welcome to reach out regarding thesis supervision, laboratory visits, or seminar invitations.
              </p>

              <div className="divide-y divide-[#E5E7EB] dark:divide-[#1E2433] border-y border-[#E5E7EB] dark:border-[#1E2433]">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                      Faculty Office
                    </div>
                    <div className="text-sm font-medium text-[#111827] dark:text-[#F9FAFB]">
                      {PROFESSOR_PROFILE.office.room}, {PROFESSOR_PROFILE.department}
                    </div>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                      Student Consultation Hours
                    </div>
                    <div className="text-sm font-medium text-[#111827] dark:text-[#F9FAFB]">
                      {PROFESSOR_PROFILE.office.hours}
                    </div>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                      Sample Academic Email
                    </div>
                    <a
                      href={`mailto:${PROFESSOR_PROFILE.office.email}`}
                      className="text-sm font-semibold text-[#4338CA] dark:text-[#818CF8] hover:underline"
                    >
                      {PROFESSOR_PROFILE.office.email}
                    </a>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#4338CA] dark:text-[#818CF8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                      Department Desk
                    </div>
                    <div className="text-sm font-medium font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
                      {PROFESSOR_PROFILE.office.phone}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Validated Enquiry Form */}
            <Reveal className="lg:col-span-7" delay={0.08}>
              <div className="p-6 sm:p-8 rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-[#F8FAFC] dark:bg-[#131724]">
                {submittedData ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="py-8 space-y-5"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="inline-flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      <span className="font-serif text-2xl font-semibold">
                        Enquiry Recorded Successfully
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                      Thank you, <span className="font-semibold">{submittedData.name}</span>. Your{' '}
                      <span className="font-medium">{submittedData.category}</span> message
                      regarding &ldquo;{submittedData.subject}&rdquo; has been validated in this
                      demonstration portfolio. Replies to real academic queries are typically sent
                      within two working days.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="px-5 py-2.5 rounded-lg bg-[#4338CA] hover:bg-[#3730A3] dark:bg-[#4F46E5] dark:hover:bg-[#6366F1] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="pb-4 border-b border-[#E5E7EB] dark:border-[#1E2433]">
                      <h3 className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                        Send an Academic Enquiry
                      </h3>
                      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1">
                        All fields are validated client-side for immediate feedback.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#111827] dark:text-[#E5E7EB]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          onBlur={() => handleBlur('name')}
                          placeholder="e.g. Ananya Deshpande"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm bg-white dark:bg-[#0B0E17] text-[#111827] dark:text-[#F9FAFB] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 ${
                            errors.name
                              ? 'border-rose-500 focus:ring-rose-500'
                              : 'border-[#E5E7EB] dark:border-[#242B3D] focus:ring-[#4338CA] dark:focus:ring-[#818CF8]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#111827] dark:text-[#E5E7EB]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          placeholder="you@university.edu"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm bg-white dark:bg-[#0B0E17] text-[#111827] dark:text-[#F9FAFB] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-rose-500 focus:ring-rose-500'
                              : 'border-[#E5E7EB] dark:border-[#242B3D] focus:ring-[#4338CA] dark:focus:ring-[#818CF8]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-category"
                          className="block text-xs font-semibold text-[#111827] dark:text-[#E5E7EB]"
                        >
                          Enquiry Category
                        </label>
                        <select
                          id="contact-category"
                          value={form.category}
                          onChange={(e) => handleChange('category', e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl border border-[#E5E7EB] dark:border-[#242B3D] text-sm bg-white dark:bg-[#0B0E17] text-[#111827] dark:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#4338CA] dark:focus:ring-[#818CF8]"
                        >
                          <option value="Student Mentorship">Student Mentorship</option>
                          <option value="Research Collaboration">Research Collaboration</option>
                          <option value="Course & Lecture Query">Course &amp; Lecture Query</option>
                          <option value="Keynote / Seminar Invitation">
                            Keynote / Seminar Invitation
                          </option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[#111827] dark:text-[#E5E7EB]"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => handleChange('subject', e.target.value)}
                          onBlur={() => handleBlur('subject')}
                          placeholder="e.g. Edge AI Capstone Supervision"
                          aria-invalid={Boolean(errors.subject)}
                          className={`w-full h-11 px-3.5 rounded-xl border text-sm bg-white dark:bg-[#0B0E17] text-[#111827] dark:text-[#F9FAFB] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 ${
                            errors.subject
                              ? 'border-rose-500 focus:ring-rose-500'
                              : 'border-[#E5E7EB] dark:border-[#242B3D] focus:ring-[#4338CA] dark:focus:ring-[#818CF8]'
                          }`}
                        />
                        {errors.subject && (
                          <p
                            role="alert"
                            className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.subject}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#111827] dark:text-[#E5E7EB]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        onBlur={() => handleBlur('message')}
                        placeholder="Share your research interests, course code, or enquiry details..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full p-3.5 rounded-xl border text-sm bg-white dark:bg-[#0B0E17] text-[#111827] dark:text-[#F9FAFB] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 resize-y ${
                          errors.message
                            ? 'border-rose-500 focus:ring-rose-500'
                            : 'border-[#E5E7EB] dark:border-[#242B3D] focus:ring-[#4338CA] dark:focus:ring-[#818CF8]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          role="alert"
                          className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                      <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        Demonstration contact form · Instant client-side validation
                      </span>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#4338CA] hover:bg-[#3730A3] disabled:opacity-60 dark:bg-[#4F46E5] dark:hover:bg-[#6366F1] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 9: FOOTER */}
      <footer id="dypcoei-incubation-centre" className="py-12 bg-[#F8FAFC] dark:bg-[#080A11]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E5E7EB] dark:border-[#1E2433]">
            <div className="space-y-1.5">
              <div className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                {PROFESSOR_PROFILE.name}
              </div>
              <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] max-w-md">
                {PROFESSOR_PROFILE.designation} · {PROFESSOR_PROFILE.department}. All academic
                records, publications, and credentials shown on this page are sample demonstration
                content.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={DYPCOEI_INCUBATION_URL}
                target={isExternalIncubationUrl ? '_blank' : undefined}
                rel={isExternalIncubationUrl ? 'noopener noreferrer' : undefined}
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D1D5DB] dark:border-[#242B3D] bg-white dark:bg-[#131724] hover:border-[#4338CA] dark:hover:border-[#818CF8] text-xs font-semibold text-[#111827] dark:text-[#F3F4F6] transition-colors whitespace-nowrap shrink-0"
              >
                <span>DYPCOEI Incubation Centre</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#4338CA] dark:text-[#818CF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#4B5563] dark:text-[#9CA3AF]">
            <div>
              &copy; {new Date().getFullYear()} {PROFESSOR_PROFILE.name}. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span>Designed and Developed by</span>
              <span className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
                {DEVELOPER_CREDITS[0]}
              </span>
              <span aria-hidden="true">,</span>
              <span className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
                {DEVELOPER_CREDITS[1]}
              </span>
              <span>&amp;</span>
              <span className="font-semibold text-[#111827] dark:text-[#F3F4F6]">
                {DEVELOPER_CREDITS[2]}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Lecture Handout Reader Modal */}
      <AnimatePresence>
        {activeResource && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveResource(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[#E5E7EB] dark:border-[#1E2433] bg-white dark:bg-[#131724] p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono font-semibold text-[#4338CA] dark:text-[#818CF8]">
                    {activeResource.courseCode} · {activeResource.format}
                  </div>
                  <h3
                    id="resource-modal-title"
                    className="font-serif text-2xl font-semibold text-[#111827] dark:text-[#F9FAFB]"
                  >
                    {activeResource.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveResource(null)}
                  aria-label="Close lecture handout"
                  className="w-10 h-10 rounded-lg border border-[#E5E7EB] dark:border-[#1E2433] flex items-center justify-center text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F9FAFB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[#4B5563] dark:text-[#C7CDD8]">
                {activeResource.summary}
              </p>

              <div className="p-4 rounded-xl border border-[#E5E7EB] dark:border-[#1E2433] bg-[#F8FAFC] dark:bg-[#0B0E17] space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-[#9CA3AF]">
                  Handout Outline
                </div>
                <ul className="space-y-2">
                  {activeResource.contentPreview.map((line) => (
                    <li
                      key={line}
                      className="text-xs sm:text-sm leading-relaxed text-[#111827] dark:text-[#E5E7EB]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  {activeResource.updated}
                </span>
                <button
                  type="button"
                  onClick={() => handleDownloadHandout(activeResource)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#4338CA] hover:bg-[#3730A3] dark:bg-[#4F46E5] dark:hover:bg-[#6366F1] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Notes (.txt)</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
