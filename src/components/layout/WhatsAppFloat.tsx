import { whatsappLink } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25a244] text-white shadow-pg-lift transition hover:scale-105 sm:bottom-6 sm:right-6">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-5.1A8.4 8.4 0 1 1 21 11.5z" /><path d="M9 9.5c.3 2 2.2 3.9 4.5 4.5l1.2-1.2-1.8-.9-.8.6a4 4 0 0 1-1.5-1.5l.6-.8-.9-1.8L9 9.5z" /></svg>
    </a>
  );
}
