import type { SiteContent } from "@/content/types";

type ContactProps = {
  contact: SiteContent["contact"];
};

/**
 * Full-viewport Contact — destination of the Show more portal.
 * Layered under scaled type during pin via [data-contact-layer].
 */
export function Contact({ contact }: ContactProps) {
  return (
    <section
      id="contact"
      data-contact-layer
      aria-labelledby="contact-title"
      className="relative flex min-h-dvh flex-col items-center justify-center bg-background px-gutter py-section text-foreground"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-block text-center">
        <h2
          id="contact-title"
          className="text-display font-medium tracking-tight text-foreground"
        >
          {contact.title}
        </h2>
        <p className="max-w-prose text-body text-muted">{contact.intro}</p>
        <ul className="mt-2 flex flex-col items-center gap-4">
          {contact.social.map((item) => (
            <li key={item.id}>
              <a
                href={item.href.startsWith("[PLACEHOLDER") ? "#contact" : item.href}
                className="text-heading font-medium text-accent transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
