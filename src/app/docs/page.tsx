import type { Metadata } from "next";
import { ClosingBand } from "@/components/ClosingBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { Inline } from "@/components/Inline";
import { CONTACT_ROUTES } from "@/lib/content";
import { DOCS } from "@/lib/docs";
import { PAGES, pageMetadata } from "@/lib/pages";
import { breadcrumbLd, docsIndexLd, webPageLd } from "@/lib/schema";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata("docs");

export default function DocsIndexPage() {
  const page = PAGES.docs;
  return (
    <div className="page">
      <JsonLd
        data={[
          webPageLd({ path: page.path, name: page.title, description: page.description }),
          docsIndexLd(),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: page.label, path: page.path },
          ]),
        ]}
      />
      <SiteNav current={page.path} />

      <main id="main">
        <PageHero
          title="Docs."
          lead="Install, connect what you already pay for, and read leftover. Short on purpose. The repo holds the rest."
        />

        <div className="wrap">
          <ol className="guides" aria-label="Guides">
            {DOCS.map((doc, index) => (
              <li key={doc.slug} className="guide">
                <a href={`${page.path}/${doc.slug}`}>
                  <span className="guide-n">{String(index + 1).padStart(2, "0")}</span>
                  <strong>{doc.title}</strong>
                  <span className="guide-lead">{doc.lead}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <section className="wrap contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="title-lg">
            Get in touch.
          </h2>
          <ul className="contact-list">
            {CONTACT_ROUTES.map((route) => (
              <li key={route.where}>
                <span className="contact-need">{route.need}</span>
                <a className="contact-where" href={route.href}>
                  {route.where}
                  <span aria-hidden="true">›</span>
                </a>
                <span className="contact-note">
                  <Inline text={route.note} />
                </span>
              </li>
            ))}
          </ul>
          <p className="note">
            Something missing? The <a href={REPO_URL}>public repo</a> has the README, every release, and an issue tracker.
          </p>
        </section>

        <ClosingBand title="Get the desk." linkHref={PAGES.features.path} linkLabel="Everything it does" />
      </main>

      <SiteFooter />
    </div>
  );
}
