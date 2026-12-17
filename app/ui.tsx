import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { copy } from "./content";

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
      <path d="M19 2h18l-2 6H17zM17 11h8l-4 12a9 9 0 0 1-17-3h6a3.3 3.3 0 0 0 6 0l1-3h-2z" />
      <path d="M28 11h6l-4 13C26 39 9 43 1 29l4-2c6 9 17 5 20-5z" />
    </svg>
  );
}
export function Action({
  href,
  children,
  plain = false,
}: {
  href: string;
  children: React.ReactNode;
  plain?: boolean;
}) {
  return (
    <Link href={href} className={plain ? "plain" : "cta"}>
      <span>{children}</span>
      <i>
        <ArrowRight size={19} />
      </i>
    </Link>
  );
}
export function Actions({ fr, home = false }: { fr: boolean; home?: boolean }) {
  const { url, t, book, message } = copy(fr);
  return (
    <div className="actions">
      <Action href={url("contact/#contact-options")}>{book}</Action>
      <Action plain href={url(home ? "work/" : "contact/#contact-form")}>
        {home ? t("View our work", "Nos projets") : message}
      </Action>
    </div>
  );
}
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="label">
      <Mark />
      {children}
    </div>
  );
}
