import { ReactNode } from "react";

export default function Section({
  children,
  id,
}: {
  children: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="
        relative
        w-full
        py-32 md:py-40
        border-t border-white/5
      "
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {children}
      </div>
    </section>
  );
}
