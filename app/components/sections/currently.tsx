import { currentlyItems } from "@/app/lib/data";
import { FadeIn } from "../fade-in";

export function Currently() {
  return (
    <section id="currently" className="scroll-mt-24 py-10 lg:py-24">
      <FadeIn>
        <h2 className="mb-8 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
          Currently
        </h2>
        <ul className="divide-y divide-[color:var(--border)]">
          {currentlyItems.map((item, i) => (
            <li
              key={item.label}
              className="grid gap-1 py-5 md:grid-cols-[160px_1fr] md:gap-8"
            >
              <span className="font-serif text-lg sm:text-xl">{item.label}</span>
              <span className="text-[14px] sm:text-[15px] leading-relaxed text-[color:var(--muted)]">
                {item.detail}
              </span>
              <span className="sr-only">{i + 1}</span>
            </li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
