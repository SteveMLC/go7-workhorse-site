import { PhoneMenu } from "@/components/PhoneMenu";
import { NAV_LINKS, PAGES } from "@/lib/pages";
import { PRODUCT_NAME, picture } from "@/lib/site";

function currentFor(href: string, current: string) {
  if (href === current) return "page";
  return !href.startsWith("http") && current.startsWith(`${href}/`) ? "true" : undefined;
}

function NavLinks({ current }: { current: string }) {
  return NAV_LINKS.map((link) => (
    <a
      key={link.href}
      href={link.href}
      aria-current={currentFor(link.href, current)}
      data-analytics-outbound={link.analyticsEvent}
    >
      {link.label}
    </a>
  ));
}

export function SiteNav({ current = "/" }: { current?: string }) {
  const { path, label } = PAGES.download;

  return (
    <header className="nav">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap nav-inner">
        <a className="brand" href="/">
          <img src={picture("/go7-workhorse.svg")} alt={PRODUCT_NAME} width={209} height={20} />
        </a>
        <nav className="nav-links" aria-label="Site">
          <NavLinks current={current} />
        </nav>
        <div className="nav-end">
          <a className="nav-cta" href={path} aria-current={currentFor(path, current)}>
            {label}
          </a>
          <PhoneMenu>
            <nav aria-label="Site">
              <NavLinks current={current} />
              <a className="menu-download" href={path} aria-current={currentFor(path, current)}>
                {label}
              </a>
            </nav>
          </PhoneMenu>
        </div>
      </div>
    </header>
  );
}
