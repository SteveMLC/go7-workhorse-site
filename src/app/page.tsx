import { ClosingBand } from "@/components/ClosingBand";
import { DeskWindow } from "@/components/DeskWindow";
import { DownloadLink } from "@/components/DownloadLink";
import { JsonLd } from "@/components/JsonLd";
import { Sentences } from "@/components/Sentences";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { Stage } from "@/components/Stage";
import { HOME_FACTS } from "@/lib/content";
import { PAGES } from "@/lib/pages";
import { homeFactsLd, organizationLd, webSiteLd } from "@/lib/schema";
import { homeModel, picture } from "@/lib/site";

export default function HomePage() {
  const model = homeModel();

  return (
    <div className="page">
      <JsonLd data={[organizationLd(), webSiteLd(), homeFactsLd()]} />
      <SiteNav current="/" />

      <main id="main">
        <section className="wrap hero">
          <div className="mark">
            <picture>
              <source
                srcSet={`${picture("/horse.webp")} 541w, ${picture("/horse-1058.webp")} 1058w`}
                sizes="(min-width: 47.5rem) 33vw, 140px"
                type="image/webp"
              />
              <img
                src={picture("/horse.png")}
                alt=""
                width={541}
                height={640}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>

          <div>
            <p className="eyebrow">Desktop app · Windows and macOS</p>
            <h1 className="hero-logo">
              <img src={picture("/go7-workhorse.svg")} alt={model.productName} width={656} height={63} />
            </h1>
            <p className="desk-line title-lg">
              <Sentences text={model.deskLine} />
            </p>
            <p className="lead">{model.lead}</p>

            <div className="actions">
              {model.downloads.map((item) => (
                <DownloadLink key={item.platform} action={item} className="btn" />
              ))}
            </div>

            <p className="repo">
              <a className="more" href={model.repoUrl} data-analytics-outbound="repo_click">
                {model.repoLabel}
                <span aria-hidden="true">›</span>
              </a>
            </p>
          </div>
        </section>

        <section className="wrap shot" aria-labelledby="claim">
          <h2 id="claim" className="title-lg">
            {model.subscriptionClaim}
          </h2>
          <Stage>
            <div className="panel">
              <DeskWindow />
            </div>
          </Stage>
        </section>

        <section className="wrap facts" aria-labelledby="facts-title">
          <h2 id="facts-title" className="title-lg">
            What it does.
          </h2>
          <div className="fact-grid">
            {HOME_FACTS.map((fact) => (
              <article className="fact" key={fact.title}>
                <h3>{fact.title}</h3>
                <p>{fact.body}</p>
              </article>
            ))}
          </div>
          <a className="more" href={PAGES.features.path}>
            Everything it does<span aria-hidden="true">›</span>
          </a>
        </section>

        <ClosingBand title={model.deskLine} linkHref={PAGES.docs.path} linkLabel="Read the docs" />
      </main>

      <SiteFooter />
    </div>
  );
}
