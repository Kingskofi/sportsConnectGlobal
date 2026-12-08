import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  title: string;
  paragraphs: readonly string[];
  onClose: () => void;
}

export function LegalModal({ title, paragraphs, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1628]/80"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white text-[#0A1628] border border-slate-300 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
          <h2
            id="legal-modal-title"
            className="font-display text-3xl font-bold tracking-tight text-[#0A1628]"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="w-10 h-10 inline-flex items-center justify-center border border-slate-300 text-[#0A1628] hover:bg-[#0A1628] hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1628]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold bg-[#0A1628] text-white hover:bg-[#162C4E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1628]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
