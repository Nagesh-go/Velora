import Link from "next/link";
import { readStore } from "@/lib/store";
import { whatsappLink } from "@/lib/format";

export function SiteFooter() {
  const { settings } = readStore();
  return (
    <footer className="mt-24 border-t border-nude bg-blush/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-4xl tracking-[0.2em]">VELORA</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-ink/70">
            A private beauty atelier in Bandra. Bridal, party and skin — composed with restraint,
            photographed with light.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Visit</p>
          <p className="mt-3 text-sm leading-7 text-ink/75">{settings.address}</p>
          <p className="mt-2 text-sm text-ink/75">{settings.hoursNote}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Connect</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <a href={`tel:${settings.phone}`}>{settings.phone}</a>
            <a href={whatsappLink(settings.whatsapp, "Hi VELORA, I’d like to book.")} target="_blank">
              WhatsApp
            </a>
            <a href={settings.instagram} target="_blank">
              Instagram
            </a>
            <Link href="/admin/login" className="text-ink/40">
              Artist login
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-nude/70 py-5 text-center text-xs tracking-[0.16em] text-ink/50 uppercase">
        © {new Date().getFullYear()} VELORA Atelier · Mumbai
      </div>
    </footer>
  );
}
