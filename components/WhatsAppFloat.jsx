import { site } from "@/lib/site";
import { WhatsappIcon } from "./Icons";

const message = "Hi, I want to know more about Odisha Master Chef 2026 auditions.";

// Floating WhatsApp chat button, fixed to the bottom-right on every page
export default function WhatsAppFloat() {
  const href = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-4 z-[55] flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      {/* label slides out on hover (desktop) */}
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-lg ring-1 ring-black/5 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_25px_-6px_rgba(37,211,102,0.7)] ring-4 ring-white transition duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25d366] opacity-60 motion-safe:animate-ping" />
        <WhatsappIcon className="relative h-8 w-8 sm:h-9 sm:w-9" />
      </span>
    </a>
  );
}
