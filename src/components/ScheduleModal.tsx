import { Calendar, Video, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import type { PropertyListing } from '../types/realestate';

interface ScheduleModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onRequireAuth: () => void;
}

export function ScheduleModal({
  property,
  onClose,
  onRequireAuth,
}: ScheduleModalProps) {
  const { t } = useThemeLanguage();
  const { firebaseUser, createInquiry } = useAuthData();
  const [tourMode, setTourMode] = useState<'in-person' | 'virtual'>('in-person');
  const [preferredDate, setPreferredDate] = useState('2026-12-18');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!property) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) {
      onRequireAuth();
      return;
    }
    setSubmitting(true);
    try {
      await createInquiry({
        property,
        inquiryType: 'tour',
        tourMode,
        preferredDate,
        message:
          message.trim() ||
          `${t.schedule.defaultRequestMessage} (${property.title})`,
      });
      setMessage('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.schedule.concierge}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-white dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] border border-[#141413]/15 dark:border-[#F4F2ED]/15 rounded-2xl p-6">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs text-[#9A7243] dark:text-[#C9A46C] font-medium mb-1">
              {t.schedule.concierge}
            </p>
            <h2 className="font-display text-2xl font-medium">{property.title}</h2>
            <p className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
              {t.common.advisor}: {property.agentName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F3F1EC] dark:bg-[#22211E]">
            <button
              type="button"
              onClick={() => setTourMode('in-person')}
              className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                tourMode === 'in-person'
                  ? 'bg-white dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] shadow-sm'
                  : 'text-[#141413]/65 dark:text-[#F4F2ED]/65'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.schedule.inPerson}</span>
            </button>
            <button
              type="button"
              onClick={() => setTourMode('virtual')}
              className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                tourMode === 'virtual'
                  ? 'bg-white dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] shadow-sm'
                  : 'text-[#141413]/65 dark:text-[#F4F2ED]/65'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>{t.schedule.liveVirtual}</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">{t.schedule.preferredDate}</label>
            <input
              type="date"
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">{t.schedule.notesLabel}</label>
            <textarea
              rows={3}
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.schedule.notesPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-[#FAF9F6] dark:bg-[#0E0E0D] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 text-sm font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
          >
            {submitting
              ? t.schedule.confirming
              : firebaseUser
                ? t.schedule.confirmRequest
                : t.schedule.signInConfirm}
          </button>
        </form>
      </div>
    </div>
  );
}
