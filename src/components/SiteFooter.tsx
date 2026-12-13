import { FOOTER_LINKS } from "@/lib/pages";
import { PRODUCT_NAME, STUDIO_NAME, STUDIO_URL, picture } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="foot-wrap">
      <div className="wrap foot">
        <div>
          <a className="foot-studio" href={STUDIO_URL}>
            <img src={picture("/go7-studio.svg")} alt={STUDIO_NAME} width={132} height={18} />
          </a>
          <p className="foot-line">
            {PRODUCT_NAME} · MIT · {STUDIO_NAME}
          </p>
        </div>
        <nav className="foot-links" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} data-analytics-outbound={link.analyticsEvent}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
