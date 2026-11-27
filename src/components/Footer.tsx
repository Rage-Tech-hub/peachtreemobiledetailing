import { BUSINESS } from "../data";
import { track } from "../lib/track";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black pb-28 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <img src="/images/logo.png" alt={`${BUSINESS.name} logo`} width={800} height={491} loading="lazy" className="h-16 w-auto" />
          <p className="mt-3 max-w-xs text-sm text-mut">
            Mobile car detailing for Atlanta and the north metro. We bring the shine to you.
          </p>
        </div>

        {/* NAP — must match the Google Business Profile exactly. Service-area business: no street address shown. */}
        <address className="not-italic text-sm text-ink-soft">
          <p className="font-bold text-white">{BUSINESS.name}</p>
          <p className="mt-1">Atlanta, GA · service-area business</p>
          <p className="mt-3">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              onClick={() => track("click_call", { location: "footer" })}
              className="font-semibold text-white hover:text-brand-light"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </p>
          <p className="mt-1">
            <a href={`mailto:${BUSINESS.email}`} className="hover:text-brand-light">
              {BUSINESS.email}
            </a>
          </p>
          <p className="mt-3">{BUSINESS.hours}</p>
          <p className="mt-1 text-mut">Closed Sunday</p>
        </address>

        <div className="text-sm text-ink-soft">
          <p className="font-bold text-white">Service area</p>
          <p className="mt-1 text-mut">{BUSINESS.serviceArea}</p>
          <p className="mt-4">
            <a href={BUSINESS.website} className="hover:text-brand-light">
              peachtreemobiledetailing.com
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="border-t border-white/8 pt-6 text-xs text-mut">
          © {new Date().getFullYear()} {BUSINESS.name}. Prices shown are starting prices; final price confirmed before work begins.
        </p>
      </div>
    </footer>
  );
}
