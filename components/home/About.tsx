import { about, links } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function AboutContent({ content }: { content: (typeof about)[number]["content"] }) {
  return content.map((part, index) => {
    const text = part.strong ? (
      <strong className="font-semibold text-ink">{part.text}</strong>
    ) : (
      part.text
    );

    return part.href ? (
      <a
        key={`${part.text}-${index}`}
        href={links[part.href]}
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline text-ink underline transition-colors hover:text-accent"
      >
        {text}
      </a>
    ) : (
      <span key={`${part.text}-${index}`}>{text}</span>
    );
  });
}

export function About() {
  return (
    <div className="shell">
      <section id="about" className="section !border-t-0 !pt-4">
        <SectionHeading
          as="h1"
          title="About"
          index="01"
          aside={<span className="label !text-[0.7rem]">Researcher / Engineer</span>}
        />
        <div className="about-copy space-y-5">
          {about.map((paragraph, i) => (
            <Reveal
              as="p"
              key={i}
              delay={0.04 * i}
              className="pretty text-[1.0625rem] leading-[1.85] text-ink-2"
            >
              <AboutContent content={paragraph.content} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
