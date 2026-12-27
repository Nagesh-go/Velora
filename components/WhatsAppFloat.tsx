import { MessageCircle } from "lucide-react";
import { readStore } from "@/lib/store";
import { whatsappLink } from "@/lib/format";

export function WhatsAppFloat() {
  const { settings } = readStore();
  return (
    <a
      href={whatsappLink(settings.whatsapp, "Hello VELORA, I would like to enquire about a booking.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:scale-[1.03]"
    >
      <MessageCircle size={18} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
