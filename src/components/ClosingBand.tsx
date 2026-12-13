import { Cta } from "@/components/Cta";
import { Sentences } from "@/components/Sentences";

/** The cobalt band that ends a page: one line, and the two installers. */
export function ClosingBand({
  title,
  linkHref,
  linkLabel,
}: {
  title: string;
  linkHref: string;
  linkLabel: string;
}) {
  return (
    <section className="band" aria-labelledby="band-title">
      <div className="wrap">
        <div>
          <h2 id="band-title" className="title-lg">
            <Sentences text={title} />
          </h2>
          <p className="band-lead">Windows and macOS. Open source under MIT.</p>
        </div>
        <Cta linkHref={linkHref} linkLabel={linkLabel} />
      </div>
    </section>
  );
}
