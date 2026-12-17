export function WhatsAppBusinessIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        fill="#25D366"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.49.7 4.82 1.92 6.8L3 29l6.38-1.86A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z"
      />
      <path
        fill="#ffffff"
        d="M12.2 10h4.7c2.25 0 3.7 1.18 3.7 3.04 0 1.24-.67 2.2-1.82 2.63 1.4.36 2.25 1.44 2.25 2.93 0 2.13-1.64 3.4-4.23 3.4h-4.6V10Zm2.52 4.87h1.85c1 0 1.56-.5 1.56-1.36 0-.84-.56-1.31-1.56-1.31h-1.85v2.67Zm0 4.93h2.06c1.14 0 1.75-.52 1.75-1.46 0-.96-.61-1.48-1.75-1.48h-2.06v2.94Z"
      />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95A21.4 21.4 0 0 0 14.3 4.8c-2.3 0-3.85 1.4-3.85 3.97V11H7.8v3h2.65v8h3.05Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.25-1.73-4.77-4.04-4.77-1.86 0-2.7 1.02-3.17 1.74V8.5H9.86c.05.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.35 1.87-1.35 1.32 0 1.85 1 1.85 2.47v5.92h3.37v-6.48Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export function WhatsAppGlyphIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.12c-.25.69-1.45 1.32-1.99 1.4-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.62-2.98-1.28-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.41Z" />
    </svg>
  );
}

export function TechBrandLogo({ brand }) {
  if (brand === 'Google') {
    return (
      <span className="inline-flex items-center gap-2 font-heading text-xl font-extrabold tracking-tight" aria-label="Google">
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#4285F4" d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.45Z" />
          <path fill="#34A853" d="M12 22c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z" />
          <path fill="#FBBC05" d="M6.3 13.74a5.98 5.98 0 0 1 0-3.48V7.62H2.89a10 10 0 0 0 0 8.76l3.41-2.64Z" />
          <path fill="#EA4335" d="M12 6.06c1.5 0 2.84.51 3.9 1.53l2.92-2.92C17.05 2.99 14.75 2 12 2a10 10 0 0 0-9.11 5.62l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z" />
        </svg>
        <span className="text-[#4285F4]">G<span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span></span>
      </span>
    );
  }
  if (brand === 'Microsoft') {
    return (
      <span className="inline-flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-[#24212A]" aria-label="Microsoft">
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
          <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
          <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
          <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
        </svg>
        <span>Microsoft</span>
      </span>
    );
  }
  if (brand === 'AWS') {
    return (
      <span className="inline-flex flex-col items-center leading-none" aria-label="AWS">
        <span className="font-heading text-2xl font-extrabold tracking-tight text-[#232F3E]">aws</span>
        <svg viewBox="0 0 60 12" className="h-3 w-12 -mt-0.5" aria-hidden="true">
          <path d="M4 3c14 8 34 8 50 1" stroke="#FF9900" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M49 2l6 2-3.5 5" stroke="#FF9900" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  if (brand === 'Oracle') {
    return (
      <span className="font-heading text-xl font-extrabold tracking-[0.14em] text-[#C74634]" aria-label="Oracle">
        ORACLE
      </span>
    );
  }
  if (brand === 'Shopify') {
    return (
      <span className="inline-flex items-center gap-2 font-heading text-xl font-extrabold tracking-tight text-[#212B36]" aria-label="Shopify">
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#95BF47" d="M19.2 6.8a.4.4 0 0 0-.37-.34l-1.56-.11s-1.24-1.2-1.36-1.32a.35.35 0 0 0-.24-.1L14.5 21l5.7-1.23L19.2 6.8Z" />
          <path fill="#5E8E3E" d="M14.5 21 15.67 4.93a2.6 2.6 0 0 0-.8-.13c-.1 0-.2.01-.29.02-.17-.22-.4-.46-.68-.6-.42-.2-.96-.21-1.56.07-.86.4-1.5 1.33-1.82 2.43l-1.5.46c-.48.15-.5.17-.56.63C8.4 8.2 5.2 21 5.2 21L14.5 21Z" />
          <path fill="#FFFFFF" d="M12.3 10.6c-.44-.17-.9-.25-1.33-.22-.66.04-1.08.38-1.08.88 0 .48.32.72.97 1 1.07.46 1.62.98 1.62 1.83 0 1.24-.9 2.02-2.25 2.05-.65.01-1.32-.16-1.76-.43l.26-1.1c.42.23.95.38 1.44.36.55-.02.9-.3.9-.76 0-.42-.25-.67-.92-.96-1.04-.45-1.6-1.03-1.6-1.92 0-1.16.86-1.98 2.2-2.06.56-.03 1.07.06 1.48.24l.07 1.09Z" />
        </svg>
        <span>shopify</span>
      </span>
    );
  }
  return <span className="font-heading font-bold text-[#08162E]">{brand}</span>;
}
