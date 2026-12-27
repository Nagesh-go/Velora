const items = [
  {
    q: "Do you offer home service?",
    a: "Bridal packages can travel within Mumbai with a travel fee. Everyday appointments are studio-only so lighting and hygiene stay consistent.",
  },
  {
    q: "How far in advance should I book?",
    a: "Party looks: 3–7 days. Bridal: 6–12 weeks, including a trial. Peak wedding months fill quickly.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Reschedule up to 24 hours before your slot at no charge. Same-day cancellations forfeit the advance.",
  },
  {
    q: "Can I bring reference photos?",
    a: "Please do. I interpret rather than copy — we will map the look to your features in the chair.",
  },
];

export function Faq() {
  return (
    <section className="mt-20">
      <h2 className="font-display text-4xl">FAQ</h2>
      <div className="mt-8 divide-y divide-nude border-y border-nude">
        {items.map((item) => (
          <details key={item.q} className="py-5">
            <summary className="cursor-pointer text-lg">{item.q}</summary>
            <p className="mt-3 text-sm leading-7 text-ink/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
