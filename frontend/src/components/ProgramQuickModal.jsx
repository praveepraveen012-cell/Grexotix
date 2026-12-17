import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import Button from './ui/Button';

export default function ProgramQuickModal({ program, category, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!program) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061124]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="c2c-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0E2244] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close program preview"
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/[0.1]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {category && (
          <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${category.badgeClass}`}>
            {category.title}
          </span>
        )}
        <h3 id="c2c-modal-title" className="mt-3 pr-8 text-2xl font-bold text-white">
          {program.name}
        </h3>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-body">
          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#C8D4E6] uppercase">Objective</h4>
            <p className="mt-1.5">{program.objective}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#C8D4E6] uppercase">Key Modules</h4>
            <ul className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {program.keyModules.map((mod) => (
                <li key={mod.title} className="rounded-lg border border-white/15 bg-white/[0.045] p-3">
                  <p className="font-semibold text-white">{mod.title}</p>
                  <p className="mt-0.5 text-xs text-body-muted">{mod.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#2D5087] bg-[#0B1A36] p-4">
            <h4 className="text-xs font-bold tracking-wider text-[#F2C230] uppercase">Expected Learning Outcome</h4>
            <p className="mt-1.5 text-white">{program.outcome}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#C8D4E6] uppercase">Target Audience</h4>
            <p className="mt-1">{program.targetAudience}</p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
          <Button to={`/campus-to-corporate/${program.slug}`} variant="navy" onClick={onClose}>
            View Full Program Page
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            to={`/campus-to-corporate?program=${encodeURIComponent(program.name)}#proposal-form`}
            variant="primary"
            onClick={onClose}
          >
            Enquire About This Program
          </Button>
          <Link
            to="/campus-to-corporate"
            onClick={onClose}
            className="ml-auto hidden text-xs font-semibold text-body-muted hover:text-white sm:inline"
          >
            ESC to close
          </Link>
        </div>
      </div>
    </div>
  );
}
