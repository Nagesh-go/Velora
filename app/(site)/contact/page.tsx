import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { whatsappLink } from "@/lib/format";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  const { settings } = readStore();
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">Visit</p>
      <h1 className="font-display mt-3 text-5xl">Contact us</h1>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div className="space-y-4 rounded-3xl bg-blush p-8 leading-8">
          <p>{settings.address}</p>
          <p>{settings.hoursNote}</p>
          <p>
            <a href={`tel:${settings.phone}`}>{settings.phone}</a>
          </p>
          <p>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
          <a
            className="inline-block rounded-full bg-gold px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory"
            href={whatsappLink(settings.whatsapp, "Hi VELORA, I would like to visit / book.")}
            target="_blank"
          >
            Message on WhatsApp
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl border border-nude">
          <iframe
            title="VELORA location"
            className="h-80 w-full"
            src="https://maps.google.com/maps?q=Bandra%20West%20Mumbai&t=&z=14&ie=UTF8&iwloc=&output=embed"
          />
        </div>
      </div>
      <Faq />
    </div>
  );
}
