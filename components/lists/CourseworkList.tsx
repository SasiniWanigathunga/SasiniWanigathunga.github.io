import { coursework } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";

/** CV section: "Relevant Coursework - Coursera". */
export function CourseworkList() {
  return (
    <ul className="space-y-3">
      {coursework.map((course, i) => (
        <Reveal as="li" key={course.title} delay={0.03 * i}>
          <div className="entry">
            <span className="label !text-[0.72rem] sm:pt-1">Coursera</span>
            <div>
              <p className="text-[1.025rem] text-ink">{course.title}</p>
              <p className="mt-0.5 text-[0.9rem] text-muted">{course.issuer}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
