import type { Metadata } from "next";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "About Me" };

export default function AboutPage() {
  const { settings } = readStore();
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold">The artist</p>
      <h1 className="font-display mt-3 text-5xl">{settings.artistName}</h1>
      <div className="mt-12 grid items-start gap-12 md:grid-cols-2">
        <img
          src="/images/artist-ananya.jpg"
          alt={settings.artistName}
          className="aspect-[3/4] w-full rounded-[2rem] object-cover"
        />
        <div className="space-y-6 text-base leading-8 text-ink/75">
          <p>{settings.about}</p>
          <p>
            I trained in editorial makeup in Mumbai and London, then opened VELORA as a quieter
            alternative to crowded salon floors. Appointments are private. Skin is prepped, not
            painted over. Hair is designed around jewellery, neckline and how you actually move.
          </p>
          <p>
            Brides, founders, and women who simply want an hour of considered beauty — you are
            welcome here. Tell me the light you will stand in. I will do the rest.
          </p>
          <dl className="grid grid-cols-2 gap-6 pt-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-gold">Studio</dt>
              <dd className="mt-1">{settings.address}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-gold">Hours</dt>
              <dd className="mt-1">{settings.hoursNote}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
