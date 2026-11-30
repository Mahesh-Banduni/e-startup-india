import Link from "next/link";

export default function FloatingContactActions() {
  return (
    <div className="floating-actions-enter fixed inset-x-0 bottom-0 z-[60] flex items-end justify-between p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pointer-events-none sm:p-6 sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <a
        href="https://wa.me/917905229754"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="btn-interactive pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 para-text-5 font-bold !text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#20bd5a] hover:shadow-xl active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
      >
        {/* @ts-expect-error iconify-icon is a web component */}
        <iconify-icon icon="logos:whatsapp-icon" className="!text-headline-sm" />
        <span>WhatsApp</span>
      </a>

      <Link
        href="/contact"
        className="btn-interactive pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 para-text-5 font-bold !text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-primary/90 hover:shadow-xl active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span>Contact Us</span>
        {/* @ts-expect-error iconify-icon is a web component */}
        <iconify-icon icon="lucide:arrow-right" className="!text-label-md" />
      </Link>
    </div>
  );
}
