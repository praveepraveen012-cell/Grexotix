import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!shown) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed right-4 bottom-5 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2D5087] bg-[#0E2244] text-white shadow-md transition-colors duration-200 hover:border-[#F2C230] hover:bg-[#142D57] hover:text-[#F2C230] sm:right-5 sm:bottom-6 sm:h-11 sm:w-11"
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
