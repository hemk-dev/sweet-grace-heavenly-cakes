import { site } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/** Sticky phone actions: the two ways the bakery takes orders. */
export default function ActionBar() {
  return (
    <div className="action-bar fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-cream/92 px-4 pt-3 shadow-[0_-1px_0_var(--color-line)] backdrop-blur-md md:hidden">
      <a href={`tel:${site.phone.tel}`} className="btn btn-ghost flex-1 !min-h-12 text-ink">
        <PhoneIcon className="size-4" /> Call
      </a>
      <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary flex-[1.6] !min-h-12">
        <WhatsAppIcon className="size-5" /> Order on WhatsApp
      </a>
    </div>
  );
}
