import { IconInstagram, IconMail, IconX } from "@/components/icons";

// Swap these hrefs for real profile/contact links before shipping.
const links = [
  { label: "Instagram", href: "#", Icon: IconInstagram },
  { label: "X (Twitter)", href: "#", Icon: IconX },
  { label: "Email", href: "mailto:hello@example.com", Icon: IconMail },
];

export function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="flex h-8 w-8 items-center justify-center rounded-full text-cream-dim transition-colors hover:text-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
