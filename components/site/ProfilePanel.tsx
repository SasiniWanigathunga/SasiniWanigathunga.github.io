import Link from "next/link";
import { links, profile } from "@/lib/content";
import { asset } from "@/lib/utils";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Orcid, Scholar } from "@/components/ui/icons";

const externalLinks = [
  { label: "Email", href: links.email, Icon: Mail, color: "text-[#d44638] dark:text-[#f28b82]" },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin, color: "text-[#0a66c2] dark:text-[#70b5f9]" },
  { label: "GitHub", href: links.github, Icon: Github, color: "text-[#6e40c9] dark:text-[#b794f6]" },
  { label: "Google Scholar", href: links.scholar, Icon: Scholar, color: "text-[#4285f4] dark:text-[#8ab4f8]" },
  { label: "ORCID", href: links.orcid, Icon: Orcid, color: "text-[#a6ce39]" },
  { label: "Semantic Scholar", href: links.semanticScholar, Icon: Scholar, color: "text-[#1857b6] dark:text-[#78a9ff]" },
];

export function ProfilePanelRail() {
  return (
    <aside aria-label="Profile and links" className="profile-rail no-print fixed inset-y-0 left-0 top-[4.5rem] z-40 hidden w-[var(--rail-w)] overflow-y-auto border-r border-hairline px-8 py-10 lg:block">
      <PanelBody />
    </aside>
  );
}

export function ProfilePanelInline() {
  return <div className="profile-inline shell mb-8 border-b border-hairline pb-7 lg:hidden"><PanelBody /></div>;
}

function PanelBody() {
  return (
    <div className="profile-body">
      <Link href="/" className="profile-portrait block" aria-label="Home">
        <img src={asset(profile.photo)} alt={profile.name} width={460} height={460} fetchPriority="high" />
      </Link>
      <div className="profile-identity mt-7">
        <Link href="/" className="profile-name block font-serif text-[1.9rem] font-medium leading-[1.12] tracking-[-0.035em] transition-colors hover:text-accent">{profile.firstName}<br className="hidden lg:block" /><span className="lg:hidden"> </span>{profile.lastName}</Link>
        <p className="profile-subtitle mt-3 text-[0.9rem] leading-[1.75] text-ink-2">{profile.subtitle}</p>
        <p className="profile-location mt-3 flex items-center gap-2 text-[0.85rem] text-muted">
          <MapPin className="size-4 shrink-0 text-accent" />
          {profile.location}
        </p>
      </div>
      <ul className="profile-links mt-6 border-t border-hairline pt-3">
        {externalLinks.map(({ label, href, Icon, color }) => (
          <li key={label}>
            <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="profile-link group">
              <Icon className={`size-4 shrink-0 ${color}`} />
              <span>{label}</span><ArrowUpRight className="external-arrow ml-auto size-3 text-muted" />
            </a>
          </li>
        ))}
      </ul>
      <a href={asset(links.cv)} target="_blank" rel="noopener noreferrer" className="profile-cv button-secondary mt-5 w-full"><Download className="size-3.5 text-accent" />Curriculum vitae<span className="ml-auto font-mono text-[0.7rem] text-muted">PDF</span></a>
    </div>
  );
}
