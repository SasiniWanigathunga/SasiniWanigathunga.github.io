import { awards } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

export function AwardList() {
  return (
    <ol className="entry-list space-y-8">
      {awards.map((award, i) => (
        <Reveal as="li" key={award.title} delay={0.03 * i}>
          <div className="entry">
            <span className="label !text-[0.72rem] sm:pt-1.5">{award.period}</span>
            <div>
              <h2 className="flex flex-wrap items-baseline gap-x-2.5 text-[1.2rem] leading-snug">
                {award.title}
                <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[0.7rem] text-accent">
                  {award.rank}
                </span>
              </h2>
              {award.detail && (
                <p className="mt-1.5 text-[1rem] leading-relaxed text-ink-2 pretty">
                  {award.detail}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

