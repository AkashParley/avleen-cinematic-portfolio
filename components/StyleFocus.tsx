const styles = [
  { label: "Fashion", detail: "Editorial looks, runways, and studio shoots." },
  { label: "Street", detail: "Urban energy, natural light, and fast cuts." },
  { label: "Product", detail: "Detail-focused visuals built for scroll-stopping ads." },
];

export default function StyleFocus() {
  return (
    <section
      id="style"
      className="mx-auto max-w-5xl px-6 py-24 border-t border-white/5 md:py-32"
    >
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
        Style Focus
      </p>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
        A lens tuned for fashion, street, and product.
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {styles.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              {item.label}
            </p>
            <p className="mt-2 text-sm text-zinc-200">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

