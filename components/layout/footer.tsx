import Link from "next/link";
import { getContactEmail, SITE_NAME } from "@/lib/site-config";

export function Footer() {
  const contactEmail = getContactEmail();

  return (
    <footer className="mt-12 border-t border-divider bg-surface lg:mt-16">
      <div className="container-page">
        <div className="flex flex-col gap-3 pt-7 pb-4 md:flex-row md:items-end md:justify-between md:gap-8 md:pt-9 md:pb-6">
          <div className="max-w-xs">
            <Link href="/" aria-label="Gallery Hello home" className="brand-wordmark hover:opacity-80">
              GALLERY <span className="text-accent">HELLO.</span>
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The glance that lingers after the page turns.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1 text-sm leading-relaxed text-muted md:justify-end">
            <Link href="/about" className="py-2 hover:text-foreground md:py-0">About</Link>
            <Link href="/privacy" className="py-2 hover:text-foreground md:py-0">Privacy Policy</Link>
            <Link href="/terms" className="py-2 hover:text-foreground md:py-0">Terms of Service</Link>
            {contactEmail && (
              <a href={`mailto:${contactEmail}`} className="py-2 hover:text-foreground md:py-0">Contact</a>
            )}
          </nav>
        </div>
        <p className="border-t border-divider py-3 text-center text-xs text-muted">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
