const steps = [
  { title: "01. Discovery", body: "We define the brief, mood, and story beats together." },
  { title: "02. Pre-Production", body: "References, shotlists, locations, and timing locked in." },
  { title: "03. Production", body: "On-set direction with a focus on light, motion, and framing." },
  { title: "04. Edit & Delivery", body: "Cut, grade, sound, and exports tailored to each platform." },
];

export default function Process() {
  return (
    <section
      id="process"
      className="mx-auto max-w-5xl px-6 py-24 border-t border-white/5 md:py-32"
    >
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
        Process
      </p>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
        A clear process from first call to final export.
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.title}
            className="rounded-2xl border border-white/10 bg-zinc-950/60 p-4"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              {step.title}
            </p>
            <p className="mt-2 text-xs text-zinc-300 md:text-sm">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

