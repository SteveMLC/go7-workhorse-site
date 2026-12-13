import { DownloadLink } from "@/components/DownloadLink";
import { homeModel } from "@/lib/site";

/** The download pair, with one quiet link under it. Same on every page. */
export function Cta({ linkHref, linkLabel }: { linkHref: string; linkLabel: string }) {
  const model = homeModel();
  return (
    <div className="cta">
      <div className="actions">
        {model.downloads.map((item) => (
          <DownloadLink key={item.platform} action={item} className="btn" />
        ))}
      </div>
      <p className="repo">
        <a className="more" href={linkHref}>
          {linkLabel}
          <span aria-hidden="true">›</span>
        </a>
      </p>
    </div>
  );
}
